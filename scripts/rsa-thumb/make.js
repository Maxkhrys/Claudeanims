// Thumbnails + vertical cover for the long-form "The Lock on Everything: RSA-2048" (OnionThumb look).
// Run from this folder: node make.js -> yt.jpg, yt-B.jpg (1280x720), cover.jpg (1080x1920)
// Real logos: NSA seal, OpenAI, Anthropic (simple-icons). Padlock + scared face are drawn.
const { chromium } = require('playwright');
const path = require('path');
const Y = '#FFD60A';
const lock = (w) => `<svg viewBox="-160 -190 320 360" width="${w}"><path d="M-70,-30 L-70,-95 Q-70,-165 0,-165 Q70,-165 70,-95 L70,-30" fill="none" stroke="#c9ccd4" stroke-width="26"/><rect x="-115" y="-40" width="230" height="190" rx="24" fill="${Y}" stroke="#000" stroke-width="7"/><circle cx="0" cy="35" r="24" fill="#141414"/><rect x="-10" y="42" width="20" height="56" rx="6" fill="#141414"/><text x="0" y="135" text-anchor="middle" font-family="Anton" font-size="34" fill="#141414">RSA-2048</text><path d="M-70,-40 L-52,8 L-88,54 L-50,104 L-70,150 M-52,8 L-28,28 M60,-40 L44,0 L76,40" fill="none" stroke="#000" stroke-width="9"/></svg>`;
const face = `<svg viewBox="-150 -230 300 330" width="100%"><circle cx="0" cy="-160" r="54" fill="#d9b48f"/><path d="M-54,-172 Q-52,-228 0,-225 Q54,-228 54,-172 Q30,-200 0,-196 Q-30,-200 -54,-172Z" fill="#2a1b12"/><circle cx="-20" cy="-166" r="12" fill="#fff" stroke="#000" stroke-width="4"/><circle cx="20" cy="-166" r="12" fill="#fff" stroke="#000" stroke-width="4"/><circle cx="-20" cy="-164" r="5" fill="#000"/><circle cx="20" cy="-164" r="5" fill="#000"/><path d="M-36,-188 l22,6 M36,-188 l-22,6" stroke="#000" stroke-width="6"/><ellipse cx="0" cy="-124" rx="16" ry="20" fill="#3a1010"/><path d="M-90,100 L-90,-70 Q-90,-100 -55,-100 L55,-100 Q90,-100 90,-70 L90,100Z" fill="#3a3f52"/><rect x="-70" y="-60" width="140" height="100" rx="12" fill="#111" stroke="#666" stroke-width="5"/><rect x="-60" y="-50" width="120" height="70" fill="#1b3b8a"/><text x="0" y="-6" text-anchor="middle" font-family="Anton" font-size="26" fill="#fff">BANK</text><path d="M-92,-40 L-126,-120 M92,-40 L126,-120" stroke="#3a3f52" stroke-width="34" stroke-linecap="round"/><circle cx="-128" cy="-126" r="20" fill="#d9b48f"/><circle cx="128" cy="-126" r="20" fill="#d9b48f"/></svg>`;
const css = (W, H) => `@font-face{font-family:Anton;src:url(Anton-400.woff2)}*{margin:0;box-sizing:border-box}body{width:${W}px;height:${H}px;background:#0B0C10;overflow:hidden;position:relative;font-family:Anton;text-transform:uppercase}
.rays{position:absolute;inset:-50%;background:repeating-conic-gradient(from 0deg at 50% 50%,rgba(255,255,255,.045) 0 9deg,transparent 9deg 22deg)}
.glow{position:absolute;border-radius:50%;background:radial-gradient(circle,rgba(232,40,60,.45),transparent 65%)}
.vig{position:absolute;inset:0;background:radial-gradient(ellipse at center,transparent 45%,rgba(0,0,0,.75))}
.st{position:absolute;filter:drop-shadow(7px 0 0 #fff) drop-shadow(-7px 0 0 #fff) drop-shadow(0 7px 0 #fff) drop-shadow(0 -7px 0 #fff) drop-shadow(0 18px 30px rgba(0,0,0,.7))}
.logo{position:absolute;filter:drop-shadow(0 10px 18px rgba(0,0,0,.8))}
.top{position:absolute;color:#fff;line-height:1;text-shadow:0 8px 0 rgba(0,0,0,.6);white-space:nowrap}
.hit{position:absolute;background:${Y};color:#0B0C10;line-height:1;transform:rotate(-3deg);box-shadow:8px 10px 0 rgba(0,0,0,.6);white-space:nowrap}
.ring{position:absolute;border:12px solid ${Y};border-radius:50%;background:rgba(11,12,16,.85);display:flex;align-items:center;justify-content:center;transform:rotate(-6deg);box-shadow:0 0 50px rgba(255,214,10,.45)}
.age{position:absolute;background:#E8283C;color:#fff;line-height:1;transform:rotate(6deg);box-shadow:6px 8px 0 rgba(0,0,0,.6);white-space:nowrap}
.onion{position:absolute;border-radius:50%}img{display:block}`;
const logos = (x, y, s = 1) => `<img class="logo" src="nsa-seal.png" style="left:${x}px;top:${y}px;width:${150 * s}px">
<img class="logo" src="openai.svg" style="left:${x + 175 * s}px;top:${y + 30 * s}px;width:${90 * s}px">
<img class="logo" src="anthropic.svg" style="left:${x + 290 * s}px;top:${y + 30 * s}px;width:${90 * s}px">`;
const ytBase = (top, hit, tag, topSize, hitSize) => `<style>${css(1280, 720)}</style><div class="rays"></div><div class="glow" style="left:620px;top:-60px;width:820px;height:820px"></div>
<div class="ring" style="left:850px;top:250px;width:400px;height:400px">${lock(260)}</div>
<div class="st" style="left:680px;top:330px;width:270px;transform:rotate(-6deg)">${face}</div>
<div class="vig"></div>
${logos(50, 24)}
<div class="age" style="left:930px;top:190px;font-size:54px;padding:6px 18px 10px">${tag}</div>
<div class="top" style="left:56px;top:${topSize > 110 ? 300 : 315}px;font-size:${topSize}px">${top}</div>
<div class="hit" style="left:50px;top:460px;font-size:${hitSize}px;padding:6px 26px 14px">${hit}</div>
<img class="onion" src="onion.png" style="right:26px;top:22px;width:104px">`;
const yt = ytBase('RSA-2048', 'CRACKED?', 'NSA WARNING', 130, 170);
const ytB = ytBase('THE NSA SAID', 'CHANGE IT NOW', 'AI FOUND IT', 108, 112);
const cover = `<style>${css(1080, 1920)}</style><div class="rays"></div><div class="glow" style="left:60px;top:900px;width:1000px;height:1000px"></div>
<div class="ring" style="left:520px;top:1080px;width:460px;height:460px">${lock(300)}</div>
<div class="st" style="left:90px;top:1060px;width:420px;transform:rotate(-6deg)">${face}</div>
<div class="vig"></div>
<img class="onion" src="onion.png" style="left:62px;top:220px;width:104px">
${logos(240, 190, 1.3)}
<div class="top" style="left:66px;top:600px;font-size:160px">RSA-2048</div>
<div class="hit" style="left:60px;top:800px;font-size:200px;padding:8px 28px 16px">CRACKED?</div>
<div class="age" style="left:560px;top:1010px;font-size:72px;padding:6px 20px 12px">NSA WARNING</div>`;
(async () => {
  const b = await chromium.launch();
  for (const [name, html, W, H] of [['yt', yt, 1280, 720], ['yt-B', ytB, 1280, 720], ['cover', cover, 1080, 1920]]) {
    const fs = require('fs');
    fs.writeFileSync(path.join(__dirname, name + '.html'), html);
    const p = await b.newPage({ viewport: { width: W, height: H } });
    await p.goto('file://' + path.join(__dirname, name + '.html'));
    await p.waitForTimeout(400);
    await p.screenshot({ path: path.join(__dirname, name + '.jpg'), type: 'jpeg', quality: 92 });
  }
  await b.close();
})();
