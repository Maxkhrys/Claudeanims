// Thumbnail + vertical cover for the long-form "Rockstar's War on Leakers" (OnionThumb look).
// Run from this folder: node make.js -> yt.jpg (1280x720), cover.jpg (1080x1920)
// Real logos: GTA VI, Rockstar Games (simple-icons). Letter + fired dev are drawn.
const { chromium } = require('playwright'); const path = require('path');
const Y = '#FFD60A';
const letter = (w) => `<svg viewBox="0 0 300 380" width="${w}"><g transform="rotate(-4 150 190)"><rect x="20" y="10" width="260" height="350" fill="#F3EFE6"/><text x="40" y="62" font-family="monospace" font-weight="700" font-size="24" fill="#141414">NOTICE OF</text><text x="40" y="100" font-family="Anton" font-size="44" fill="#E8283C">DISMISSAL</text>${[0,1,2,3,4,5].map(i=>`<rect x="40" y="${130+i*30}" width="${200-(i%2)*60}" height="11" fill="#b8b2a6"/>`).join('')}<rect x="60" y="300" width="180" height="46" fill="none" stroke="#E8283C" stroke-width="6" transform="rotate(-10 150 323)"/><text x="150" y="336" text-anchor="middle" font-family="Anton" font-size="36" fill="#E8283C" transform="rotate(-10 150 323)">FIRED</text></g></svg>`;
const dev = `<svg viewBox="-150 -230 300 330" width="100%"><circle cx="0" cy="-160" r="52" fill="#d9b48f"/><path d="M-52,-170 Q-50,-225 0,-222 Q52,-225 52,-170 Q30,-195 0,-192 Q-30,-195 -52,-170Z" fill="#2a1b12"/><path d="M-26,-168 q8,-8 16,0 M10,-168 q8,-8 16,0" stroke="#000" stroke-width="6" fill="none"/><path d="M-20,-128 q20,-16 40,0" stroke="#000" stroke-width="6" fill="none"/><path d="M-30,-150 q-6,14 0,22" stroke="#7fd4ff" stroke-width="5" fill="none"/><path d="M-90,100 L-90,-70 Q-90,-100 -55,-100 L55,-100 Q90,-100 90,-70 L90,100Z" fill="#3a3f52"/><rect x="-120" y="-40" width="240" height="140" fill="#b8854a" stroke="#6b4a24" stroke-width="6"/><rect x="-120" y="-40" width="240" height="26" fill="#a0723c"/><text x="0" y="50" text-anchor="middle" font-family="Anton" font-size="34" fill="#4a3216">MY DESK</text><rect x="-80" y="-90" width="50" height="60" fill="#5a8f3a"/><rect x="30" y="-80" width="60" height="44" fill="#222"/></svg>`;
const css=(W,H)=>`@font-face{font-family:Anton;src:url(Anton-400.woff2)}*{margin:0;box-sizing:border-box}body{width:${W}px;height:${H}px;background:#0B0C10;overflow:hidden;position:relative;font-family:Anton;text-transform:uppercase}
.rays{position:absolute;inset:-50%;background:repeating-conic-gradient(from 0deg at 50% 50%,rgba(255,255,255,.045) 0 9deg,transparent 9deg 22deg)}
.glow{position:absolute;border-radius:50%;background:radial-gradient(circle,rgba(232,40,60,.42),transparent 65%)}
.vig{position:absolute;inset:0;background:radial-gradient(ellipse at center,transparent 45%,rgba(0,0,0,.75))}
.st{position:absolute;filter:drop-shadow(7px 0 0 #fff) drop-shadow(-7px 0 0 #fff) drop-shadow(0 7px 0 #fff) drop-shadow(0 -7px 0 #fff) drop-shadow(0 18px 30px rgba(0,0,0,.7))}
.logo{position:absolute;filter:drop-shadow(0 10px 18px rgba(0,0,0,.8))}
.top{position:absolute;color:#fff;line-height:1;text-shadow:0 8px 0 rgba(0,0,0,.6);white-space:nowrap}
.hit{position:absolute;background:${Y};color:#0B0C10;line-height:1;transform:rotate(-3deg);box-shadow:8px 10px 0 rgba(0,0,0,.6);white-space:nowrap}
.ring{position:absolute;border:12px solid ${Y};border-radius:50%;background:rgba(11,12,16,.85);display:flex;align-items:center;justify-content:center;transform:rotate(-6deg);box-shadow:0 0 50px rgba(255,214,10,.45)}
.age{position:absolute;background:#E8283C;color:#fff;line-height:1;transform:rotate(6deg);box-shadow:6px 8px 0 rgba(0,0,0,.6);white-space:nowrap}
.onion{position:absolute;border-radius:50%}img{display:block}`;
const yt=`<style>${css(1280,720)}</style><div class="rays"></div><div class="glow" style="left:620px;top:-60px;width:820px;height:820px"></div>
<div class="ring" style="left:850px;top:250px;width:400px;height:400px">${letter(250)}</div>
<div class="st" style="left:690px;top:330px;width:270px;transform:rotate(-6deg)">${dev}</div>
<div class="vig"></div>
<img class="logo" src="gta6.png" style="left:50px;top:24px;width:300px">
<img class="logo" src="rockstar.svg" style="left:380px;top:50px;width:170px">
<div class="age" style="left:960px;top:190px;font-size:58px;padding:6px 18px 10px">LEAKERS?</div>
<div class="top" style="left:56px;top:305px;font-size:116px">34 GTA 6 DEVS</div>
<div class="hit" style="left:50px;top:460px;font-size:170px;padding:6px 26px 14px">FIRED</div>
<img class="onion" src="onion.png" style="right:26px;top:22px;width:104px">`;
const cover=`<style>${css(1080,1920)}</style><div class="rays"></div><div class="glow" style="left:60px;top:900px;width:1000px;height:1000px"></div>
<div class="ring" style="left:520px;top:1080px;width:460px;height:460px">${letter(290)}</div>
<div class="st" style="left:90px;top:1060px;width:420px;transform:rotate(-6deg)">${dev}</div>
<div class="vig"></div>
<img class="onion" src="onion.png" style="left:62px;top:220px;width:104px">
<img class="logo" src="gta6.png" style="left:250px;top:200px;width:400px">
<img class="logo" src="rockstar.svg" style="left:700px;top:230px;width:220px">
<div class="top" style="left:66px;top:600px;font-size:140px">34 GTA 6 DEVS</div>
<div class="hit" style="left:60px;top:790px;font-size:200px;padding:8px 28px 16px">FIRED</div>
<div class="age" style="left:600px;top:1000px;font-size:76px;padding:6px 20px 12px">LEAKERS?</div>`;

const gavel = (w) => `<svg viewBox="-160 -160 320 320" width="${w}"><g transform="rotate(-30)"><rect x="-20" y="-14" width="190" height="28" rx="10" fill="#6b4220"/><rect x="-80" y="-70" width="100" height="140" rx="16" fill="#4a2c12"/><rect x="-80" y="-70" width="100" height="24" fill="#7a5028"/><rect x="-80" y="46" width="100" height="24" fill="#7a5028"/></g><rect x="-120" y="100" width="200" height="40" rx="8" fill="#5a3a1e"/></svg>`;
const chat = (w) => `<svg viewBox="0 0 320 300" width="${w}"><rect width="320" height="300" rx="14" fill="#313338"/><rect width="320" height="50" rx="14" fill="#232428"/><image href="discord.svg" x="14" y="10" width="30" height="30"/><text x="54" y="34" font-family="Anton" font-size="26" fill="#fff"># room-c</text>${[0,1,2].map(i=>`<circle cx="36" cy="${92+i*70}" r="18" fill="${['#5865F2','#3ba55d','#ed4245'][i]}"/><rect x="66" y="${80+i*70}" width="${200-i*40}" height="12" rx="6" fill="#dbdee1"/><rect x="66" y="${100+i*70}" width="${150-i*30}" height="10" rx="5" fill="#80848e"/>`).join('')}<rect x="10" y="226" width="300" height="60" fill="#f0b23233" stroke="#f0b232" stroke-width="3"/><text x="160" y="266" text-anchor="middle" font-family="Anton" font-size="30" fill="#f0b232">🔒 GTA 6 SECRETS?</text></svg>`;
const ytB=`<style>${css(1280,720)}</style><div class="rays"></div><div class="glow" style="left:620px;top:-60px;width:820px;height:820px"></div>
<div class="ring" style="left:850px;top:250px;width:400px;height:400px">${gavel(300)}</div>
<div class="st" style="left:690px;top:330px;width:270px;transform:rotate(-6deg)">${dev}</div>
<div class="vig"></div>
<img class="logo" src="gta6.png" style="left:50px;top:24px;width:300px">
<img class="logo" src="rockstar.svg" style="left:380px;top:50px;width:170px">
<div class="age" style="left:960px;top:190px;font-size:58px;padding:6px 18px 10px">VERDICT?</div>
<div class="top" style="left:56px;top:315px;font-size:108px">LEAKERS... OR</div>
<div class="hit" style="left:50px;top:460px;font-size:160px;padding:6px 26px 14px">UNION?</div>
<img class="onion" src="onion.png" style="right:26px;top:22px;width:104px">`;
const ytC=`<style>${css(1280,720)}</style><div class="rays"></div><div class="glow" style="left:620px;top:-60px;width:820px;height:820px"></div>
<div class="ring" style="left:850px;top:250px;width:400px;height:400px">${chat(290)}</div>
<div class="st" style="left:690px;top:330px;width:270px;transform:rotate(-6deg)">${dev}</div>
<div class="vig"></div>
<img class="logo" src="gta6.png" style="left:50px;top:24px;width:300px">
<img class="logo" src="rockstar.svg" style="left:380px;top:50px;width:170px">
<div class="age" style="left:960px;top:190px;font-size:58px;padding:6px 18px 10px">34 FIRED</div>
<div class="top" style="left:56px;top:305px;font-size:116px">FIRED OVER A</div>
<div class="hit" style="left:50px;top:460px;font-size:170px;padding:6px 26px 14px">DISCORD</div>
<img class="onion" src="onion.png" style="right:26px;top:22px;width:104px">`;
(async()=>{const b=await chromium.launch();for(const [n,h,W,H] of [['yt',yt,1280,720],['cover',cover,1080,1920],['yt-B',ytB,1280,720],['yt-C',ytC,1280,720]]){require('fs').writeFileSync(n+'.html','<!doctype html><meta charset=utf8><body>'+h);const p=await b.newPage({viewport:{width:W,height:H}});await p.goto('file://'+path.resolve(n+'.html'));await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(400);await p.screenshot({path:n+'.jpg',type:'jpeg',quality:93});}await b.close()})();
