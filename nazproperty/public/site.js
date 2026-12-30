// Halaman awam. Isi halaman sudah siap dari pelayan. Skrip ini untuk carian, kiraan, borang dan lagu.
import { rm, esc, gambar, kad, senarai, tapis, ansuran, pinjaman as loan } from './shared.js';

const $ = (i) => document.getElementById(i), num = (i) => Math.max(0, +$(i).value || 0), semua = (q, f) => document.querySelectorAll(q).forEach(f);
const P = $('data') ? JSON.parse($('data').textContent).P || [] : [], tenang = matchMedia('(prefers-reduced-motion:reduce)').matches;
const wa = (m) => `https://wa.me/${document.body.dataset.tel}?text=${encodeURIComponent(m)}`;
const links = () => semua('[data-wa]:not([href])', (e) => { e.href = wa(e.dataset.wa); e.target = '_blank'; e.rel = 'noopener'; });
const msg = (f, h) => h + '\n' + [...f.querySelectorAll('[data-n]')].filter((e) => e.value).map((e) => e.dataset.n + ': ' + e.value).join('\n');
const simpanan = (k, v) => { try { return v === undefined ? localStorage.getItem(k) : localStorage.setItem(k, v); } catch { return null; } };

// ---------- Dari mana pelawat datang ----------
const dari = (() => {
  const q = new URLSearchParams(location.search), u = q.get('utm_source'), r = document.referrer, nama = { tiktok: 'TikTok', facebook: 'Facebook', fb: 'Facebook', instagram: 'Instagram', ig: 'Instagram', google: 'Google', whatsapp: 'WhatsApp', youtube: 'YouTube', threads: 'Threads' };
  const kenal = (t) => { const k = Object.keys(nama).find((n) => t.toLowerCase().includes(n)); return k && nama[k]; };
  let s = null; try { s = JSON.parse(sessionStorage.getItem('dari')); } catch { /* tiada */ }
  if (u || !s) {
    let h = ''; try { h = r ? new URL(r).hostname : ''; } catch { /* tiada */ }
    s = { s: u ? kenal(u) || u.slice(0, 40) : q.get('fbclid') ? 'Facebook' : q.get('ttclid') ? 'TikTok' : q.get('gclid') ? 'Google' : h && h !== location.hostname ? kenal(h) || h.slice(0, 40) : 'Terus', k: (q.get('utm_campaign') || '').slice(0, 80) };
    try { sessionStorage.setItem('dari', JSON.stringify(s)); } catch { /* tiada */ }
  }
  return s;
})();
const pemilik = simpanan('naz_admin') === '1'; // lawatan ejen sendiri tidak dikira
const kira = (t) => { if (!pemilik) navigator.sendBeacon?.('/api/klik', t); };
const wid = document.body.dataset.waId || '';
if (wid && $('p-det')) kira('v:' + wid);
const hantarLead = (d) => fetch('/api/lead', { method: 'POST', headers: { 'Content-Type': 'application/json' }, keepalive: true, body: JSON.stringify({ ...d, dari: dari.s, kempen: dari.k }) });

// Borang semakan: kalau pelawat isi nombor telefon, simpan sebagai lead bila WhatsApp ditekan.
const SEMAK = { bf: ['Semak kelayakan', 'b7', () => ['Cari rumah', $('b2').value, $('b3').value, $('b4').value && 'bajet ' + rm(num('b4')), 'anggaran pinjaman ' + $('s1').textContent]],
  wf: ['Semak swasta', 'w12', () => ['Kerja swasta', $('w11').value && 'rumah ' + rm(num('w11')), 'anggaran pinjaman ' + $('z1').textContent]],
  lf: ['Semak LPPSA', 'q11', () => ['Penjawat awam', $('q10').value && 'rumah ' + rm(num('q10')), 'anggaran had ' + $('u1').textContent]],
  of: ['Pemilik rumah', 'r8', () => ['Jual ' + $('r2').value.toLowerCase(), $('r4').value, $('r3').value, $('r5').value && 'harap ' + rm(num('r5'))]] };
let sudah = '';
document.addEventListener('click', (e) => {
  const a = e.target.closest('a[href^="https://wa.me/"]'); if (!a) return;
  kira('w:' + wid);
  const f = a.closest('form'), s = f && SEMAK[f.id], h = f?.querySelector('[data-tel]')?.value.trim();
  if (!s || !h || pemilik) return;
  const d = { s: s[0], n: $(s[1]).value.trim() || 'Tanpa nama', h, p: s[2]().filter(Boolean).join(', ') }, k = JSON.stringify(d);
  if (k !== sudah) { sudah = k; hantarLead(d).catch(() => { sudah = ''; }); }
});
$('af')?.addEventListener('submit', async (e) => {
  e.preventDefault();
  const f = e.target, b = f.querySelector('button'), am = $('am'); b.disabled = true; am.textContent = 'Menghantar...';
  try {
    const r = await hantarLead(Object.fromEntries(new FormData(f))), j = await r.json();
    if (!r.ok) throw Error(j.ralat);
    f.reset(); am.textContent = 'Terima kasih. Saya akan hubungi anda melalui WhatsApp.';
  } catch (x) { am.textContent = x instanceof TypeError || x instanceof SyntaxError ? 'Tak dapat dihantar. Semak internet, atau tekan WhatsApp terus.' : x.message; }
  b.disabled = false;
});

// ---------- Menu, lagu, bar bawah ----------
const menu = (x) => { $('mn').hidden = !x; for (const b of ['mb', 'mt']) $(b).setAttribute('aria-expanded', x); document.body.classList.toggle('mo', x); if (x) $('mx').focus(); };
for (const b of ['mb', 'mt']) $(b).addEventListener('click', () => menu(true));
$('mx').addEventListener('click', () => menu(false)); addEventListener('keydown', (e) => { if (e.key === 'Escape' && !$('mn').hidden) menu(false); });
{
  const au = $('au'), tulis = (t) => { $('mu').lastChild.textContent = t; }, tanda = () => { const on = !au.paused; $('mu').setAttribute('aria-pressed', on); tulis(on ? 'Tutup lagu' : 'Pasang lagu'); };
  const main = () => au.play(), masa = () => { try { sessionStorage.setItem('lagu', au.paused ? '' : String(au.currentTime)); } catch { /* tiada */ } }; au.volume = 0.6;
  $('mu').addEventListener('click', () => { if (au.paused) main().catch(() => tulis('Lagu tak dapat dimainkan')); else { au.pause(); masa(); } });
  au.addEventListener('play', tanda); au.addEventListener('pause', tanda);
  // Lagu bersambung bila pelawat buka halaman lain, jika pelayar benarkan.
  let t = ''; try { t = sessionStorage.getItem('lagu') || ''; } catch { /* tiada */ }
  if (t) { au.addEventListener('loadedmetadata', () => { au.currentTime = Math.min(+t || 0, au.duration - 1); }, { once: true }); main().catch(() => {}); }
  document.addEventListener('play', (e) => { if (e.target !== au && !au.paused) { au.pause(); masa(); } }, true); // video listing: tutup lagu dulu
  addEventListener('pagehide', masa); document.addEventListener('visibilitychange', () => { if (document.hidden) { masa(); au.pause(); } });
}
{ let y0 = 0; addEventListener('scroll', () => { const y = scrollY, d = y - y0; if (Math.abs(d) < 8) return; document.body.classList.toggle('sb', d > 0 && y > 160 && innerHeight + y < document.documentElement.scrollHeight - 80); y0 = y; }, { passive: true }); }
const butang = (id, fn) => $(id)?.addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; $(id).querySelectorAll('button').forEach((o) => o.setAttribute('aria-pressed', o === b)); fn(b === $(id).firstElementChild ? '' : b.textContent); });
for (const [a, b] of [['ac', 'al'], ['tt2', 'tg']]) butang(a, (g) => semua(`#${b}>*`, (e) => { e.hidden = g && e.dataset.g !== g; }));
if ('IntersectionObserver' in window && !tenang) { document.documentElement.classList.add('mv'); const io = new IntersectionObserver((l) => l.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('nmp'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -12% 0px' }); semua('#p-utama>section', (e) => io.observe(e)); }
semua('.way a', (a) => a.insertAdjacentHTML('beforeend', '<svg viewBox="0 0 44 44" fill="none" stroke="#0b1b33" stroke-width="3" aria-hidden="true"><path d="M4 22h35M26 9l13 13-13 13"/></svg>'));

// ---------- Senarai listing ----------
if ($('ls')) {
  const S = ['lt', 'la', 'lb', 'lz'], cv = document.body.appendChild(document.createElement('span')); cv.setAttribute('aria-hidden', 'true');
  const fit = () => S.forEach((i) => { const e = $(i), c = getComputedStyle(e); cv.style.cssText = `position:absolute;visibility:hidden;white-space:nowrap;left:0;top:0;font-family:${c.fontFamily};font-size:${c.fontSize};font-weight:${c.fontWeight};font-stretch:${c.fontStretch};letter-spacing:${c.letterSpacing}`; cv.textContent = e.options[e.selectedIndex].text; e.style.width = Math.ceil(cv.offsetWidth + 36) + 'px'; });
  const list = () => { const f = { a: $('la').value, t: $('lt').value, b: +$('lb').value, q: $('lq').value.trim(), z: +$('lz').value }; $('ls').innerHTML = senarai(P, f); $('ln').textContent = tapis(P, f).length + ' hartanah'; links(); fit(); };
  for (const i of S) $(i).addEventListener('change', list); $('lq').addEventListener('input', list); fit(); document.fonts.ready.then(fit); addEventListener('pageshow', (e) => { if (e.persisted || $('lz').value) list(); });
}
// ---------- Muka depan ----------
if ($('pj')) {
  const akhir = $('pj').lastElementChild.outerHTML;
  butang('pt', (t) => { $('pj').innerHTML = P.filter((p) => !t || p.t.includes(t)).slice(0, 10).map((p) => kad(p)).join('') + akhir; $('pj').scrollLeft = 0; });
  for (const [b, d] of [['pa', -1], ['pn', 1]]) $(b).addEventListener('click', () => $('pj').scrollBy({ left: d * ($('pj').firstElementChild.offsetWidth + 20), behavior: tenang ? 'auto' : 'smooth' }));
}
// ---------- Carian ikut bajet ----------
if ($('mf')) {
let land=false,mm=0;
const mode=x=>{mm=x;$('mh').setAttribute('aria-pressed',!x);$('ms').setAttribute('aria-pressed',!!x);$('mq').placeholder=x?'Contoh: 1300':'Contoh: 300000';$('mq').setAttribute('aria-label',x?'Ansuran sebulan (RM)':'Harga maksimum (RM)')};
const kind=x=>{land=!!x;$('m1').setAttribute('aria-pressed',!land);$('m2').setAttribute('aria-pressed',land);semua('#mf .hs',e=>{e.hidden=land});semua('#mf .ln',e=>{e.hidden=!land});$('ms').hidden=land;if(land)mode(0);$('mu2').textContent=land?'Jenis tanah, keluasan dan status lot':'Jenis, bilik dan status lot';$('mg').textContent=land?'Cari tanah':'Cari rumah';$('mz').hidden=true};
$('m1').addEventListener('click',()=>kind(false));$('m2').addEventListener('click',()=>kind(true));$('mh').addEventListener('click',()=>mode(0));$('ms').addEventListener('click',()=>mode(1));if($('mf').dataset.tanah)kind(true);
$('mf').addEventListener('reset',()=>{mode(0);$('mz').hidden=true});
$('mf').addEventListener('submit',e=>{e.preventDefault();const a=$('ma').value,q=num('mq'),j=land?$('mv').value:$('mj').value,k=land?0:num('mk'),ek=land?num('me'):0,o=$('mo').value,wd=land?'tanah':'rumah',mx=q&&(mm?q/ansuran(1):q);
const x=P.filter(p=>p.t.includes('Tanah')===land&&(!ek||+(p.r?.fe||0)>=ek)&&(!a||p.a===a)&&(!mx||!p.p||p.p<=mx)&&(!j||(land?p.r?.fx===j:p.t.includes(j)))&&(!k||+(p.r?.ft||0)>=k)&&(!o||p.r?.fo===o)).sort((x,y)=>(y.p?1:0)-(x.p?1:0));
const w=p=>[a&&`Di kawasan yang anda pilih, ${a}`,p.p&&mx&&(mx-p.p>=1000?`${rm(Math.floor((mx-p.p)/1000)*1000)} di bawah bajet anda`:'Dalam bajet anda'),p.p?(land?+p.r?.fe&&`Sekitar RM${(p.p/(p.r.fe*43560)).toFixed(2)} sekaki persegi`:`Ansuran sekitar ${rm(ansuran(p.p))} sebulan`):'Harga belum dipaparkan, saya boleh semak untuk anda',p.mv>p.p&&p.p&&`${rm(p.mv-p.p)} di bawah nilai pasaran`,j&&`Jenis ${j.toLowerCase()}`,ek&&`Keluasan ${p.r.fe} ekar`,k&&`${p.r.ft} bilik tidur`,o&&`Lot ${o}`].filter(Boolean);
$('mc').textContent=x.length?`${x.length} ${wd} sesuai untuk anda`:`Belum ada ${wd} yang sesuai`;
$('mr').innerHTML=x.map(p=>`<a class="mm" href="/projek/${p.id}">${p.im[0]?`<img src="${esc(gambar(p.im[0],p,0,'s'))}" alt="">`:'<span class="kos">Gambar akan datang</span>'}<div><h3>${esc(p.n)}</h3><p>${esc(p.l)}. ${esc(p.d)}</p><b>${p.p?rm(p.p):'Tanya harga'}</b></div><ul>${w(p).map(v=>`<li>${v}</li>`).join('')}</ul></a>`).join('')||`<div class="none"><h3>Biar saya carikan</h3><p>Tak semua ${wd} saya masukkan di website. WhatsApp saya, dan saya hubungi anda bila ada yang sesuai.</p><a class="b" data-wa="Salam/Hai, tolong carikan ${wd}. ${[a,j,ek&&ek+' ekar ke atas',q&&(mm?'ansuran sebulan ':'bajet ')+rm(q),k&&k+' bilik ke atas',o].filter(Boolean).join(', ')}">Minta saya carikan</a></div>`;
$('mz').hidden=false;links();$('mc').focus({preventScroll:true});$('mz').scrollIntoView()});}
// ---------- Kiraan pinjaman ----------
if ($('k1')) {
const quick=()=>{const g=num('k1'),k=num('k2'),[l,b]=loan(g,k,35);$('o1').textContent=rm(g);$('o2').textContent=rm(k);$('o3').textContent=rm(l);$('o4').textContent=l?`Ansuran sekitar ${rm(b)} sebulan selama 35 tahun. Dikira pada 4% setahun, dengan semua hutang tidak melebihi 60% gaji.`:'Hutang bulanan terlalu tinggi untuk gaji ini. Kita boleh bincang cara kurangkan dulu.'};
$('k1').addEventListener('input',quick);$('k2').addEventListener('input',quick);quick();
}
if ($('k3')) {
const kswa=()=>{const g=num('k3'),k=num('k4'),[l,b]=loan(g,k,35);for(const i of['k3','k4']){const e=$(i);e.style.setProperty('--p',(e.value-e.min)/(e.max-e.min)*100+'%')}$('o5').textContent=rm(g);$('o6').textContent=rm(k);$('o7').textContent=l?rm(l):'Belum cukup';$('o8').textContent=l?`Rumah sehingga ${rm(Math.floor(l/900)*1000)}, ansuran sekitar ${rm(b)} sebulan.`:'Hutang bulanan terlalu tinggi untuk gaji ini.'};for(const i of['k3','k4'])$(i).addEventListener('input',kswa);kswa();
semua('a[href="/semak-kelayakan-swasta"]',a=>a.addEventListener('click',()=>{try{sessionStorage.setItem('gaji',$('k3').value+','+$('k4').value)}catch{}}));
semua('a[data-g="dok"]',a=>{a.href+='#dok'});
}
for(const f of['bf','of','wf','lf'])$(f)?.addEventListener('submit',e=>e.preventDefault());
if ($('bf')) {
const buy=()=>{const y=Math.max(5,Math.min(35,70-(num('b8')||30))),k=num('h1')+num('h2')+num('h3')+num('h4')+num('h5')*.05,[l,b]=loan(num('g1')+num('g2'),k,y);
$('s1').textContent=rm(l);$('s2').textContent=l?`Sesuai untuk rumah sehingga ${rm(Math.floor(l/900)*1000)} dengan deposit 10%. Ansuran sekitar ${rm(b)} sebulan, ${y} tahun.`:'Hutang bulanan terlalu tinggi untuk gaji ini. Kita boleh bincang cara kurangkan dulu.';
$('s4').textContent=($('b11').value!=='Tidak'?'Tunggakan boleh menjejaskan kelulusan, jadi selesaikan dulu. ':'')+'Dikira pada 4% setahun, had hutang 60% gaji, 5% baki kad kredit. Kelulusan ikut bank.';
$('s6').hidden=$('b9').value!=='Kerajaan';$('s7').hidden=$('b9').value!=='Swasta';$('s5').hidden=$('b9').value!=='Bekerja sendiri'||$('b10').value!=='Ya';$('s3').href=wa(msg($('bf'),'Salam/Hai, saya cari rumah.')+'\nAnggaran pinjaman: '+rm(l))};
$('bf').addEventListener('input',buy);buy();
}
if ($('of')) { const jual=()=>{$('r9').href=wa(msg($('of'),'Salam/Hai, saya ada rumah nak dijual.'))};$('of').addEventListener('input',jual);jual(); }
if ($('lf')) {
const HL=[[2500,28e4],[3e3,35e4],[3500,43e4],[4e3,48e4],[4500,55e4],[5e3,61e4],[5500,67e4],[6e3,73e4],[6500,78e4],[7e3,8e5],[7500,83e4],[8e3,85e4],[8500,88e4],[9e3,9e5],[9500,93e4],[1e4,95e4]],by=(l,y)=>{const i=(l<=75e4?.04:(75e4*.04+(l-75e4)*.045)/l)/12;return l*i/(1-(1+i)**(-y*12))};
const lpp=()=>{const g=num('q6')+num('q7'),n=Math.max(0,g-num('q8')),d=num('q9'),u=num('q3')||30,y=Math.min(35,($('q4').value==='KWSP'?60:90)-u),h=num('q10'),say=(a,b,c,k)=>{$('u1').textContent=a;$('u1').classList.toggle('kc',!!k);$('u2').innerHTML=b;$('u3').textContent=c||''};let l=0;
if($('q1').selectedIndex||$('q2').selectedIndex)say('Belum layak lagi','LPPSA untuk jawatan tetap yang sudah disahkan, dengan perkhidmatan sekurang-kurangnya setahun. Sementara itu, <a class="u" href="/semak-kelayakan">semak pinjaman bank</a>.','',1);
else if($('q5').selectedIndex)say('Perlu kira berasingan','Pembiayaan kedua dibenarkan sejak 4 Oktober 2026 tanpa habiskan yang pertama, tetapi hadnya lebih rendah. Hantar maklumat ini, saya bantu semak.','',1);
else{const m=Math.min(g*.6,n*.8-d,n-d-g*.2),t=n>1e4?1e6:(HL.filter(x=>x[0]<=n).pop()||HL[0])[1];let a=0,b=1e6;if(m>0&&y>0)for(let i=0;i<40;i++){const c=(a+b)/2;by(c,y)<=m?a=c:b=c}l=Math.floor(Math.min(a+1,t)/1000)*1000;
if(l<1000)say('Belum cukup','Hutang bulanan terlalu tinggi, atau baki tempoh terlalu pendek. Kita boleh bincang cara kurangkan dulu.','',1);
else say(rm(l),`Ansuran sekitar ${rm(by(l,y))} sebulan selama ${y} tahun. ${a<t?'Had anda ditentukan oleh baki gaji selepas hutang. Kurang hutang, naik had.':'Had anda ditentukan oleh jadual pendapatan bersih LPPSA.'}`,h?(h<=l?`Harga ${rm(h)} masih dalam had anda.`:`Harga ${rm(h)} melebihi had. Anda perlu tambah ${rm(h-l)} sendiri.`):'')}
$('u4').href=wa(msg($('lf'),'Salam/Hai, saya penjawat awam dan nak semak LPPSA.')+(l>=1000?'\nAnggaran had: '+rm(l):''))};$('lf').addEventListener('input',lpp);lpp();}
if ($('wf')) {
try{const g=sessionStorage.getItem('gaji');if(g){[$('w5').value,$('w8').value]=g.split(',');sessionStorage.removeItem('gaji')}}catch{}
const swa=()=>{const G=num('w5')+num('w6')*.5+num('w7'),k=num('w8')+num('w9')*.05,u=num('w3')||30,y=Math.min(35,70-u),dua=$('w4').selectedIndex===2,mg=dua?.7:.9,h=num('w11'),ok=G>0&&y>=5,l=ok?loan(G,k,y)[0]:0,l7=ok?loan(G*.7/.6,k,y)[0]:0,ri=.04/12,an=x=>x*ri/(1-Math.pow(1+ri,-y*12)),sk=G?k/G*100:0,ba=ok&&(h?h*mg:l)?an(h?h*mg:l)/G*100:0,pc=Math.round(sk+ba);
const ada=l>=1e4;$('z1').textContent=ada?rm(l):'Belum cukup';$('z1').classList.toggle('kc',!ada);
$('z2').textContent=ada?`Sesuai untuk rumah sehingga ${rm(Math.floor(l/mg/1000)*1000)} dengan deposit ${dua?30:10}%. Ansuran sekitar ${rm(an(l))} sebulan, ${y} tahun. Bank yang lebih longgar mungkin beri sehingga ${rm(l7)}.`:y<5?'Baki tempoh terlalu pendek untuk pinjaman biasa. Kita boleh bincang nama kedua atau deposit lebih.':'Hutang bulanan terlalu tinggi untuk gaji ini. Kita boleh bincang cara kurangkan dulu.';
$('z3').style.width=Math.min(100,sk)+'%';$('z4').style.width=Math.max(0,Math.min(100-sk,ba))+'%';
$('z5').textContent=!ok?'':h?`Rumah ${rm(h)}: deposit ${rm(h*(1-mg))}, ansuran ${rm(an(h*mg))}. Jumlah hutang jadi ${pc}% pendapatan. ${pc<=60?'Dalam anggaran.':pc<=70?'Ketat, pilih bank dengan teliti.':'Terlalu tinggi, cari harga lebih rendah atau tambah deposit.'}`:`Hutang sekarang ${Math.round(sk)}% pendapatan. Garis pada bar ialah 60%.`;
const n=[];if($('w10').selectedIndex)n.push('Selesaikan tunggakan dulu, dan semak rekod CCRIS sebelum mohon.');if($('w1').selectedIndex===1)n.push('Masih percubaan: ada bank tunggu surat pengesahan jawatan.');if($('w1').selectedIndex===2)n.push('Kontrak: sediakan surat kontrak dan rekod pembaharuan.');if($('w2').selectedIndex)n.push('Baru di majikan sekarang: simpan slip gaji majikan lama.');$('z6').textContent=n.join(' ');$('z6').hidden=!n.length;
$('z7').href=wa(msg($('wf'),'Salam/Hai, saya kerja swasta dan nak semak kelayakan.')+(ada?'\nAnggaran pinjaman: '+rm(l):''))};$('wf').addEventListener('input',swa);swa();
}
links();
