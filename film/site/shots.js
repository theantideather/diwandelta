const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch();
  for (const lang of ['ar', 'en']) {
    const ctx = await b.newContext({ viewport: { width: 393, height: 852 }, deviceScaleFactor: 3 });
    await ctx.addInitScript((L) => { try { if (!sessionStorage.getItem('x')) { localStorage.clear(); localStorage.setItem('diwan-m:lang', JSON.stringify(L)); sessionStorage.setItem('x', 1); } } catch (e) {} }, lang);
    const p = await ctx.newPage(); const W = (ms) => p.waitForTimeout(ms); const top = () => p.locator('#app > .screen').last();
    const shot = (n) => p.screenshot({ path: `ph-${n}-${lang}.png` });
    const click = async (sel, w = 900) => { await (typeof sel === 'string' ? p.locator(sel) : sel).first().click(); await W(w); };
    await p.goto('http://localhost:8090/'); await W(2000); await shot('welcome');
    await click('.actions .btn.pri'); await shot('signin');
    await click('#m-theqa'); await click('#m-theqa-push', 1000); await click('#push-send', 2800); await click('#notif', 1000); await shot('approve');
    await click('#push-approve', 1300); await shot('access');
    await click('#access-go', 1300); await shot('home');
    await click('#cta-book', 1100); await click(top().locator('.day').nth(1), 400); await click(top().locator('.times .chip:has-text("10:00")'), 600); await shot('when');
    await click('#next-when', 1100); await click(top().locator('.need').nth(1), 500); await click('#next-who', 1300); await shot('rooms');
    await click('#next-rooms', 1100); await p.mouse.move(196, 470); await p.mouse.wheel(0, 330); await W(700);
    await click(top().locator('.prio-pick button').nth(2), 500); await click(top().locator('.private-row .switch'), 900); await shot('confirm');
    await click('#next-review', 2200); await shot('ticket'); await p.mouse.wheel(0, 420); await W(1200); await shot('ticket2');
    await ctx.close();
  }
  await b.close();
})();
