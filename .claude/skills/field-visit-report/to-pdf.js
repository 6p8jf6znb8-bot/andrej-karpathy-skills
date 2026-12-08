// Usage: node to-pdf.js /abs/path/index.html /abs/path/out.pdf  (A4, white, target 2 pages)
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 900, height: 1200 } });
  await p.goto('file://' + process.argv[2] + '', { waitUntil: 'networkidle' });
  await p.addStyleTag({ content: `@page{size:A4;margin:0}body{zoom:.9;width:calc(100vw/.9);min-height:calc(100vh/.9)}html,body{-webkit-print-color-adjust:exact;print-color-adjust:exact;background:#ffffff}
  .wrap{padding-top:0}figure,.item,.stat,.card,.recs li,.closing,tr{break-inside:avoid}h2{break-after:avoid;margin:22px 0 10px}figure img{height:150px}.photos{grid-template-columns:repeat(3,minmax(0,1fr))}.cards4{margin-top:14px}.closing{margin-top:22px}` });
  await p.evaluate(() => document.fonts.ready);
  await p.pdf({ path: process.argv[3], format: 'A4', printBackground: true, margin: {top:'0',bottom:'0',left:'0',right:'0'} });
  await b.close();
})();
