// Thumbnail + vertical cover for the "GTA 6 Ban Part 2" Short: YouTube strikes GTA 6 streamers (OnionThumb look).
// Run from this folder: node make.js  -> yt.jpg (1280x720), cover.jpg (1080x1920)
// Real logos: GTA VI, YouTube (simple-icons). The club stream is drawn; figures censored.
const { chromium } = require('playwright'); const path = require('path');
const Y = '#FFD60A';
const photo = (w) => `<svg viewBox="0 0 400 300" width="${w}"><rect width="400" height="300" fill="#F1ECE2"/><rect x="16" y="16" width="368" height="230" fill="#0b0d1c"/><rect x="80" y="44" width="240" height="70" rx="10" fill="none" stroke="#FF2BD6" stroke-width="6"/><text x="200" y="98" text-anchor="middle" font-family="Anton" font-size="50" fill="#FF2BD6" letter-spacing="6">CLUB</text><rect x="70" y="170" width="260" height="50" fill="#000"/><text x="200" y="207" text-anchor="middle" font-family="Anton" font-size="34" fill="#fff" letter-spacing="3">CENSORED</text><rect x="28" y="26" width="56" height="24" rx="4" fill="#FF0000"/><text x="56" y="44" text-anchor="middle" font-family="Anton" font-size="18" fill="#fff">LIVE</text><text x="200" y="280" text-anchor="middle" font-family="monospace" font-weight="700" font-size="20" fill="#333">GTA 6 · LIVESTREAM</text></svg>`;
const pad = `<svg viewBox="-160 -110 320 220" width="100%"><path d="M-110,-60 C-150,-60 -160,0 -150,60 C-140,110 -95,110 -70,60 L-40,20 L40,20 L70,60 C95,110 140,110 150,60 C160,0 150,-60 110,-60 Z" fill="#1b1d24" stroke="#000" stroke-width="6"/><rect x="-100" y="-20" width="50" height="16" rx="4" fill="#5b6070"/><rect x="-83" y="-37" width="16" height="50" rx="4" fill="#5b6070"/><circle cx="80" cy="-30" r="11" fill="#22E6FF"/><circle cx="105" cy="-8" r="11" fill="#E8283C"/><circle cx="55" cy="-8" r="11" fill="#FF2BD6"/><circle cx="80" cy="14" r="11" fill="#39FF88"/><text x="0" y="-70" text-anchor="middle" font-family="Anton" font-size="70" fill="#E8283C">!!</text></svg>`;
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
<div class="ring" style="left:790px;top:230px;width:440px;height:440px">${photo(330)}</div>
<div class="st" style="left:690px;top:470px;width:230px;transform:rotate(-12deg)">${pad}</div>
<div class="vig"></div>
<img class="logo" src="gta6.png" style="left:50px;top:24px;width:330px">
<img class="logo" src="yt-red.svg" style="left:410px;top:60px;width:170px">
<div class="age" style="left:1010px;top:220px;font-size:60px;padding:6px 18px 10px">PART 2</div>
<div class="top" style="left:56px;top:300px;font-size:132px">Playing GTA 6</div>
<div class="hit" style="left:50px;top:460px;font-size:150px;padding:6px 26px 14px">= STRIKE</div>
<img class="onion" src="onion.png" style="right:26px;top:22px;width:104px">`;
const cover=`<style>${css(1080,1920)}</style><div class="rays"></div><div class="glow" style="left:60px;top:900px;width:1000px;height:1000px"></div>
<div class="ring" style="left:330px;top:1040px;width:520px;height:520px">${photo(400)}</div>
<div class="st" style="left:90px;top:1330px;width:300px;transform:rotate(-12deg)">${pad}</div>
<div class="vig"></div>
<img class="onion" src="onion.png" style="left:62px;top:220px;width:104px">
<img class="logo" src="gta6.png" style="left:250px;top:210px;width:420px">
<img class="logo" src="yt-red.svg" style="left:710px;top:250px;width:200px">
<div class="top" style="left:66px;top:600px;font-size:150px">Playing GTA 6</div>
<div class="hit" style="left:60px;top:800px;font-size:180px;padding:8px 28px 16px">= STRIKE</div>
<div class="age" style="left:640px;top:1030px;font-size:80px;padding:6px 20px 12px">PART 2</div>`;
(async()=>{const b=await chromium.launch();for(const [n,h,W,H] of [['yt',yt,1280,720],['cover',cover,1080,1920]]){require('fs').writeFileSync(n+'.html','<!doctype html><meta charset=utf8><body>'+h);const p=await b.newPage({viewport:{width:W,height:H}});await p.goto('file://'+path.resolve(n+'.html'));await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(400);await p.screenshot({path:n+'.jpg',type:'jpeg',quality:93});}await b.close()})();
