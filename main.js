/* Pixel & Harmony – trình phát nhạc, thư viện, quiz */
"use strict";
var ctx=null,master=null,cur=null,timer=null,step=0,sfx=true;
function ac(){if(!ctx){ctx=new(window.AudioContext||window.webkitAudioContext)();master=ctx.createGain();master.gain.value=.45;master.connect(ctx.destination)}if(ctx.state==="suspended")ctx.resume();return ctx}
function hz(m){return 440*Math.pow(2,(m-69)/12)}
function tone(f,d,type,v,when){var c=ac(),t=when||c.currentTime,o=c.createOscillator(),g=c.createGain();o.type=type;o.frequency.value=f;
 g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g);g.connect(master);o.start(t);o.stop(t+d+.02)}
function click(){if(!sfx)return;tone(880,.06,"square",.07);tone(1320,.08,"square",.05,ac().currentTime+.05)}
var TR=[
 {id:"lofi",n:"Rainy Pixel Café",g:"Chill",bpm:76,w:"triangle",bw:"sine",m:[69,0,72,0,76,0,72,0,67,0,71,0,74,0,71,0],b:[45,0,0,0,45,0,0,0,43,0,0,0,43,0,0,0],d:"Lo-fi nhẹ để học bài hoặc code khuya. Hợp với những màn chơi không cần vội."},
 {id:"quest",n:"Hero’s First Steps",g:"RPG",bpm:132,w:"square",bw:"triangle",m:[72,76,79,76,72,76,79,84,74,77,81,77,74,77,81,86],b:[48,0,48,0,48,0,48,0,50,0,50,0,50,0,50,0],d:"Arpeggio sáng, nhịp bước đều: cảm giác vừa rời làng để bắt đầu hành trình."},
 {id:"boss",n:"Final Boss Protocol",g:"Boss Fight",bpm:158,w:"sawtooth",bw:"square",m:[64,64,67,64,64,70,64,69,64,64,67,64,71,70,67,64],b:[40,40,0,40,40,40,0,40,38,38,0,38,38,38,0,38],d:"Bass dồn dập và giai điệu hẹp, tạo áp lực đúng kiểu trận cuối."},
 {id:"space",n:"Orbit Idle",g:"Chill",bpm:84,w:"sine",bw:"sine",m:[67,0,0,71,0,0,74,0,0,71,0,0,66,0,0,0],b:[43,0,0,0,0,0,0,0,50,0,0,0,0,0,0,0],d:"Âm thưa, rộng và lơ lửng như đang trôi giữa không gian."},
 {id:"fps",n:"Red Zone Rush",g:"FPS",bpm:146,w:"square",bw:"sawtooth",m:[57,0,57,60,0,57,0,63,57,0,57,60,0,65,63,0],b:[33,33,0,33,33,0,33,0,33,33,0,33,36,0,35,0],d:"Nhịp ngắt, căng và gọn như một vòng giao tranh tốc độ cao."}
];
function playStep(){var t=TR[cur],c=ac(),s=step%16,sec=60/t.bpm/2;
 if(t.m[s])tone(hz(t.m[s]),sec*1.6,t.w,.12);if(t.b[s])tone(hz(t.b[s]),sec*1.8,t.bw,.16);step++}
function start(i){stop(true);cur=i;step=0;ac();playStep();timer=setInterval(playStep,60000/TR[i].bpm/2*1000);ui()}
function stop(q){clearInterval(timer);timer=null;if(!q){cur=cur;ui()}}
function toggle(i){if(timer&&cur===i)stop();else start(i)}
var lastClip=null;
function clip(i,after){start(i);clearTimeout(lastClip);lastClip=setTimeout(function(){stop();if(after)after()},5200)}
/* mini player */
var sel=document.getElementById("mSel"),mBtn=document.getElementById("mBtn");
TR.forEach(function(t,i){var o=document.createElement("option");o.value=i;o.textContent=t.n+" – "+t.g;sel.appendChild(o)});
mBtn.onclick=function(){toggle(+sel.value)};
sel.onchange=function(){if(timer)start(+sel.value)};
document.getElementById("vol").oninput=function(e){ac();master.gain.value=e.target.value/100};
document.getElementById("sfxOn").onchange=function(e){sfx=e.target.checked};
function ui(){var on=!!timer;document.getElementById("mini").classList.toggle("playing",on);
 mBtn.textContent=on?"❚❚":"▶";mBtn.setAttribute("aria-label",on?"Tạm dừng":"Bật nhạc nền");
 document.querySelectorAll("[data-trk]").forEach(function(b){var p=on&&+b.dataset.trk===cur;b.textContent=p?"❚❚":"▶";b.setAttribute("aria-label",(p?"Dừng ":"Nghe ")+TR[+b.dataset.trk].n)});
 if(cur!==null&&on)sel.value=cur}
/* library */
var G=["Tất cả","RPG","Boss Fight","FPS","Chill"],flt="Tất cả",chips=document.getElementById("chips"),lib=document.getElementById("lib");
function drawLib(){chips.innerHTML="";G.forEach(function(g){var b=document.createElement("button");b.className="chip";b.textContent=g;b.setAttribute("aria-pressed",g===flt);
 b.onclick=function(){flt=g;drawLib()};chips.appendChild(b)});
 lib.innerHTML="";TR.forEach(function(t,i){if(flt!=="Tất cả"&&t.g!==flt)return;var d=document.createElement("article");d.className="card trk";
 d.innerHTML='<button class="ico" data-trk="'+i+'"></button><div><h3 style="margin:0;font-size:19px"></h3><span class="meta"></span><p></p></div>';
 d.querySelector("h3").textContent=t.n;d.querySelector(".meta").textContent=t.g+" · "+t.bpm+" BPM";d.querySelector("p").textContent=t.d;
 d.querySelector("button").onclick=function(){toggle(i)};lib.appendChild(d)});ui()}
drawLib();
/* games */
var GM=[
 {n:"Hollow Knight",t:"Metroidvania",r:[9,9,10],c:"Âm nhạc buồn mà đẹp, mỗi khu vực một cảm xúc riêng.",tr:1},
 {n:"Celeste",t:"Platformer",r:[10,8,10],c:"Khó nhưng công bằng. Soundtrack giúp mình bình tĩnh thử lại lần thứ 50.",tr:0},
 {n:"Stardew Valley",t:"Mô phỏng nông trại",r:[8,7,8],c:"Tựa game để thở. Cày cuốc xong là hết một buổi tối.",tr:3}
];
var gm=document.getElementById("games"),L=["Gameplay","Đồ họa","Âm thanh"];
GM.forEach(function(g){var a=document.createElement("article");a.className="card";
 var h='<span class="tag"></span><h3></h3><p style="color:var(--mu);font-size:15px"></p>';
 g.r.forEach(function(v,i){h+='<div class="rate"><span>'+L[i]+'</span><span class="b"><i style="width:'+v*10+'%"></i></span><b>'+v+'</b></div>'});
 h+='<div class="cross">Nghe kèm: <button></button></div>';a.innerHTML=h;
 a.querySelector(".tag").textContent=g.t;a.querySelector("h3").textContent=g.n;a.querySelector("p").textContent=g.c;
 var b=a.querySelector(".cross button");b.textContent=TR[g.tr].n;b.onclick=function(){start(g.tr)};gm.appendChild(a)});
var ST=["Đang chơi: Celeste – Chapter 4","Đang nghe: Rainy Pixel Café","Đang online trên Discord","Đang code: trang đồ án"],si=0;
function stat(){document.getElementById("stat").textContent=ST[si++%ST.length]}stat();setInterval(stat,4000);
/* quiz */
var QZ=document.getElementById("quiz"),qs=[],qi=0,sc=0,best=0;
try{best=+localStorage.getItem("ph-best")||0}catch(e){}
function shuf(a){return a.slice().sort(function(){return Math.random()-.5})}
function qStart(){qs=shuf(TR).slice(0,4);qi=0;sc=0;qShow()}
function qShow(){if(qi>=qs.length){try{if(sc>best){best=sc;localStorage.setItem("ph-best",best)}}catch(e){}
 QZ.innerHTML='<h3>Kết quả: '+sc+'/'+qs.length+'</h3><p style="color:var(--mu)">Điểm cao nhất của bạn: '+best+'/'+qs.length+'</p><button class="btn pri" id="again">Chơi lại</button>';
 document.getElementById("again").onclick=function(){click();qStart()};return}
 var t=qs[qi],opts=shuf(["RPG","Boss Fight","FPS","Chill"]);
 QZ.innerHTML='<p class="px">CÂU '+(qi+1)+'/'+qs.length+'</p><h3>Giai điệu này hợp với thể loại nào?</h3><button class="btn" id="hear">▶ Nghe 5 giây</button><div class="opts"></div><p id="fb" style="margin:0;min-height:1.7em"></p>';
 document.getElementById("hear").onclick=function(){clip(qs.indexOf(t)>=0?TR.indexOf(t):0)};
 var box=QZ.querySelector(".opts");
 opts.forEach(function(o){var b=document.createElement("button");b.textContent=o;b.onclick=function(){stop();click();var ok=o===t.g;if(ok)sc++;
  box.querySelectorAll("button").forEach(function(x){x.disabled=true;if(x.textContent===t.g)x.className="good"});if(!ok)b.className="bad";
  document.getElementById("fb").textContent=ok?"Chính xác! "+t.n+" thuộc nhóm "+t.g+".":"Chưa đúng. Đây là "+t.n+" – nhóm "+t.g+".";
  var n=document.createElement("button");n.className="btn pri";n.textContent=qi+1<qs.length?"Câu tiếp theo":"Xem kết quả";n.onclick=function(){click();qi++;qShow()};QZ.appendChild(n)};box.appendChild(b)})}
qStart();
/* chung */
var tt=document.getElementById("toast"),tm;
document.addEventListener("click",function(e){var a=e.target.closest("a,button");if(!a)return;if(a.tagName==="A"&&a.dataset.note){e.preventDefault();tt.textContent=a.dataset.note;tt.classList.add("on");clearTimeout(tm);tm=setTimeout(function(){tt.classList.remove("on")},2200)}
 if(!a.closest("#quiz"))click()});
