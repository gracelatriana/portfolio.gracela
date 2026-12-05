/* =====================================================================
   KODE WEBSITE (logika & tampilan dinamis).
   Isi website (teks, proyek, pengalaman, dll) TIDAK di sini,
   tapi di folder konten/ dan bisa diedit lewat Pages CMS.
   ===================================================================== */
/* ---------- Membaca isi dari konten/*.json ---------- */
const K=window.KONTEN;
/* Mode preview: file yang di-upload diambil dari GitHub */
const A=u=>u&&window.ASSET&&!/^(https?:|#|mailto:|data:)/.test(u)?window.ASSET+u:u;
const IMGV="20261205";  /* ganti angka ini kalau gambar dengan nama file sama tidak berubah di browser */
/* Teks dua bahasa: kalau versi EN kosong, otomatis pakai versi ID. */
const BI=o=>{if(o==null)return "";if(typeof o!=="object")return o;const id=o.id??"",en=(o.en==null||o.en==="")?id:o.en;return id===en?id:{id,en}};
const BL=o=>{if(!o)return [];if(Array.isArray(o))return o;const id=o.id||[],en=o.en&&o.en.length?o.en:id;return {id,en}};
const ROLES=K.teks.peran_hero||[];
const T={};(K.teks.teks||[]).forEach(x=>{T[x.kunci]=BI(x)});
/* Ikon dari api.iconify.design (logo berwarna untuk tools, ikon garis untuk metode). */
const IC=s=>"https://api.iconify.design/"+s+".svg",MI=s=>IC("lucide/"+s)+"?color=%234A1F24";
const ICON={};(K.keahlian.ikon||[]).forEach(x=>{if(x.nama&&x.url)ICON[x.nama]=x.url});
const SKILLS=(K.keahlian.grup||[]).map(g=>[BI(g.nama),(g.tools||[]).map(t=>[BI(t.nama),t.level||"adv"])]);

/* ID proyek dipakai sebagai link; kalau kosong/ada spasi, dibuat otomatis dari judul */
const SLUG=s=>String(s||"").toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"");
const _ids={};
const P=(K.proyek.proyek||[]).map((p,i)=>{let id=SLUG(p.id)||SLUG(typeof p.judul==="object"?p.judul&&p.judul.id:p.judul)||("proyek-"+(i+1));while(_ids[id])id+="-2";_ids[id]=1;return {id,conf:p.rahasia?1:0,ic:p.ikon||"folder",cat:p.kategori,ch:p.grafik||"",n:p.nama_singkat||"",
 tools:p.tools||[],role:p.role||"",cover:A(p.cover||""),galeri:(p.galeri||[]).filter(g=>g.gambar||g.link).map(g=>({...g,gambar:A(g.gambar),link:A(g.link)})),
 t:BI(p.judul),s:BI(p.ringkasan),nl:BI(p.sorotan),dur:BI(p.durasi),ex:BL(p.kontribusi),ctx:BI(p.konteks),data:BI(p.data),
 steps:BL(p.proses),res:(p.hasil||[]).map(h=>[BI(h.angka),BI(h.label)]),rec:BI(p.rekomendasi),docs:(p.dokumen||[]).filter(d=>d.link).map(d=>[A(d.link),BI(d.label)])}});
/* Tab kategori: urutan dari Tools & Ikon, plus kategori baru dari proyek otomatis ditambahkan */
const CATS=[...new Set([...(K.keahlian.kategori_proyek||[]),...P.map(p=>p.cat)].filter(Boolean))].filter(c=>P.some(p=>p.cat===c));
const XP=(K.pengalaman.pengalaman||[]).map(x=>[BI(x.waktu),BI(x.posisi),BI(x.tempat),BL(x.poin)]);
const CERTS=(K.sertifikat.sertifikat||[]).map(c=>[c.nama,c.penerbit,c.tahun,A(c.file)]);

/* Foto profil dari konten/tampilan.json */
(()=>{const f=K.tampilan&&K.tampilan.foto,im=document.querySelector(".bphoto img");if(f&&im)im.src=A(f)})();
/* Warna dari konten/tampilan.json */
(()=>{const m={warna_latar:"--bg",warna_latar_2:"--bg2",warna_kartu:"--card",warna_teks:"--text",warna_teks_pudar:"--muted",warna_aksen:"--acc",warna_aksen_2:"--acc2",warna_garis:"--line"};
 const th=K.tampilan||{};for(const k in m)if(th[k])document.documentElement.style.setProperty(m[k],th[k]);
 if(th.warna_aksen)document.documentElement.style.setProperty("--navy",th.warna_aksen);
 /* Font: nama font dari Google Fonts (fonts.google.com) */
 const fam=[];if(th.font_judul){document.documentElement.style.setProperty("--fj",JSON.stringify(th.font_judul));if(th.font_judul!=="Instrument Serif")fam.push(th.font_judul)}
 if(th.font_teks){document.documentElement.style.setProperty("--ft",JSON.stringify(th.font_teks));if(th.font_teks!=="Inter")fam.push(th.font_teks)}
 if(fam.length){const l=document.createElement("link");l.rel="stylesheet";l.href="https://fonts.googleapis.com/css2?"+fam.map(f=>"family="+encodeURIComponent(f).replace(/%20/g,"+")+":wght@400;500;600").join("&")+"&display=swap";document.head.appendChild(l)}})();

/* Bagian Keahlian Profesional dari konten/keahlian-profesional.json */
(()=>{const box=document.getElementById("exrows");if(!box)return;
 const E=s=>String(s??"").replace(/&/g,"&amp;").replace(/"/g,"&quot;").replace(/</g,"&lt;").replace(/>/g,"&gt;");
 const X=(tag,o)=>{const b=BI(o),i=typeof b==="object"?b.id:b,e=typeof b==="object"?b.en:b;return `<${tag} class="exd" data-i="${E(i)}" data-e="${E(e)}">${E(i)}</${tag}>`};
 box.outerHTML=(K.keahlianProf.bidang||[]).map((r,k)=>`<div class="exrow rv">
        <div class="exl"><span class="exno">${String(k+1).padStart(2,"0")}</span>${X("h3",r.nama)}${X("p",r.deskripsi)}</div>
        <div class="exg">${(r.poin||[]).map(x=>`<div class="exi">${X("h4",x.judul)}${X("p",x.deskripsi)}</div>`).join("")}</div>
      </div>`).join("\n")})();


const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
let LANG="id",cvLang="id";
const L=x=>x&&typeof x==="object"&&!Array.isArray(x)?(x[LANG]??x.id):x;
const tr=k=>L(T[k]);
const ext='<svg class="ico" viewBox="0 0 24 24"><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></svg>';

/* bahasa: otomatis dari browser, bisa diganti manual, pilihan diingat */
function detectLang(){
 try{const s=localStorage.getItem("lang");if(s==="id"||s==="en")return s}catch(e){}
 const langs=navigator.languages||[navigator.language||"id"];
 return langs.some(l=>/^(id|ms)/i.test(l))?"id":"en";
}

/* typing */
(function(){const el=$("#typed");if(!el)return;if(matchMedia("(prefers-reduced-motion: reduce)").matches){el.textContent=ROLES[0];return}
let r=0,i=0,d=false;(function t(){const w=ROLES[r];el.textContent=w.slice(0,i);
if(!d&&i<w.length){i++;return setTimeout(t,90)}
if(!d){d=true;return setTimeout(t,2000)}
if(i>0){i--;return setTimeout(t,45)}
d=false;r=(r+1)%ROLES.length;setTimeout(t,400)})()})();

$("#toggle").onclick=()=>$("#menu").classList.toggle("open");
$$("[data-home]").forEach(a=>a.addEventListener("click",()=>$("#menu").classList.remove("open")));

function thumb(type){
 const N="#0B2545",Lc="#C9D2DE",B="#7C93B3",W=320,H=200;
 let s=`<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice"><rect width="${W}" height="${H}" fill="#F3F5F8"/><rect x="16" y="14" width="${W-32}" height="${H-28}" rx="3" fill="#fff" stroke="#E5E8EC"/><rect x="28" y="26" width="70" height="7" rx="2" fill="${N}" opacity=".85"/><rect x="28" y="38" width="44" height="5" rx="2" fill="${Lc}"/>`;
 const bx=28,by=56,bw=W-56,bh=H-84;
 for(let k=0;k<4;k++)s+=`<line x1="${bx}" x2="${bx+bw}" y1="${by+k*bh/3}" y2="${by+k*bh/3}" stroke="#EEF1F4"/>`;
 if(type==="bar"){[40,58,50,72,64,86,78,96].forEach((v,i)=>{const h=v/100*bh;s+=`<rect x="${bx+8+i*31}" y="${by+bh-h}" width="18" height="${h}" fill="${i==7?N:B}"/>`})}
 if(type==="line"){const a=[70,62,66,50,56,40,46,32,38,24],f=[68,64,58,54,48,44,38,34,30,26];const p=x=>x.map((v,i)=>`${bx+i*bw/9},${by+v/100*bh}`).join(" ");s+=`<polyline points="${p(a)}" fill="none" stroke="${N}" stroke-width="2"/><polyline points="${p(f)}" fill="none" stroke="${B}" stroke-width="1.5" stroke-dasharray="4 3"/>`}
 if(type==="scatter"){let z=3;const r=()=>(z=(z*9301+49297)%233280)/233280;[[80,90,N],[160,70,B],[230,110,"#A9B8CC"],[120,130,B],[250,75,N]].forEach(([x,y,c])=>{for(let k=0;k<10;k++)s+=`<circle cx="${x+(r()-.5)*50}" cy="${y+(r()-.5)*30}" r="3" fill="${c}"/>`})}
 if(type==="flow"){["Order","Approval","Picking","Ship","Invoice"].forEach((t,i)=>{const x=bx+i*54,y=by+bh/2-14;s+=`<rect x="${x}" y="${y}" width="44" height="28" rx="2" fill="#fff" stroke="${i==1||i==4?N:Lc}" stroke-width="${i==1||i==4?1.6:1}"/><text x="${x+22}" y="${y+17}" font-size="7" text-anchor="middle" fill="#5F6B7A" font-family="Inter">${t}</text>`;if(i<4)s+=`<line x1="${x+44}" x2="${x+54}" y1="${y+14}" y2="${y+14}" stroke="${B}"/>`})}
 if(type==="doc"){for(let c=0;c<3;c++){const x=bx+c*90;s+=`<rect x="${x}" y="${by}" width="80" height="${bh}" fill="#F7F8FA" stroke="#E5E8EC"/><rect x="${x+8}" y="${by+8}" width="36" height="5" fill="${c?B:N}"/>`;for(let k=0;k<3-c;k++)s+=`<rect x="${x+8}" y="${by+22+k*22}" width="64" height="16" fill="#fff" stroke="#E5E8EC"/>`}}
 if(type==="route"){const hub=[160,by+bh/2];[[60,80],[100,140],[220,72],[260,130],[190,148],[80,110]].forEach(([x,y])=>s+=`<line x1="${hub[0]}" y1="${hub[1]}" x2="${x}" y2="${y}" stroke="${Lc}" stroke-dasharray="3 3"/><circle cx="${x}" cy="${y}" r="4" fill="${B}"/>`);s+=`<rect x="${hub[0]-6}" y="${hub[1]-6}" width="12" height="12" fill="${N}"/>`}
 return s+"</svg>";
}

let cat="all";
function renderTabs(){$("#tabs").innerHTML=[["all",tr("all")],...CATS.map(c=>[c,c])].map(([k,v])=>`<button data-c="${k}" class="${k==cat?"on":""}">${v}</button>`).join("")}
$("#tabs").onclick=e=>{const c=e.target.dataset.c;if(!c)return;cat=c;renderTabs();grid()};
function conf(p){const t=L(p.t).split(":")[0].replace(/ di Kalbe Farma| at Kalbe Farma/,"");return `<div class="pconf"><img src="${MI(p.ic)}" alt=""><b>${t}</b><small><img src="${MI("lock")}" alt="">Kalbe Farma · ${tr("conf_tag")}</small></div>`}
function grid(){$("#pgrid").innerHTML=P.filter(p=>cat=="all"||p.cat==cat).map((p,k)=>`<article class="pc2"><div class="pcstrip"><span>${p.role}</span><em>${L(p.dur)}</em></div><a class="pcimg" href="#${p.id}">${p.conf?conf(p):thumb(p.ch)+(p.cover?`<img src="${p.cover}?v=${IMGV}" alt="" onload="if(this.naturalWidth>this.naturalHeight)this.classList.add('wide')" onerror="this.remove()">`:"")}</a><div class="pcbody"><h3>${L(p.t)}</h3><p>${L(p.s)}</p><div class="pcfoot"><div class="pctags">${p.tools.slice(0,5).map(t=>`<span>${t}</span>`).join("")}</div><a class="pcbtn" href="#${p.id}">${tr("details")} &rarr;</a></div></div></article>`).join("")}


function caseHTML(i){const p=P[i],pv=p.galeri&&p.galeri.length?p.galeri:null;
const H=(n,k)=>`<h4 class="ch">${n?String(n).padStart(2,"0")+" ":""}${tr(k)}</h4>`;
const items=pv?pv.map(c=>{const im=c.gambar?`${c.gambar}?v=${IMGV}`:"";return {im,cap:L(c.label),u:c.link||im,vid:c.video}}):[{im:p.cover?`${p.cover}?v=${IMGV}`:"",cap:tr("fig"),u:""}];
const g0=items[0];
const gal=p.conf?`<div class="cconf"><img src="${MI("lock")}" alt=""><p>${tr("conf_note")}</p></div>`:
`<div class="gmain"><a id="gLink" href="${g0.u}" target="_blank" rel="noopener"><img id="gImg" src="${g0.im}" alt="">${g0.vid?'<i class="play">&#9654;</i>':""}</a><span class="gcap" id="gCap">${g0.cap}</span></div>
${items.length>1?`<div class="gthumbs">${items.map((t,k)=>`<button class="${k?"":"on"}" data-g="${k}" aria-label="${t.cap}"><img src="${t.im}" alt="">${t.vid?'<i class="play sm">&#9654;</i>':""}</button>`).join("")}</div>`:""}`;
caseHTML._g=items;
const AL={"Excel":"Microsoft Excel","SQL Server (SSMS)":"SQL Server","BigQuery (SQL)":"BigQuery"},IK=t=>ICON[t]||ICON[AL[t]];
const icn=t=>{const k=IK(t);return k?`<img src="${String(k).startsWith("http")?k:"https://cdn.simpleicons.org/"+k}" alt="" onerror="this.remove()">`:""};
const sw=p.tools.filter(t=>IK(t)||t==="PowerPoint"),me=p.tools.filter(t=>!(IK(t)||t==="PowerPoint"));
const docs=p.docs||[];
return `<article class="cs2 cs3"><div class="chead"><div class="wrap"><div><h1>${L(p.t)}</h1><div class="cpills"><span>${p.role}</span><span>${p.cat}</span><span>${L(p.dur)}</span></div></div><a href="#proyek" class="cback">&larr; ${tr("back_p")}</a></div></div>
<div class="wrap cgrid"><div class="ccol">
<section class="cbox"><h4 class="ch">${tr("ov")}</h4><p class="lead">${L(p.ctx)}</p><p class="csub">${L(p.data)}</p></section>
<section class="cbox"><h4 class="ch">${tr("contrib")}</h4><ul class="clist">${L(p.ex).map(x=>`<li>${x}</li>`).join("")}</ul></section>
${docs.length?`<section class="cbox"><h4 class="ch">${tr("kdeliv")}</h4><div class="cbtns">${docs.map(([u,n],k)=>`<a class="${k?"":"pri"}" href="${u}" target="_blank" rel="noopener">${L(n)} &#8599;</a>`).join("")}</div></section>`:""}
</div><div class="ccol">
<section class="cbox"><div class="ghead"><h4 class="ch">${tr("preview")}</h4>${p.conf||items.length<2?"":`<small>${tr("g_hint")}</small>`}</div>${gal}</section>
<section class="cbox">
${sw.length?`<h4 class="ch">Tools</h4><div class="ctags2 ctool">${sw.map(t=>`<span>${icn(t)}${t}</span>`).join("")}</div>`:""}
${me.length?`<h4 class="ch">${tr("meth")}</h4><div class="ctags2">${me.map(t=>`<span>${t}</span>`).join("")}</div>`:""}
<h4 class="ch">${tr("res")}</h4><div class="cres">${p.res.map(([a,b])=>`<div><span class="num">${L(a)}</span><small>${L(b)}</small></div>`).join("")}</div>
</section>
</div></div>
<div class="wrap"><section class="cbox cfull"><h4 class="ch">${tr("proc")}</h4><ol class="cproc row">${L(p.steps).map((x,k)=>`<li><span>${String(k+1).padStart(2,"0")}</span>${x}</li>`).join("")}</ol>
<div class="crec"><h4 class="ch">${tr("rec")}</h4><p>${L(p.rec)}</p></div></section></div>
</article>`}
document.addEventListener("click",e=>{const b=e.target.closest(".gthumbs button");if(!b)return;const t=caseHTML._g[+b.dataset.g];
 $("#gImg").src=t.im;$("#gLink").href=t.u;$("#gCap").textContent=t.cap;
 const pl=$("#gLink .play");if(t.vid&&!pl)$("#gLink").insertAdjacentHTML("beforeend",'<i class="play">&#9654;</i>');if(!t.vid&&pl)pl.remove();
 $$(".gthumbs button").forEach(x=>x.classList.toggle("on",x===b))});
function route(scroll){const h=location.hash.slice(1),i=P.findIndex(p=>p.id===h);
 if(i>=0){$("#case").innerHTML=caseHTML(i);document.body.classList.add("case-open");if(scroll!==false)scrollTo(0,0)}
 else if(document.body.classList.contains("case-open")){document.body.classList.remove("case-open");const t=document.getElementById(h);if(t)setTimeout(()=>t.scrollIntoView(),0)}}
window.addEventListener("hashchange",()=>route());

function renderStatic(){
 $("#skills").innerHTML=SKILLS.map(([h,l])=>`<div class="skrow"><div><div class="cat">${tr("cat")} · ${l.length} ${tr("tools_n")}</div><h3>${L(h)}</h3></div><div class="chips">${l.map(([a,b])=>{const n=L(a),k=ICON[n]||ICON[a.en||a.id||a];const ini=`<span class="ini">${n.replace(/[^A-Za-z ]/g,"").split(" ").filter(Boolean).map(w=>w[0]).join("").slice(0,2).toUpperCase()}</span>`;return `<span class="chip ${b}">${k?`<img src="${String(k).startsWith("http")?k:"https://cdn.simpleicons.org/"+k}" alt="" onerror="this.outerHTML='${ini.replace(/"/g,"&quot;")}'">`:ini}${n}${b==="mid"?`<span class="tag">${tr("mid")}</span>`:""}</span>`}).join("")}</div></div>`).join("");
 $("#xp").innerHTML=XP.map(([w,t,o,l],i)=>{const ty=/intern/i.test(L(t))?"t_intern":/part-time/i.test(L(t))?"t_part":"t_full";return `<article><div class="top-row"><time>${L(w)}</time><span class="type">${tr(ty)}</span></div><h3>${L(t)}</h3><div class="org">${L(o)}</div><ul>${L(l).map(x=>`<li>${x}</li>`).join("")}</ul></article>`}).join("");
 $("#certs").innerHTML=CERTS.map(([n,o,y],i)=>`<tr><td>${n}</td><td class="hide muted">${o}</td><td class="num" style="font-weight:500">${y}</td><td style="text-align:right;white-space:nowrap"><a href="#sertifikat" data-cert="${i}">${tr("view_cert")}</a></td></tr>`).join("");
}

/* Pratinjau CV: isinya dari konten/cv.json (samakan dengan file PDF CV kamu) */
function cv(){const C=K.cv||{};
 const R=(t,w,li)=>`<div class="row">${t}<span>${w}</span></div>${li&&li.length?`<ul>${li.map(x=>`<li>${x}</li>`).join("")}</ul>`:""}`;
 const S=(h,arr)=>arr&&arr.length?`<h5>${h}</h5>${arr.map(x=>R(x.judul,x.waktu,x.poin)).join("\n")}`:"";
 $("#sheet").innerHTML=`<h4>${C.nama||""}</h4><div class="r">${C.headline||""}</div><div class="c">${C.kontak||""}</div>
${C.profil?`<h5>Profile</h5><p>${C.profil}</p>`:""}
${S("Education",C.pendidikan)}
${S("Experience",C.pengalaman)}
${C.prestasi&&C.prestasi.length?`<h5>Projects & Achievements</h5><ul>${C.prestasi.map(x=>`<li>${x}</li>`).join("")}</ul>`:""}
${C.skills?`<h5>Skills</h5><p>${C.skills}</p>`:""}`}

function setLang(l,save){
 document.querySelectorAll(".exd").forEach(e=>e.textContent=l==="id"?e.dataset.i:e.dataset.e);
 LANG=l;cvLang=l;document.documentElement.lang=l;
 if(save){try{localStorage.setItem("lang",l)}catch(e){}}
 $$("[data-t]").forEach(el=>{el.textContent=tr(el.dataset.t)});
 $$("[data-t]").forEach(el=>{const t=el.textContent;if(/↓\s*$/.test(t)){el.textContent=t.replace(/\s*↓\s*$/,"")+" ";const sp=document.createElement("span");sp.className="arr";sp.textContent="↓";el.append(sp)}});
 $$(".lang button").forEach(b=>b.classList.toggle("on",b.dataset.lang===l));
 document.title=l==="id"?"Gracela Triana | Data & Business Analyst":"Gracela Triana | Data & Business Analyst Portfolio";
 renderTabs();grid();renderStatic();cv();
 if(document.body.classList.contains("case-open"))route(false);
 if($("#certModal").classList.contains("open")&&openCert._i!=null)openCert(openCert._i);
}
$$(".lang button").forEach(b=>b.onclick=()=>setLang(b.dataset.lang,true));

/* certificate modal */
function drivePreview(u){const m=u.match(/\/d\/([\w-]+)/)||u.match(/[?&]id=([\w-]+)/);return m?`https://drive.google.com/file/d/${m[1]}/preview`:u}
function openCert(i){openCert._i=i;const [n,o,y,u]=CERTS[i],pv=drivePreview(u||"");
 $("#cmTitle").textContent=n;$("#cmMeta").textContent=`${o} · ${y}`;
 $("#cmBody").innerHTML=pv?`<iframe src="${pv}" title="${n}" allow="autoplay"></iframe>`:`<div class="cm-empty">${tr("no_link")}</div>`;
 $("#cmLink").style.display=u?"inline-flex":"none";$("#cmLink").href=u||"#";
 $("#certModal").classList.add("open");document.body.style.overflow="hidden"}
function closeCert(){openCert._i=null;$("#certModal").classList.remove("open");$("#cmBody").innerHTML="";document.body.style.overflow=""}
$("#certs").onclick=e=>{const a=e.target.closest("[data-cert]");if(a){e.preventDefault();openCert(+a.dataset.cert)}};
$("#cmClose").onclick=closeCert;
$("#certModal").onclick=e=>{if(e.target.id==="certModal")closeCert()};
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeCert()});

/* CV: file di folder cv/ */
$("#dl").onclick=async()=>{const url=A(K.cv&&K.cv.file_cv)||"cv/CV_Gracela_Triana_ATS.pdf";
 try{const r=await fetch(url,{method:"HEAD"});if(!r.ok){$("#cvnote").textContent=(LANG==="id"?"File belum ada. Simpan CV kamu di ":"File not found. Save your CV at ")+url;return}}catch(e){}
 window.open(url,"_blank")};
$$(".copy[data-c]").forEach(b=>b.onclick=async()=>{try{await navigator.clipboard.writeText(b.dataset.c);b.textContent=tr("copied")}catch(e){}setTimeout(()=>b.textContent=tr("copy"),1800)});

setLang(detectLang(),false);
route();

(()=>{const sw=document.getElementById("swing"),ci=document.getElementById("cardin");if(!sw)return;
let a=0,v=0,drag=false,moved=false,px=0,py=0,last=0,lt=0,sx=0,sy=0;
const R=Math.PI/180;
const loop=()=>{if(!drag){v+=-Math.sin(a*R)*0.5;v*=0.955;a+=v}sw.style.transform=`rotate(${a}deg)`;requestAnimationFrame(loop)};loop();
setTimeout(()=>{v=0.8},500);
const ang=e=>{const d=Math.atan2(e.clientX-px,e.clientY-py)/R;return -Math.max(-40,Math.min(40,d))};
sw.addEventListener("pointerdown",e=>{const r=sw.getBoundingClientRect();px=r.left+r.width/2;py=r.top-4;drag=true;moved=false;sx=e.clientX;sy=e.clientY;last=a;lt=performance.now();sw.setPointerCapture(e.pointerId);e.preventDefault()});
sw.addEventListener("pointermove",e=>{if(!drag)return;if(Math.hypot(e.clientX-sx,e.clientY-sy)>5)moved=true;if(!moved)return;const n=ang(e),t=performance.now();v=(n-last)/Math.max(1,(t-lt)/16);last=a=n;lt=t});
const end=()=>{if(!drag)return;drag=false;v=Math.max(-5,Math.min(5,v));if(!moved)ci.classList.toggle("flip")};
sw.addEventListener("pointerup",end);sw.addEventListener("pointercancel",end);
let nudgeT=0;sw.addEventListener("pointerenter",e=>{if(drag)return;const r=sw.getBoundingClientRect();v+=(e.clientX<r.left+r.width/2?-1:1)*0.7});
sw.addEventListener("pointermove",e=>{if(drag||e.pointerType!=="mouse")return;const t=performance.now();if(t-nudgeT<60)return;nudgeT=t;v+=Math.max(-0.35,Math.min(0.35,-e.movementX*0.03))});
})();


(function(){const c=document.querySelector(".card3d");if(!c)return;
c.addEventListener("pointermove",e=>{const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
c.style.setProperty("--gx",(x*100)+"%");c.style.setProperty("--gy",(y*100)+"%");c.style.setProperty("--go",1);
c.style.setProperty("--ry",((x-.5)*12)+"deg");c.style.setProperty("--rx",((.5-y)*10)+"deg")});
c.addEventListener("pointerleave",()=>{c.style.setProperty("--go",0);c.style.setProperty("--rx","0deg");c.style.setProperty("--ry","0deg")});
})();

/* scroll reveal (dijalankan setelah semua bagian dirender) */
/* scroll reveal */
(function(){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll(".rv").forEach(el=>io.observe(el));})();
document.documentElement.classList.remove("ld");
