/* Hero: Diwan Delta in six layers.
   The panel assembles itself when the page opens, then separates as you scroll through the hero
   and closes up again before the 3D tour takes over. Built to the manufacturer's sizes (mm).
   mountExplode(host, { screen, labels }) -> cleanup */
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

const W = 259.4, H = 178.4;
const RING_COLORS = [0x14a08f, 0xd0b26c, 0x187373, 0xc2333b];

export function mountExplode(host, { screen, labels, rtl = false }) {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const canvas = document.createElement('canvas');
  canvas.className = 'absolute inset-0 h-full w-full';
  canvas.setAttribute('aria-hidden', 'true');
  host.prepend(canvas);
  let renderer;
  try { renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true }); }
  catch (e) { canvas.remove(); host.classList.add('no-webgl'); return () => {}; }
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(renderer), 0.04).texture;
  const cam = new THREE.PerspectiveCamera(26, 1, 0.1, 100);
  const key = new THREE.DirectionalLight(0xfff1dc, 1.4); key.position.set(-4, 5, 6); scene.add(key);
  const rim = new THREE.DirectionalLight(0xd0b26c, 0.9); rim.position.set(5, 1, -3); scene.add(rim);
  scene.add(new THREE.HemisphereLight(0xffffff, 0x3a0a0d, 0.5));

  const dev = new THREE.Group(); dev.scale.setScalar(0.01); scene.add(dev);
  const layer = () => { const g = new THREE.Group(); dev.add(g); return g; };

  /* 1. rear housing, with the VESA plate and the port housing */
  const rear = layer();
  const mRear = new THREE.MeshPhysicalMaterial({ color: 0x17191a, roughness: 0.55, metalness: 0.2, clearcoat: 0.3, clearcoatRoughness: 0.5 });
  rear.add(new THREE.Mesh(new RoundedBoxGeometry(W, H, 14, 6, 9), mRear));
  const vesa = new THREE.Mesh(new RoundedBoxGeometry(104, 104, 3, 2, 3), new THREE.MeshStandardMaterial({ color: 0x24282a, roughness: 0.5, metalness: 0.4 }));
  vesa.position.set(0, 14, -8); rear.add(vesa);
  const chin = new THREE.Mesh(new RoundedBoxGeometry(210, 46, 12, 4, 6), mRear); chin.position.set(0, -60, -12); rear.add(chin);

  /* 2. main board */
  const pcb = layer();
  pcb.add(new THREE.Mesh(new THREE.BoxGeometry(206, 128, 1.6), new THREE.MeshStandardMaterial({ color: 0x1d5a3b, roughness: 0.55, metalness: 0.1 })));
  const chip = (w, h, x, y, c = 0x141617, d = 2) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), new THREE.MeshStandardMaterial({ color: c, roughness: 0.4, metalness: 0.3 })); m.position.set(x, y, 0.8 + d / 2); pcb.add(m); };
  chip(30, 30, 18, 12);                                   // RK3568
  chip(15, 11, -12, 24); chip(15, 11, -12, 6);            // memory
  chip(22, 16, 58, 30, 0x2a2d2f); chip(36, 22, 60, -28, 0xb7bcbd, 3); // storage, shield can
  let seed = 7; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  for (let i = 0; i < 46; i++) chip(2 + rnd() * 5, 1.5 + rnd() * 3, -95 + rnd() * 190, -56 + rnd() * 112, i % 5 ? 0x26292b : 0xc9a24f, 0.8);
  [-1, 1].forEach((sx) => [-1, 1].forEach((sy) => { const h = new THREE.Mesh(new THREE.RingGeometry(2, 4, 20), new THREE.MeshStandardMaterial({ color: 0xd0b26c, metalness: 0.9, roughness: 0.3 })); h.position.set(sx * 95, sy * 56, 0.85); pcb.add(h); }));
  for (let i = 0; i < 9; i++) chip(10, 5, -82 + i * 20, -62, 0x0d0e0f, 4);   // port connectors along the bottom edge

  /* 3. antennas: the NFC loop and the RFID coil */
  const ant = layer();
  const copper = new THREE.MeshStandardMaterial({ color: 0xc8804a, metalness: 0.95, roughness: 0.28, side: THREE.DoubleSide });
  for (let i = 0; i < 3; i++) {
    const o = roundedRect(212 - i * 9, 132 - i * 9, 14 - i * 2); o.holes.push(roundedRect(208 - i * 9, 128 - i * 9, 12 - i * 2));
    ant.add(new THREE.Mesh(new THREE.ShapeGeometry(o, 24), copper));
  }
  for (let i = 0; i < 7; i++) { const r = new THREE.Mesh(new THREE.RingGeometry(8 + i * 3.2, 9.4 + i * 3.2, 48), copper); r.position.set(-3, -38, 0.2); ant.add(r); }

  /* 4. light ring */
  const ringL = layer();
  const ringMat = new THREE.MeshBasicMaterial({ color: RING_COLORS[0], toneMapped: false });
  const rs = roundedRect(W - 4, H - 4, 8.6); rs.holes.push(roundedRect(W - 9, H - 9, 7));
  ringL.add(new THREE.Mesh(new THREE.ExtrudeGeometry(rs, { depth: 3, bevelEnabled: false, curveSegments: 24 }), ringMat));
  const haloMat = new THREE.MeshBasicMaterial({ color: RING_COLORS[0], transparent: true, opacity: 0.22, toneMapped: false, depthWrite: false });
  const hs = roundedRect(W + 10, H + 10, 15); hs.holes.push(roundedRect(W - 4, H - 4, 8.6));
  const halo = new THREE.Mesh(new THREE.ShapeGeometry(hs, 24), haloMat); halo.position.z = 1.5; ringL.add(halo);

  /* 5. display */
  const disp = layer();
  disp.add(new THREE.Mesh(new THREE.BoxGeometry(226, 145, 3.2), new THREE.MeshStandardMaterial({ color: 0x1e2224, metalness: 0.25, roughness: 0.7 })));
  const screenMat = new THREE.MeshBasicMaterial({ color: 0xffffff, toneMapped: false });
  new THREE.TextureLoader().load(screen, (t) => { t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = renderer.capabilities.getMaxAnisotropy(); screenMat.map = t; screenMat.needsUpdate = true; });
  const scr = new THREE.Mesh(new THREE.PlaneGeometry(217.4, 136.4), screenMat); scr.position.z = 1.65; disp.add(scr);

  /* 6. front glass, with the black bezel printed on its back */
  const glass = layer();
  const pane = new THREE.Mesh(new RoundedBoxGeometry(W, H, 1.4, 4, 9), new THREE.MeshPhysicalMaterial({ color: 0x0c0d0e, roughness: 0.04, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.03, transparent: true, opacity: 0.22 }));
  glass.add(pane);
  const bz = roundedRect(W - 1, H - 1, 8.6); bz.holes.push(roundedRect(217.4, 136.4, 1.5));
  const bezel = new THREE.Mesh(new THREE.ShapeGeometry(bz, 24), new THREE.MeshPhysicalMaterial({ color: 0x0b0c0d, roughness: 0.25, clearcoat: 1 })); bezel.position.z = -0.75; glass.add(bezel);
  const cam5 = new THREE.Mesh(new THREE.CircleGeometry(2.2, 24), new THREE.MeshStandardMaterial({ color: 0x1f2a33, roughness: 0.2 })); cam5.position.set(0, H / 2 - 10.5, 0.75); glass.add(cam5);

  /* assembled z (mm) and how far each layer travels when fully apart */
  const LAYERS = [
    { g: rear, z: -7, dz: -120 },
    { g: pcb, z: -1, dz: -62 },
    { g: ant, z: 1.5, dz: -8 },
    { g: ringL, z: 4, dz: 38 },
    { g: disp, z: 6, dz: 88 },
    { g: glass, z: 9, dz: 150 },
  ];
  /* label anchors: top-right corner of each layer, in the layer's own space */
  const ANCH = [[W / 2 - 6, 40, 0], [100, 20, 1], [104, 0, 0], [W / 2 - 4, -20, 3], [110, -30, 2], [W / 2 - 6, -50, 0.7]];

  const layerEl = host.querySelector('.x-calls'), svg = host.querySelector('.x-lines');
  const tags = labels.map((text, i) => {
    const el = document.createElement('div'); el.className = 'x-call'; el.innerHTML = text; layerEl.append(el);
    const ln = document.createElementNS('http://www.w3.org/2000/svg', 'line'); const dt = document.createElementNS('http://www.w3.org/2000/svg', 'circle'); dt.setAttribute('r', 3.5);
    svg.append(ln, dt); return { el, ln, dt, i };
  });

  const v3 = new THREE.Vector3();
  const project = (g, a) => { v3.set(a[0], a[1], a[2]); g.localToWorld(v3); v3.project(cam); return [(v3.x * 0.5 + 0.5) * host.clientWidth, (-v3.y * 0.5 + 0.5) * host.clientHeight]; };
  const clamp = (v) => Math.max(0, Math.min(1, v));
  const smooth = (t) => t * t * (3 - 2 * t);

  let wide = true, px = 0, py = 0, sx = 0, sy = 0, visible = true, raf = 0;
  const t0 = performance.now();
  const section = host.closest('section');
  const ringColor = new THREE.Color(RING_COLORS[0]);

  function size() {
    const w = host.clientWidth, h = host.clientHeight; wide = w > 900;
    renderer.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix();
    svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
  }
  const onMove = (e) => { px = e.clientX / innerWidth - 0.5; py = e.clientY / innerHeight - 0.5; };

  function frame(now) {
    raf = 0;
    // how far apart: assembles on load, opens with scroll through the hero, closes before the tour
    const intro = reduce ? 0 : 1 - smooth(clamp((now - t0 - 250) / 2000));
    const r = section.getBoundingClientRect();
    const p = clamp(-r.top / Math.max(1, r.height - innerHeight));
    const open = p < 0.1 ? 0 : p < 0.45 ? smooth((p - 0.1) / 0.35) : p < 0.66 ? 1 : 1 - smooth(clamp((p - 0.66) / 0.3));
    const E = Math.max(intro, open);
    LAYERS.forEach((L) => { L.g.position.z = L.z + L.dz * E; });
    LAYERS[3].g.position.y = 0; LAYERS[1].g.position.y = -6 * E;

    sx += (px - sx) * 0.05; sy += (py - sy) * 0.05;
    dev.rotation.set(0.2 + 0.12 * E - sy * 0.12, -0.42 - 0.38 * E + sx * 0.2 + (reduce ? 0 : Math.sin(now / 3200) * 0.03), 0);
    const d = wide ? 9.6 + 1.8 * E : 15 + 3 * E;
    cam.position.set(0, 0, d); cam.lookAt(0, 0, 0);
    dev.position.set(wide ? (rtl ? 0.35 : -0.35) * E : 0, wide ? -0.95 + 0.05 * E : -1.25, 0);

    const k = Math.floor(now / 2600) % RING_COLORS.length;
    ringColor.lerp(new THREE.Color(RING_COLORS[reduce ? 0 : k]), 0.04); ringMat.color.copy(ringColor); haloMat.color.copy(ringColor);

    renderer.render(scene, cam);

    const showTags = wide && E > 0.55;
    const pts = tags.map((T) => project(LAYERS[T.i].g, ANCH[T.i]));
    const order = pts.map((p, i) => i).sort((a, b) => pts[a][1] - pts[b][1]);
    const cw = host.clientWidth, ch = host.clientHeight;
    const colX = rtl ? cw * 0.2 : cw * 0.8;
    tags.forEach((T) => {
      const [x, y] = pts[T.i];
      const slot = order.indexOf(T.i);
      const lx = colX, ly = ch * (0.4 + slot * 0.095);
      T.el.style.transform = `translate(${lx}px, ${ly}px) translate(${rtl ? '-100%' : '0'}, -50%)`;
      T.el.classList.toggle('on', showTags);
      T.ln.setAttribute('x1', x); T.ln.setAttribute('y1', y); T.ln.setAttribute('x2', rtl ? lx + 6 : lx - 6); T.ln.setAttribute('y2', ly);
      T.dt.setAttribute('cx', x); T.dt.setAttribute('cy', y);
      T.ln.style.opacity = T.dt.style.opacity = showTags ? 1 : 0;
    });
    host.parentElement.style.setProperty('--open', E.toFixed(3));
    if (visible) raf = requestAnimationFrame(frame);
  }

  const io = new IntersectionObserver((es) => { visible = es[0].isIntersecting; if (visible && !raf) raf = requestAnimationFrame(frame); }, { rootMargin: '100px' });
  io.observe(host);
  addEventListener('resize', size); addEventListener('pointermove', onMove, { passive: true });
  size(); raf = requestAnimationFrame(frame);

  return () => {
    cancelAnimationFrame(raf); io.disconnect();
    removeEventListener('resize', size); removeEventListener('pointermove', onMove);
    renderer.dispose(); canvas.remove(); layerEl.innerHTML = ''; svg.innerHTML = '';
  };
}

function roundedRect(w, h, r) {
  const s = new THREE.Shape(), x = -w / 2, y = -h / 2;
  s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r); s.lineTo(x + w, y + h - r);
  s.quadraticCurveTo(x + w, y + h, x + w - r, y + h); s.lineTo(x + r, y + h); s.quadraticCurveTo(x, y + h, x, y + h - r);
  s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y); return s;
}
