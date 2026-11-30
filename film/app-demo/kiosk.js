const { chromium } = require('playwright'); const { execSync } = require('child_process');
const sql = (q) => execSync(`python3 -c "import sqlite3;c=sqlite3.connect('/home/user/imtiyas-os/data/diwan.db');c.execute(\\"${q}\\");c.commit()"`);
(async () => { const b = await chromium.launch();
  for (const l of ['ar', 'en']) { sql(`UPDATE users SET lang='${l}', numerals='${l === 'ar' ? 'arab' : 'latn'}'`);
    const p = await b.newPage({ viewport: { width: 768, height: 1024 }, deviceScaleFactor: 1.5, hasTouch: true, isMobile: true });
    await p.goto('http://localhost:8000/app#rooms'); await p.waitForTimeout(2000); await p.screenshot({ path: `dev/kiosk-${l}.png` }); await p.close(); }
  sql("UPDATE users SET lang='en', numerals='latn'"); await b.close(); })();
