import { chromium } from 'playwright';
const b = await chromium.launch({ args:['--no-sandbox'] });
const p = await b.newPage({ viewport:{width:1300,height:1100} });
p.on('pageerror', e=>console.log('ERR', e.message));
await p.goto('http://localhost:8099/test/sprites-sheet.html');
await p.waitForTimeout(800);
await p.screenshot({ path:'shots/lembar-sprite.png', fullPage:true });
await b.close();
