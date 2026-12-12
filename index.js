<!DOCTYPE html>
<html lang="id">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>Happy Birthday 💌</title>
<link href="https://fonts.googleapis.com/css2?family=Pinyon+Script&family=Jost:wght@400;500;600&display=swap" rel="stylesheet">
<style>
:root{--red:#7a0a14;--dark:#3d0409;--cream:#f4ecd8;--gold:#d9b26a;--wax:#b3121f}
*{box-sizing:border-box;margin:0;padding:0;-webkit-tap-highlight-color:transparent}
html,body{height:100%;overflow:hidden;background:var(--dark);font-family:'Jost',sans-serif;color:var(--cream)}
body{background:radial-gradient(ellipse at center,#8e0f1b 0%,#5a0710 60%,#2e0307 100%)}
#stars{position:fixed;inset:0;pointer-events:none}
.star{position:absolute;color:var(--gold);animation:tw 3s infinite ease-in-out}
@keyframes tw{50%{opacity:.2;transform:scale(.6)}}
.scene{position:fixed;inset:0;display:none;flex-direction:column;align-items:center;justify-content:center;padding:20px;text-align:center}
.scene.on{display:flex;animation:fin .6s}
@keyframes fin{from{opacity:0}}
.script{font-family:'Pinyon Script',cursive;font-weight:400}
h1.script{font-size:clamp(36px,8vw,64px);margin-bottom:28px}
.hint{font-family:'Pinyon Script',cursive;font-size:22px;margin-top:26px;opacity:.9}
/* amplop */
.env{position:relative;width:min(320px,80vw);height:min(210px,52vw);background:#f1e9d3;border-radius:6px;box-shadow:0 14px 30px #0008;cursor:pointer;transition:transform .3s}
.env:hover{transform:scale(1.04)}
.env:before{content:"";position:absolute;inset:0;background:linear-gradient(to bottom right,transparent 49.5%,#0000000d 50%) 0 0/50% 100% no-repeat,linear-gradient(to bottom left,transparent 49.5%,#0000000d 50%) 100% 0/50% 100% no-repeat}
.flap{position:absolute;left:0;top:0;width:100%;height:58%;background:#e9dfc4;clip-path:polygon(0 0,100% 0,50% 100%);transform-origin:top;transition:transform .8s}
.seal{position:absolute;left:50%;top:50%;width:54px;height:54px;margin:-27px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#e0303c,var(--wax) 55%,#6e0710);box-shadow:0 3px 8px #0007;display:grid;place-items:center;font-size:22px;z-index:2;transition:.5s}
.env.open .flap{transform:rotateX(180deg)}
.env.open .seal{opacity:0;transform:scale(2)}
/* kartu */
.card-wrap{position:relative;width:min(340px,88vw);height:340px}
.item{position:absolute;box-shadow:0 8px 18px #0007}
.pol{background:#fff;padding:6px 6px 22px;color:#333}
.pol .ph,.pol img{width:100%;height:100%;display:block;object-fit:cover;background:linear-gradient(135deg,#c8a0a0,#8a5a60)}
.paper{left:50%;top:70px;width:200px;margin-left:-100px;background:#f7f0e0;color:#7a0a14;padding:20px 10px;transform:rotate(-3deg);clip-path:polygon(0 4%,10% 0,22% 4%,35% 0,50% 3%,65% 0,80% 4%,92% 0,100% 3%,100% 100%,0 100%)}
.paper b{font-family:'Pinyon Script',cursive;font-size:36px;font-weight:400;display:block;line-height:1}
.paper small{letter-spacing:2px;font-size:11px}
.fl{position:absolute;font-size:34px;animation:fl 4s infinite ease-in-out}
@keyframes fl{50%{transform:translateY(-8px) rotate(6deg)}}
.tap{font-size:11px;letter-spacing:2px;text-decoration:underline;cursor:pointer;margin-top:20px;background:none;border:0;color:var(--cream);font-family:inherit}
/* menu */
.menu{display:grid;grid-template-columns:repeat(3,1fr);gap:22px 26px;max-width:460px}
.mi{background:none;border:0;color:var(--cream);cursor:pointer;font-family:'Pinyon Script',cursive;font-size:20px;text-decoration:underline}
.mi span{display:block;font-size:54px;font-family:sans-serif;text-decoration:none;filter:drop-shadow(0 4px 5px #0008);transition:.3s}
.mi:hover span{transform:translateY(-6px) rotate(-6deg)}
.back{position:fixed;top:16px;right:16px;background:#2fb457;color:#fff;border:0;border-radius:8px;padding:7px 14px;font:600 12px 'Jost';cursor:pointer;z-index:9;box-shadow:0 3px 8px #0006}
/* gallery */
.gal{position:relative;width:min(560px,94vw);height:min(420px,70vh)}
.gal .pol{width:34%;aspect-ratio:3/3.6;cursor:pointer;transition:.3s}
.gal .pol:hover{transform:scale(1.12) rotate(0)!important;z-index:5}
.gal .pol i{position:absolute;bottom:3px;left:0;right:0;font:20px 'Pinyon Script';font-style:normal}
/* playlist */
.player{display:flex;gap:16px;align-items:center;background:#141414;border-radius:16px;padding:18px;width:min(420px,92vw);box-shadow:0 12px 30px #000a}
.disc{flex:none;width:110px;height:110px;border-radius:50%;background:repeating-radial-gradient(#111 0 3px,#1c1c1c 4px 5px);display:grid;place-items:center;border:2px solid #000}
.disc div{width:46px;height:46px;border-radius:50%;background:radial-gradient(#b3121f,#6e0710)}
.disc.spin{animation:sp 4s linear infinite}
@keyframes sp{to{transform:rotate(360deg)}}
.pi{text-align:left;font-size:13px}.pi b{font-size:15px}
.pb{margin-top:10px;width:34px;height:34px;border-radius:50%;border:0;background:#c4182a;color:#fff;cursor:pointer;font-size:14px}
.neon{margin-top:26px;font-size:46px;color:#9fd8ff;text-shadow:0 0 8px #4ab0ff,0 0 20px #2a7fff}
/* journey */
.tl{max-width:360px;max-height:70vh;overflow:auto;text-align:left;border-left:2px solid var(--gold);padding-left:18px}
.tl div{margin-bottom:20px;position:relative}
.tl div:before{content:"";position:absolute;left:-25px;top:5px;width:12px;height:12px;border-radius:50%;background:var(--gold)}
.tl b{color:var(--gold);font-size:13px}
.big{font-size:clamp(46px,14vw,80px);font-family:'Pinyon Script';color:var(--gold)}
.gift{font-size:100px;cursor:pointer;transition:.3s;background:none;border:0}.gift:hover{transform:scale(1.1) rotate(-5deg)}
.msg{max-width:360px;line-height:1.7;font-size:17px;background:#f7f0e0;color:#5a0710;padding:22px;border-radius:6px;box-shadow:0 10px 24px #0008}
.conf{position:fixed;top:-20px;font-size:24px;animation:cf 3s linear forwards;pointer-events:none;z-index:20}
@keyframes cf{to{transform:translateY(110vh) rotate(540deg)}}
</style>
</head>
<body>
<div id="stars"></div>

<!-- 1. AMPLOP -->
<section class="scene on" id="s-envelope">
  <h1 class="script">Press the Envelope</h1>
  <div class="env" id="env"><div class="flap"></div><div class="seal">❦</div></div>
  <p class="hint">ketuk untuk lanjut</p>
</section>

<!-- 2. KARTU -->
<section class="scene" id="s-card">
  <div class="card-wrap">
    <div class="item pol" style="left:10px;top:150px;width:110px;height:130px;transform:rotate(-7deg)"><img src="foto/1.jpg" onerror="this.className='ph';this.removeAttribute('src')"></div>
    <div class="item pol" style="right:5px;top:30px;width:80px;height:150px;transform:rotate(4deg)"><img src="foto/2.jpg" onerror="this.className='ph';this.removeAttribute('src')"></div>
    <div class="item paper"><b data-t="greet">Happy Birthday</b><small id="who"></small></div>
    <span class="fl" style="left:120px;top:230px;font-size:60px">🦋</span>
    <span class="fl" style="right:30px;top:0">🌹</span>
    <span class="fl" style="left:30px;top:100px;font-size:28px">🌸</span>
  </div>
  <button class="tap" onclick="go('s-menu')">TAP FOR SURPRISE</button>
</section>

<!-- 3. MENU -->
<section class="scene" id="s-menu">
  <h1 class="script">Choose the Surprise</h1>
  <div class="menu">
    <button class="mi" onclick="go('s-journey')"><span>📷</span>Journey</button>
    <button class="mi" onclick="go('s-moment')"><span>⏱️</span>Moment</button>
    <button class="mi" onclick="go('s-gallery')"><span>🖼️</span>Gallery</button>
    <button class="mi" onclick="go('s-playlist')"><span>💿</span>Playlist</button>
    <button class="mi" onclick="go('s-voice')"><span>📼</span>Voice</button>
    <button class="mi" onclick="go('s-gift')"><span>🎁</span>Gift</button>
  </div>
</section>

<!-- GALLERY -->
<section class="scene" id="s-gallery">
  <button class="back" onclick="go('s-menu')">BACK ›</button>
  <div class="gal" id="gal"></div>
</section>

<!-- PLAYLIST -->
<section class="scene" id="s-playlist">
  <button class="back" onclick="go('s-menu')">BACK ›</button>
  <div class="player">
    <div class="disc" id="disc"><div></div></div>
    <div class="pi"><b>Happy Birthday</b><br><span id="pl-sub"></span><br><button class="pb" id="pbtn">▶</button> PLAYLIST</div>
  </div>
  <div class="neon">♪ ♫ ♪</div>
</section>

<!-- JOURNEY -->
<section class="scene" id="s-journey">
  <button class="back" onclick="go('s-menu')">BACK ›</button>
  <h1 class="script">Our Journey</h1>
  <div class="tl" id="tl"></div>
</section>

<!-- MOMENT -->
<section class="scene" id="s-moment">
  <button class="back" onclick="go('s-menu')">BACK ›</button>
  <h1 class="script">Our Moment</h1>
  <div class="big" id="days">0</div>
  <p>hari bersama sejak <span id="since"></span></p>
</section>

<!-- VOICE -->
<section class="scene" id="s-voice">
  <button class="back" onclick="go('s-menu')">BACK ›</button>
  <h1 class="script">Voice Message</h1>
  <div style="font-size:80px">📼</div>
  <audio controls src="audio/voice.mp3" style="margin-top:20px;max-width:90vw"></audio>
</section>

<!-- GIFT -->
<section class="scene" id="s-gift">
  <button class="back" onclick="go('s-menu')">BACK ›</button>
  <button class="gift" id="giftbtn">🎁</button>
  <div class="msg" id="msg" style="display:none"></div>
  <p class="hint" id="gh">ketuk hadiahnya</p>
</section>

<audio id="bgm" src="audio/lagu.mp3" loop></audio>

<script>
/* ===== EDIT BAGIAN INI ===== */
const CFG={
  nama:"Rina",
  dari:"Budi",
  tglLahir:"05-20",            // bulan-tanggal
  mulaiBersama:"2023-02-14",   // tanggal jadian / kenal
  jumlahFoto:6,                // foto/1.jpg ... foto/6.jpg
  captionFoto:["pelukan kita","jalan-jalan","senyummu","petualangan","malam spesial","random day"],
  journey:[
    ["14 Feb 2023","Pertama kali kita resmi bersama."],
    ["Juli 2023","Liburan pertama kita ke pantai."],
    ["Des 2024","Ulang tahun pertama yang kita rayakan."],
    ["Hari ini","Dan aku masih ingin ada di cerita ini."]
  ],
  pesan:"Selamat ulang tahun, sayang! Terima kasih sudah jadi rumah paling nyaman buatku. Semoga semua doa dan mimpimu terkabul. I love you. 💌"
};
/* =========================== */
const $=id=>document.getElementById(id);
// bintang
for(let i=0;i<40;i++){const s=document.createElement('div');s.className='star';s.textContent='✦';
 s.style.cssText=`left:${Math.random()*100}%;top:${Math.random()*100}%;font-size:${6+Math.random()*10}px;animation-delay:${Math.random()*3}s`;$('stars').appendChild(s)}
function go(id){document.querySelectorAll('.scene').forEach(s=>s.classList.remove('on'));$(id).classList.add('on')}
$('who').textContent=`${CFG.nama.toUpperCase()} · ${CFG.tglLahir.replace('-','.')}`;
$('pl-sub').textContent=`untuk ${CFG.nama} - dari ${CFG.dari}`;
// amplop
$('env').onclick=()=>{$('env').classList.add('open');const b=$('bgm');b.play().catch(()=>{});setTimeout(()=>go('s-card'),1100)};
// galeri
const pos=[[2,4,-6],[34,0,4],[64,6,-3],[6,48,5],[36,44,-5],[66,50,3]];
for(let i=0;i<CFG.jumlahFoto;i++){const p=pos[i%6];const d=document.createElement('div');d.className='item pol';
 d.style.cssText=`left:${p[0]}%;top:${p[1]}%;transform:rotate(${p[2]}deg)`;
 d.innerHTML=`<img src="foto/${i+1}.jpg" onerror="this.className='ph';this.removeAttribute('src')"><i>${CFG.captionFoto[i]||''}</i>`;$('gal').appendChild(d)}
// playlist
$('pbtn').onclick=()=>{const b=$('bgm');if(b.paused){b.play();$('pbtn').textContent='❚❚';$('disc').classList.add('spin')}else{b.pause();$('pbtn').textContent='▶';$('disc').classList.remove('spin')}};
// journey
$('tl').innerHTML=CFG.journey.map(j=>`<div><b>${j[0]}</b><br>${j[1]}</div>`).join('');
// moment
const d0=new Date(CFG.mulaiBersama);$('days').textContent=Math.floor((Date.now()-d0)/864e5).toLocaleString('id-ID');
$('since').textContent=d0.toLocaleDateString('id-ID',{day:'numeric',month:'long',year:'numeric'});
// gift
$('giftbtn').onclick=()=>{$('giftbtn').style.display='none';$('gh').style.display='none';$('msg').style.display='block';$('msg').textContent=CFG.pesan;
 for(let i=0;i<40;i++){const c=document.createElement('span');c.className='conf';c.textContent=['🎉','✨','❤️','🌸'][i%4];
 c.style.left=Math.random()*100+'%';c.style.animationDelay=Math.random()*1.5+'s';document.body.appendChild(c);setTimeout(()=>c.remove(),5000)}};
</script>
</body>
</html>
