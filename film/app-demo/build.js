const { chromium } = require('playwright');
const fs = require('fs');
const lang = process.argv[2];
const dir = __dirname;
const durs = Object.fromEntries(fs.readFileSync(dir + '/durs.txt', 'utf8').trim().split('\n').map((l) => { const [f, d] = l.split(' '); return [f.replace('.mp3', ''), +d]; }));
const marks = JSON.parse(fs.readFileSync(`${dir}/marks-${lang}.json`));
const M = Object.fromEntries(marks.map((m) => [m.name, m.t]));
const LS = 3.4, LE = 10.6, INTRO = 15.6, VO1 = INTRO - 0.1, VODEV = 3.5;
const devAt = [5.9, 6.8, 7.8, 8.9];
const off = (VO1 + durs[`${lang}-welcome`] + 0.5) - (M.signin - 0.7);
const steps = marks.filter((m) => m.name !== 'end').map((m) => ({ name: m.name, g: m.name === 'welcome' ? INTRO + 0.1 : m.t + off - 0.55, vo: m.name === 'welcome' ? VO1 : m.t + off + 0.15 }));
const secStart = M.end + off - 0.2;
const secVo = durs[`${lang}-security`];
const outroStart = secStart + secVo + 1.3;
const total = +(outroStart + 4.6).toFixed(2);
const cfg = { lang, off, lineStart: LS, lineEnd: LE, devAt, voDev: VODEV, introEnd: INTRO, secStart, secVo: secStart + 0.5, outroStart, total, steps, screenStart: -off };
fs.writeFileSync(`${dir}/cfg-${lang}.json`, JSON.stringify(cfg, null, 1));
console.log(lang, 'off', off.toFixed(2), 'total', total);
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
  await p.goto('file://' + dir + '/stage.html'); await p.evaluate(() => document.fonts.ready);
  await p.evaluate((c) => window.setup(c), cfg);
  const out = `${dir}/frames-${lang}`; fs.mkdirSync(out, { recursive: true });
  const n = Math.ceil(total * 24);
  const only = process.argv[3] ? process.argv[3].split(',').map(Number) : null;
  for (let i = 0; i < n; i++) {
    if (only && !only.includes(i)) continue;
    await p.evaluate((t) => window.render(t), i / 24);
    await p.screenshot({ path: `${out}/${String(i).padStart(5, '0')}.jpg`, type: 'jpeg', quality: 92 });
  }
  if (lang === 'ar' && !only) {
    const q = await b.newPage({ viewport: { width: 594, height: 1068 } }); await q.goto('file://' + dir + '/phone.html'); await q.screenshot({ path: dir + '/phone.png', omitBackground: true });
    const r = await b.newPage({ viewport: { width: 406, height: 880 } }); await r.goto('file://' + dir + '/mask.html'); await r.screenshot({ path: dir + '/mask.png' });
  }
  await b.close();
})();
