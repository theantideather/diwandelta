"""Put the real Diwan screens into the rendered devices.

  python3 delta/devices.py OUT_DIR

The renders in delta/img6 have a flat chroma green display. For each device and language this:
  1. finds the green display and its four corners,
  2. warps the matching Diwan screenshot onto it (keeping rounded corners and the camera notch),
  3. turns the green floor reflection back to neutral graphite,
  4. crops to the device and writes dev-<device>-<lang>.webp.
"""
import sys
from pathlib import Path
import numpy as np
from PIL import Image, ImageFilter

HERE = Path(__file__).resolve().parent
SHOTS = Path("/home/user/imtiyas-os/showcase/media")
OUT = Path(sys.argv[1])
DEVICES = {
    "phone": "v2-ph-confirm-{lang}.webp",
    "tablet": "v2-ipad-{lang}.webp",
    "kiosk": "v2-kiosk-{lang}.webp",
    "monitor": "v2-console-{lang}.webp",
}


def green_alpha(a):
    r, g, b = a[..., 0].astype(float), a[..., 1].astype(float), a[..., 2].astype(float)
    # how strongly a pixel is screen green, 0..1 (soft at the anti-aliased edge)
    k = (g - np.maximum(r, b) - 40) / 90
    return np.clip(k, 0, 1)


def largest_box(mask):
    ys, xs = np.nonzero(mask > 0.5)
    return xs, ys


def corners(xs, ys):
    s, d = xs + ys, xs - ys
    tl = (xs[s.argmin()], ys[s.argmin()]); br = (xs[s.argmax()], ys[s.argmax()])
    tr = (xs[d.argmax()], ys[d.argmax()]); bl = (xs[d.argmin()], ys[d.argmin()])
    return [tl, tr, br, bl]


def persp_coeffs(dst, src):
    """PIL wants the transform from output (dst) points to input (src) points."""
    A, B = [], []
    for (x, y), (u, v) in zip(dst, src):
        A += [[x, y, 1, 0, 0, 0, -u * x, -u * y], [0, 0, 0, x, y, 1, -v * x, -v * y]]
        B += [u, v]
    return np.linalg.solve(np.array(A, float), np.array(B, float)).tolist()


def cover(img, aspect):
    w, h = img.size
    if w / h > aspect:
        nw = int(h * aspect); x = (w - nw) // 2; return img.crop((x, 0, x + nw, h))
    nh = int(w / aspect); return img.crop((0, 0, w, nh))   # keep the top of the app screen


for dev, pattern in DEVICES.items():
    base = Image.open(HERE / "img6" / f"{dev}.png").convert("RGB")
    a = np.asarray(base)
    alpha = green_alpha(a)
    # the display is the big green area; the floor reflection is green too but sits below it
    rows = np.nonzero((alpha > 0.5).sum(1) > base.width * 0.05)[0]
    gaps = np.nonzero(np.diff(rows) > 3)[0]
    top, bottom = rows[0], (rows[gaps[0]] if len(gaps) else rows[-1])
    screen = np.zeros_like(alpha); screen[top:bottom + 1] = alpha[top:bottom + 1]
    xs, ys = largest_box(screen)
    q = corners(xs, ys)
    qw = np.hypot(q[1][0] - q[0][0], q[1][1] - q[0][1]); qh = np.hypot(q[3][0] - q[0][0], q[3][1] - q[0][1])

    for lang in ("en", "ar"):
        shot = cover(Image.open(SHOTS / pattern.format(lang=lang)).convert("RGB"), qw / qh)
        sw, sh = shot.size
        src = [(0, 0), (sw, 0), (sw, sh), (0, sh)]
        warped = shot.transform(base.size, Image.PERSPECTIVE, persp_coeffs(q, src), Image.BICUBIC)
        m = Image.fromarray((np.clip(screen * 1.15, 0, 1) * 255).astype("uint8")).filter(ImageFilter.MaxFilter(3))
        out = Image.composite(warped, base, m)
        o = np.asarray(out).astype(float)
        # green reflection on the floor and spill at the edges: back to neutral graphite
        rest = alpha * (1 - np.asarray(m) / 255.0)
        r, g, b = o[..., 0], o[..., 1], o[..., 2]
        neutral = (r + b) / 2 + 4
        o[..., 1] = g * (1 - rest) + np.minimum(g, neutral) * rest
        # below the display, the floor still carries a faint green glow: neutralise it
        lo = o[bottom + 6:]
        lo[..., 1] = np.minimum(lo[..., 1], (lo[..., 0] + lo[..., 2]) / 2 + 8)
        out = Image.fromarray(np.clip(o, 0, 255).astype("uint8"))
        # crop to the device
        bg = np.median(np.concatenate([a[:20, :20].reshape(-1, 3), a[:20, -20:].reshape(-1, 3)]), 0)
        diff = np.abs(np.asarray(out).astype(float) - bg).max(2) > 22
        yy, xx = np.nonzero(diff)
        pad = int(0.07 * max(np.ptp(xx), np.ptp(yy)))
        box = (max(0, xx.min() - pad), max(0, yy.min() - pad), min(base.width, xx.max() + pad), min(base.height, yy.max() + pad))
        out = out.crop(box)
        out.thumbnail((1100, 1100))
        out.save(OUT / f"dev-{dev}-{lang}.webp", quality=84)
        print(dev, lang, out.size, "screen", [tuple(map(int, c)) for c in q])
