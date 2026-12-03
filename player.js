(()=>{
// Music player: lives outside #app, so playback survives navigation and re-renders.
const T=[
 {f:'/audio/sanya-from-da-hood-sped-up.mp3',t:'Sanya From Da Hood (Sped Up)',a:'Tawsogar',d:68},
 {f:'/audio/et.mp3',t:'E.T.',a:'Toy-Box',d:221},
 {f:'/audio/andy-warhol.mp3',t:'andy warhol',a:'Kai Angel',d:176},
 {f:'/audio/doradura.mp3',t:'Дорадура',a:'Дора',d:134}];
const K='music play pause prev next volume mute list shuffle repeat seek'.split(' ');
const R={
en:'Music|Play|Pause|Previous|Next|Volume|Mute|Playlist|Shuffle|Repeat|Seek',
ru:'Музыка|Воспроизвести|Пауза|Предыдущий|Следующий|Громкость|Без звука|Плейлист|Перемешать|Повтор|Перемотка',
uk:'Музика|Відтворити|Пауза|Попередній|Наступний|Гучність|Без звуку|Плейлист|Перемішати|Повтор|Перемотування',
pl:'Muzyka|Odtwórz|Pauza|Poprzedni|Następny|Głośność|Wycisz|Playlista|Losowo|Powtarzaj|Przewiń',
de:'Musik|Wiedergabe|Pause|Zurück|Weiter|Lautstärke|Stumm|Playlist|Zufall|Wiederholen|Spulen',
fr:'Musique|Lecture|Pause|Précédent|Suivant|Volume|Muet|Playlist|Aléatoire|Répéter|Position',
es:'Música|Reproducir|Pausa|Anterior|Siguiente|Volumen|Silenciar|Lista|Aleatorio|Repetir|Posición',
it:'Musica|Riproduci|Pausa|Precedente|Successivo|Volume|Muto|Playlist|Casuale|Ripeti|Posizione',
pt:'Música|Reproduzir|Pausar|Anterior|Próxima|Volume|Silenciar|Playlist|Aleatório|Repetir|Posição',
tr:'Müzik|Oynat|Duraklat|Önceki|Sonraki|Ses|Sessiz|Çalma listesi|Karıştır|Tekrarla|Konum',
cs:'Hudba|Přehrát|Pozastavit|Předchozí|Další|Hlasitost|Ztlumit|Playlist|Náhodně|Opakovat|Posun',
sk:'Hudba|Prehrať|Pozastaviť|Predchádzajúca|Ďalšia|Hlasitosť|Stlmiť|Playlist|Náhodne|Opakovať|Posun',
nl:'Muziek|Afspelen|Pauze|Vorige|Volgende|Volume|Dempen|Afspeellijst|Willekeurig|Herhalen|Zoeken',
sv:'Musik|Spela|Pausa|Föregående|Nästa|Volym|Ljud av|Spellista|Blanda|Upprepa|Position',
ro:'Muzică|Redă|Pauză|Anterior|Următor|Volum|Dezactivează sunetul|Listă|Aleatoriu|Repetă|Poziție',
bg:'Музика|Пускане|Пауза|Предишна|Следваща|Сила на звука|Без звук|Плейлист|Разбъркване|Повторение|Превъртане',
ja:'音楽|再生|一時停止|前へ|次へ|音量|ミュート|プレイリスト|シャッフル|リピート|シーク',
ko:'음악|재생|일시정지|이전|다음|볼륨|음소거|재생목록|셔플|반복|탐색',
zh:'音乐|播放|暂停|上一首|下一首|音量|静音|播放列表|随机|循环|进度',
ar:'الموسيقى|تشغيل|إيقاف مؤقت|السابق|التالي|مستوى الصوت|كتم|قائمة التشغيل|عشوائي|تكرار|تقديم'};
const D=Object.fromEntries(Object.entries(R).map(([k,v])=>[k,v.split('|')]));
const lab=k=>(D[document.documentElement.lang]||D.en)[K.indexOf(k)];

const W='fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"';
const I={
 play:'<svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>',
 pause:'<svg viewBox="0 0 24 24"><path d="M6 5h4v14H6zM14 5h4v14h-4z"/></svg>',
 prev:'<svg viewBox="0 0 24 24"><path d="M6 5h2v14H6zM20 5v14L9 12z"/></svg>',
 next:'<svg viewBox="0 0 24 24"><path d="M16 5h2v14h-2zM4 5v14l11-7z"/></svg>',
 sh:`<svg viewBox="0 0 24 24"><path ${W} stroke-linejoin="round" d="M3 7h3c4 0 5 10 9 10h6M3 17h3c1.5 0 2.6-.8 3.6-2M14.4 9c1-1.2 2-2 3.6-2h3M18 4l3 3-3 3M18 14l3 3-3 3"/></svg>`,
 rp:`<svg viewBox="0 0 24 24"><path ${W} stroke-linejoin="round" d="M4 11V9a3 3 0 0 1 3-3h13M17 3l3 3-3 3M20 13v2a3 3 0 0 1-3 3H4M7 21l-3-3 3-3"/></svg>`,
 up:`<svg viewBox="0 0 24 24"><path ${W} stroke-linejoin="round" d="M6 15l6-6 6 6"/></svg>`};
const spk='<path d="M4 9v6h4l5 4V5L8 9z"/>';
const V=[ // muted, low, high
 `<svg viewBox="0 0 24 24">${spk}<path ${W} d="M17 9.5l5 5M22 9.5l-5 5"/></svg>`,
 `<svg viewBox="0 0 24 24">${spk}<path ${W} d="M16.5 9.5a4 4 0 0 1 0 5"/></svg>`,
 `<svg viewBox="0 0 24 24">${spk}<path ${W} d="M16.5 9.5a4 4 0 0 1 0 5M19 7a8 8 0 0 1 0 10"/></svg>`];

const esc=s=>s.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const fmt=s=>{s=Math.max(0,s|0);return(s/60|0)+':'+String(s%60).padStart(2,'0')};

const el=document.createElement('aside');el.className='mp';el.setAttribute('role','region');
el.innerHTML=`<div class="mp-top"><div class="mp-info"><span class="mp-dw"><i class="mp-disc"></i></span><div class="mp-meta"><b class="mp-t"><span></span></b><span class="mp-a"></span></div></div>
<button class="ib mp-pp" data-k="play" type="button"></button><button class="ib mp-ex" data-k="list" type="button" aria-expanded="false">${I.up}</button></div>
<div class="rg s mp-bar"><i class="fl"></i><i class="th"></i><input class="sk" data-k="seek" type="range" min="0" max="1000" step="0.1" value="0"></div>
<div class="mp-more"><div inert>
<div class="mp-seek"><span class="cu">0:00</span><div class="rg s"><i class="fl"></i><i class="th"></i><input class="sk" data-k="seek" type="range" min="0" max="1000" step="0.1" value="0"></div><span class="du">0:00</span></div>
<div class="mp-ctl"><button class="ib" data-k="shuffle" type="button">${I.sh}</button><button class="ib" data-k="prev" type="button">${I.prev}</button><button class="ib" data-k="next" type="button">${I.next}</button><button class="ib" data-k="repeat" type="button">${I.rp}</button>
<div class="mp-vol"><button class="ib vb" data-k="mute" type="button"></button><div class="rg v"><i class="fl"></i><i class="th"></i><input class="vl" data-k="volume" type="range" min="0" max="100" step="1" value="70"></div></div></div>
<ul class="mp-list">${T.map((x,n)=>`<li><button class="tk" data-i="${n}" type="button"><span class="n"><em>${n+1}</em><u class="eq"><s></s><s></s><s></s></u></span><span class="m"><b>${esc(x.t)}</b><small>${esc(x.a)}</small></span><span class="d">${fmt(x.d)}</span></button></li>`).join('')}</ul>
</div></div>`;
document.body.append(el);

const $=s=>el.querySelector(s),all=s=>[...el.querySelectorAll(s)];
const a=new Audio(),sk=all('.sk'),vl=$('.vl'),vb=$('.vb'),pp=$('.mp-pp'),ex=$('.mp-ex'),tt=$('.mp-t'),cu=$('.cu'),du=$('.du'),more=$('.mp-more>div'),bar=$('.mp-bar'),tks=all('.tk');
a.preload='metadata';
// Sliders: fill and thumb are moved with transform only (no layout/paint), so they follow the display refresh rate; the native input stays on top for mouse/touch/keyboard.
const mk=r=>{const o={w:0,p:0,fl:r.children[0],th:r.children[1],set(p){p=Math.min(Math.max(p||0,0),1);o.p=p;o.fl.style.transform=`scaleX(${p})`;o.th.style.transform=`translate3d(${p*Math.max(o.w-12,0)}px,0,0)`}};
 o.w=r.clientWidth;if('ResizeObserver' in window)new ResizeObserver(()=>{o.w=r.clientWidth;o.set(o.p)}).observe(r);return o};
const sS=all('.rg.s').map(mk),vS=mk($('.rg.v'));
let i=0,pos=0,sh=0,rp=0,vol=.7,mu=0,drag=0,seekTo=0,raf=0,saved=0,order=[],t0=0,lc=-1,ls=0,shown=-1,vs=0;
try{const s=JSON.parse(localStorage.getItem('mp')||'{}');if(T[s.i])i=s.i;if(typeof s.v==='number')vol=Math.min(Math.max(s.v,0),1);mu=s.m?1:0;sh=s.s?1:0;rp=[0,1,2].includes(s.r)?s.r:0;t0=+s.t>0?+s.t:0}catch{}
const save=()=>{try{localStorage.setItem('mp',JSON.stringify({i,t:a.currentTime|0,v:vol,m:mu,s:sh,r:rp}))}catch{}};

function mkOrder(){order=T.map((_,n)=>n);if(sh){for(let k=order.length-1;k>0;k--){const j=Math.random()*(k+1)|0;[order[k],order[j]]=[order[j],order[k]]}const q=order.indexOf(i);[order[0],order[q]]=[order[q],order[0]]}pos=order.indexOf(i)}
const dur=()=>a.duration>0&&isFinite(a.duration)?a.duration:T[i].d;
function paint(p){p=Math.min(Math.max(p||0,0),1);sS.forEach(s=>s.set(p));const n=performance.now();if(!drag&&n-vs>250){vs=n;sk.forEach(s=>s.value=p*1000)}}
// currentTime only advances in coarse steps: extrapolate between steps with the high-resolution clock for perfectly smooth motion
function ctime(){const c=a.currentTime;if(a.paused||a.readyState<3||a.seeking){lc=-1;shown=c;return c}
 const n=performance.now();if(c!==lc){lc=c;ls=n}let e=Math.min(c+(n-ls)/1000*a.playbackRate,c+.25);if(e<shown&&shown-e<.2)e=shown;shown=e;return e}
function upd(){const d=dur(),c=drag?seekTo*d:ctime();if(!drag)paint(c/d);const s=fmt(c),e=fmt(d);
 if(s!==cu.textContent||e!==du.textContent){cu.textContent=s;du.textContent=e;sk.forEach(x=>x.setAttribute('aria-valuetext',s+' / '+e))}}
function tick(){upd();const n=Date.now();if(n-saved>2000){saved=n;save()}raf=a.paused?0:requestAnimationFrame(tick)}
function fit(){tt.classList.remove('mq');requestAnimationFrame(()=>{const d=tt.scrollWidth-tt.clientWidth;tt.classList.toggle('mq',d>2);tt.style.setProperty('--d',-d+'px');tt.style.setProperty('--t',Math.max(6,d/12)+'s')})}
function labels(){all('[data-k]').forEach(n=>{let k=n.dataset.k;if(k==='play')k=a.paused?'play':'pause';const s=lab(k);n.setAttribute('aria-label',s);n.title=s});el.setAttribute('aria-label',lab('music'))}
function info(){const x=T[i];tt.firstChild.textContent=x.t;tt.title=x.t+' — '+x.a;$('.mp-a').textContent=x.a;fit();tks.forEach((b,n)=>b.classList.toggle('on',n===i));
 if('mediaSession' in navigator)try{navigator.mediaSession.metadata=new MediaMetadata({title:x.t,artist:x.a,artwork:[{src:'/riffeds.jpg',sizes:'640x640',type:'image/jpeg'}]})}catch{}}
function sync(){const pl=!a.paused;el.classList.toggle('on',pl);pp.innerHTML=pl?I.pause:I.play;labels();
 $('[data-k=shuffle]').setAttribute('aria-pressed',!!sh);$('[data-k=repeat]').setAttribute('aria-pressed',rp>0);el.dataset.rp=rp;
 if('mediaSession' in navigator)navigator.mediaSession.playbackState=pl?'playing':'paused'}
function applyVol(){const z=mu||vol===0;a.volume=vol*vol;a.muted=!!mu;const v=z?0:vol*100;vl.value=v;vS.set(v/100);vb.innerHTML=V[z?0:vol<.5?1:2];vb.setAttribute('aria-pressed',!!z)}
function load(k,go,t){i=k;pos=order.indexOf(k);a.src=T[k].f;drag=0;lc=-1;shown=-1;if(t)a.addEventListener('loadedmetadata',()=>{if(t<a.duration-2)a.currentTime=t},{once:true});info();upd();sync();if(go)a.play().catch(sync)}
function step(d,auto){let n=pos+d;
 if(n>=order.length){if(auto&&!rp){load(order[0],0);return}n=0}
 if(n<0)n=order.length-1;load(order[n],1)}
function toggle(){a.paused?a.play().catch(sync):a.pause()}
function open(v){v=v===undefined?!el.classList.contains('open'):!!v;el.classList.toggle('open',v);ex.setAttribute('aria-expanded',v);more.inert=!v;bar.inert=v;
 if(v){const c=$('.tk.on');c&&setTimeout(()=>c.scrollIntoView({block:'nearest'}),460)}}
function commit(){if(!drag)return;drag=0;a.currentTime=seekTo*dur();upd()}

a.addEventListener('play',()=>{sync();cancelAnimationFrame(raf);raf=requestAnimationFrame(tick)});
a.addEventListener('pause',()=>{sync();save()});
a.addEventListener('ended',()=>{if(rp===2){a.currentTime=0;a.play().catch(sync)}else step(1,1)});
a.addEventListener('loadedmetadata',upd);a.addEventListener('durationchange',upd);a.addEventListener('seeked',upd);a.addEventListener('timeupdate',()=>{if(a.paused)upd()});
a.addEventListener('error',()=>{sync()});

el.addEventListener('click',e=>{const b=e.target.closest('button,.mp-info');if(!b)return;const k=b.dataset.k;
 if(b.dataset.i!==undefined){const n=+b.dataset.i;n===i?toggle():load(n,1)}
 else if(k==='play')toggle();else if(k==='next')step(1);
 else if(k==='prev'){a.currentTime>3?a.currentTime=0:step(-1)}
 else if(k==='shuffle'){sh=sh?0:1;mkOrder();sync();save()}
 else if(k==='repeat'){rp=(rp+1)%3;sync();save()}
 else if(k==='mute'){if(vol===0){vol=.5;mu=0}else mu=mu?0:1;applyVol();save()}
 else if(k==='list'||b.classList.contains('mp-info'))open()});
el.addEventListener('input',e=>{const t=e.target;
 if(t.classList.contains('sk')){drag=1;seekTo=t.value/1000;paint(seekTo);upd()}
 else if(t===vl){vol=vl.value/100;mu=0;applyVol();save()}});
el.addEventListener('change',e=>{if(e.target.classList.contains('sk'))commit()});
addEventListener('pointerup',()=>drag&&commit());addEventListener('pointercancel',()=>drag&&commit());
el.addEventListener('keydown',e=>{const t=e.target;
 if(t.classList.contains('sk')){const d={ArrowLeft:-5,ArrowDown:-5,ArrowRight:5,ArrowUp:5}[e.key];if(d!==undefined){e.preventDefault();a.currentTime=Math.min(Math.max(a.currentTime+d,0),dur());upd()}}
 else if(t.classList.contains('tk')&&(e.key==='ArrowDown'||e.key==='ArrowUp')){e.preventDefault();const n=tks[tks.indexOf(t)+(e.key==='ArrowDown'?1:-1)];n&&n.focus()}
 if(e.key==='Escape'&&el.classList.contains('open')){e.stopPropagation();open(0);ex.focus()}});

if('mediaSession' in navigator){const m=navigator.mediaSession,h=(n,f)=>{try{m.setActionHandler(n,f)}catch{}};
 h('play',()=>a.play().catch(sync));h('pause',()=>a.pause());h('previoustrack',()=>step(-1));h('nexttrack',()=>step(1));h('seekto',d=>{a.currentTime=d.seekTime;upd()})}
addEventListener('pagehide',save);
new MutationObserver(labels).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
if('ResizeObserver' in window)new ResizeObserver(fit).observe($('.mp-meta'));

mkOrder();applyVol();open(0);load(i,0,t0);
})();
