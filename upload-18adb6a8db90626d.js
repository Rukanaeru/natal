/* Pohon Natal: bintang, kado, dan ucapan bersama.
   Ucapan bersama butuh tempat simpan. Alamatnya ditulis di index.html, sebelum berkas ini:
     <script>window.NATAL_DB={url:"https://....supabase.co",key:"kunci publik"}</script>
   Selama itu belum ada, pohon tidak bisa diketuk dan formulirnya tidak pernah muncul. */
(function(){
  var DB=window.NATAL_DB&&window.NATAL_DB.url&&window.NATAL_DB.key?window.NATAL_DB:null;
  function panggil(jalan,opsi){
    opsi=opsi||{};
    opsi.headers={apikey:DB.key,"Content-Type":"application/json",Prefer:"return=minimal"};
    var stop=new AbortController(),w=setTimeout(function(){stop.abort()},15000);
    opsi.signal=stop.signal;
    return fetch(DB.url+"/rest/v1/"+jalan,opsi).then(function(r){
      clearTimeout(w);
      if(r.ok)return r;
      return r.json().catch(function(){return {}}).then(function(e){throw new Error(e.message||"gagal")});
    },function(e){clearTimeout(w);throw e});
  }
  function ambil(){return panggil("ucapan_natal?select=id,nama,ucapan&order=id.desc&limit=60").then(function(r){return r.json()})}
  function kirim(d){return panggil("ucapan_natal",{method:"POST",body:JSON.stringify(d)})}

  var T={
    id:{
      tree:"Ketuk pohonnya untuk menulis ucapan Natal.",
      gifts:"Ada lima kado di bawah pohon. Ketuk satu untuk membukanya.",
      gift:"Kado",open:"sudah dibuka",shut:"belum dibuka",treeLabel:"Tulis ucapan Natal",
      title:"Ucapan Natal untuk semua",name:"Namamu (boleh kosong)",text:"Ucapanmu",
      open2:"Nama dan ucapanmu akan terlihat oleh semua yang membuka halaman ini.",
      send:"Tampilkan ucapan",sending:"Mengirim...",cancel:"Tutup",
      sent:"Ucapanmu sudah ikut bergulir, dan satu hiasan baru tergantung di pohon.",
      row:"Ucapan dari semua pengunjung",stop:"Jeda",go:"Jalankan",
      none:"Belum ada ucapan. Ketuk pohonnya dan jadilah yang pertama.",load:"Ucapan pengunjung belum bisa dimuat.",
      err:{kosong:"Tulis dulu ucapannya, ya.",panjang:"Ucapannya terlalu panjang. Paling banyak 200 huruf.",tautan:"Tautan dan nomor telepon tidak bisa ditampilkan. Hapus dulu, lalu kirim lagi.",kasar:"Ada kata yang tidak bisa ditampilkan di sini. Ganti dulu, lalu kirim lagi.",sama:"Ucapan yang sama sudah ada di baris ini.",sering:"Baru saja banyak ucapan terkirim dari sini. Coba lagi beberapa menit lagi.",gagal:"Ucapanmu belum terkirim. Tulisanmu masih ada, coba kirim lagi."},
      notes:[
        "Terima kasih sudah mampir. Kamu bisa saja melewatkan tautan ini, tapi kamu membukanya.",
        "Terima kasih untuk setiap obrolan tahun ini, yang penting maupun yang tidak jelas arahnya.",
        "Terima kasih sudah sabar denganku. Semoga kesabaran itu kembali kepadamu.",
        "Aku bersyukur kamu ada. Itu saja isi kado ini.",
        "Terima kasih sudah ikut sampai ke ujung tahun. Semoga tahun depan kita masih saling menyapa."
      ]},
    en:{
      tree:"Tap the tree to write a Christmas greeting.",
      gifts:"There are five gifts under the tree. Tap one to open it.",
      gift:"Gift",open:"opened",shut:"not opened",treeLabel:"Write a Christmas greeting",
      title:"A Christmas greeting for everyone",name:"Your name (optional)",text:"Your greeting",
      open2:"Everyone who opens this page will see your name and greeting.",
      send:"Show my greeting",sending:"Sending...",cancel:"Close",
      sent:"Your greeting has joined the row, and a new ornament is hanging on the tree.",
      row:"Greetings from every visitor",stop:"Pause",go:"Play",
      none:"No greetings yet. Tap the tree and write the first one.",load:"The greetings could not be loaded yet.",
      err:{kosong:"Write your greeting first.",panjang:"That greeting is too long. The limit is 200 characters.",tautan:"Links and phone numbers can't be shown here. Take them out and send it again.",kasar:"One of those words can't be shown here. Change it and send it again.",sama:"That same greeting is already in the row.",sering:"A lot of greetings were just sent from here. Try again in a few minutes.",gagal:"Your greeting was not sent. Your words are still here, so please try again."},
      notes:[
        "Thank you for stopping by. You could have scrolled past this link, and you opened it.",
        "Thank you for every conversation this year, the important ones and the ones that went nowhere.",
        "Thank you for being patient with me. I hope that patience finds its way back to you.",
        "I am grateful that you are here. That is all this gift holds.",
        "Thank you for coming along to the end of the year. I hope we still say hello in the next one."
      ]}
  };

  var css=document.createElement("style");
  css.textContent=
  '#pohon{--t1:#43957b;--t2:#2f7763;--ledge:var(--red);--g1:var(--red);--g2:var(--paper);--g3:var(--yellow);--r1:var(--yellow);--r2:var(--red);--g4:var(--t1);--r4:var(--yellow);'+
    'display:grid;grid-template-columns:minmax(0,1fr);gap:24px;padding:clamp(120px,20vh,190px) var(--gutter) 0;position:relative;isolation:isolate}'+
  'body[data-scene="day"] #pohon{--t1:#1f5f4e;--t2:#12392f;--ledge:var(--red-2);--g1:#1f5f4e;--r2:#1f5f4e;--g4:var(--paper);--r4:#12392f}'+
  '.scene{width:100%;max-width:560px;margin:0 auto}'+
  '.tree{display:block;width:80%;margin:0 auto;border-radius:8px}'+
  '.tree svg{display:block;width:100%;height:auto;overflow:visible;pointer-events:none}'+
  '.a{fill:var(--t1)}.z{fill:var(--t2)}'+
  '.star{transform-box:fill-box;transform-origin:center}'+
  '.ray{transform-origin:200px 62px;animation:ray 2.8s ease-in-out infinite}.ray.two{animation-delay:-1.4s}'+
  '.glow{transform-origin:200px 62px;animation:glow 2.8s ease-in-out infinite}'+
  '@keyframes ray{0%,100%{transform:scale(.62)}50%{transform:scale(1.12)}}'+
  '@keyframes glow{0%,100%{transform:scale(.92)}50%{transform:scale(1.08)}}'+
  'button.tree:hover .a{fill:var(--t2)}button.tree:hover .z{fill:var(--t1)}.a,.z{transition:fill .3s}'+
  '.new{animation:hang .9s cubic-bezier(.3,1.5,.5,1)}@keyframes hang{from{transform:translateY(-60px);opacity:0}}'+
  '.gifts{display:flex;justify-content:center;align-items:flex-end;gap:clamp(5px,2%,14px);margin-top:-9%;border-bottom:8px solid var(--ledge);position:relative}'+
  '.gift{position:relative;flex:0 1 var(--w);min-width:48px;min-height:64px;display:flex;flex-direction:column;justify-content:flex-end}'+
  '.gift>*{display:block}'+
  '.box{height:var(--h);background:linear-gradient(90deg,transparent 41%,var(--r) 41% 59%,transparent 59%),var(--c)}'+
  '.lid{position:relative;z-index:1;height:15px;margin:0 -4px;background:linear-gradient(90deg,transparent 41.5%,var(--r) 41.5% 58.5%,transparent 58.5%),var(--c);box-shadow:0 3px 0 rgba(10,29,24,.28);transform-origin:0 100%;transition:transform .5s cubic-bezier(.3,1.5,.5,1)}'+
  '.lid svg{position:absolute;left:50%;bottom:100%;width:38px;height:20px;margin-left:-19px;fill:var(--r)}'+
  '.gift:hover .lid{transform:translateY(-4px)}'+
  '.gift.open .lid{transform:translateY(-16px) rotate(-17deg)}'+
  '.gift.open .box{box-shadow:inset 0 7px 0 rgba(10,29,24,.55)}'+
  '.say{max-width:560px;width:100%;margin:0 auto;min-height:9.5em}'+
  '.say p{margin:0 0 .5em}'+
  '#kado:not(:empty){font-size:clamp(1.55rem,1.1rem + 1.7vw,2.1rem);line-height:1.28;margin-bottom:.7em;text-wrap:pretty}'+
  '#dinding{--ledge:var(--red);padding-top:clamp(28px,5vh,48px);position:relative}'+
  'body[data-scene="day"] #dinding{--ledge:var(--red-2)}'+
  '#tulis{width:calc(100% - 2*var(--gutter));max-width:640px;margin:0 auto;padding:24px;background:var(--paper);color:#12392f}'+
  '#tulis[hidden]{display:none}'+
  '#tulis h2{margin:0 0 6px;font:600 clamp(2.1rem,1.6rem + 2vw,2.8rem)/.95 "Grenze Gotisch",Georgia,serif;text-wrap:balance}'+
  '#tulis .tahu{margin:0 0 16px}'+
  '#tulis label{display:block;margin:0 0 14px}'+
  '#tulis input,#tulis textarea{display:block;width:100%;margin-top:4px;padding:10px 12px;font:inherit;color:inherit;background:#fff;border:2px solid #12392f;border-radius:0}'+
  '#tulis textarea{height:5.4em;resize:vertical}'+
  '#tulis :focus-visible{outline:3px solid #b3211b;outline-offset:2px}'+
  '#tulis .do{display:flex;flex-wrap:wrap;gap:12px 24px;align-items:center}'+
  '#tulis .do button{min-height:48px}'+
  '#tulis .go{padding:0 22px;background:#b3211b;color:#f7f2e4}#tulis .go:disabled{opacity:.6;cursor:default}'+
  '#tulis .no{text-decoration:underline 2px;text-underline-offset:6px}'+
  '#tulis .err{margin:0 0 14px;color:#8c1612}#tulis .ok{margin:0 0 14px}#tulis .err:empty,#tulis .ok:empty{display:none}'+
  '.baris{display:flex;align-items:stretch;background:var(--ledge);color:#f7f2e4;min-height:64px}'+
  '.lihat{flex:1;min-width:0;overflow:hidden;display:flex;align-items:center}'+
  '.jalur{display:flex;flex:none;will-change:transform}'+
  '.jalur ul{display:flex;flex:none;list-style:none;margin:0;padding:0}'+
  '.jalur li{flex:none;white-space:nowrap;padding:14px 0 14px 28px;font-size:clamp(1.35rem,1.2rem + .6vw,1.65rem);line-height:1.3}'+
  '.jalur li::before{content:"";display:inline-block;width:.62em;height:.62em;margin-right:28px;background:var(--yellow);clip-path:polygon(50% 0,63% 36%,100% 38%,71% 61%,81% 97%,50% 76%,19% 97%,29% 61%,0 38%,37% 36%)}'+
  '.jalur b{font-weight:600;color:var(--yellow);margin-left:.45em}'+
  '.lihat p{margin:0;padding:12px var(--gutter)}'+
  '#jeda{flex:none;padding:0 18px;border-left:2px solid rgba(10,29,24,.35);text-decoration:underline 2px;text-underline-offset:6px;text-decoration-color:var(--yellow)}#jeda[hidden]{display:none}'+
  '.lihat.diam{overflow-x:auto}'+
  '@media (min-width:900px){#pohon{grid-template-columns:minmax(0,1.1fr) minmax(0,1fr);gap:64px;align-items:end}.scene,.say{margin:0}.say{min-height:0;padding-bottom:8px}}';
  document.head.appendChild(css);

  /* Gambar pohon */
  function tier(y0,y1,w,n){
    var d="M200 "+y0+"L"+(200+w/2)+" "+y1,s=w/n;
    for(var i=0;i<n;i++)d+="a"+s/2+" "+s*.42+" 0 0 1 "+(-s)+" 0";
    return d+"Z";
  }
  function star(R,r){
    var p=[];
    for(var i=0;i<10;i++){var a=-Math.PI/2+i*Math.PI/5,q=i%2?r:R;p.push((200+q*Math.cos(a)).toFixed(1)+","+(62+q*Math.sin(a)).toFixed(1))}
    return p.join(" ");
  }
  function rays(off){
    var s="";
    for(var i=0;i<6;i++)s+='<path transform="rotate('+(i*60+off)+' 200 62)" d="M196 14L200 -58L204 14Z"/>';
    return s;
  }
  var TIERS=[[285,470,340,7],[205,375,268,6],[135,285,200,5],[72,196,130,3]];
  var BALLS=[[168,170,"y"],[222,182,"r"],[150,252,"p"],[205,238,"y"],[250,262,"r"],[122,345,"r"],[180,325,"p"],[236,340,"y"],[288,352,"p"],[92,440,"y"],[150,418,"r"],[212,432,"p"],[268,416,"y"],[316,444,"r"]];
  var SPOTS=[[190,280],[262,300],[126,296],[172,372],[238,384],[110,392],[300,398],[186,456],[246,456],[128,462],[196,206]];
  var COL={y:"var(--yellow)",r:"#c8322b",p:"var(--paper)"};
  function ball(b,c){return '<g'+(c?' class="'+c+'"':"")+'><path stroke="#0a1d18" stroke-width="2" d="M'+b[0]+" "+(b[1]-16)+'v8"/><circle cx="'+b[0]+'" cy="'+b[1]+'" r="10" fill="'+COL[b[2]]+'"/></g>'}
  var art='<svg viewBox="0 0 400 530" aria-hidden="true">'+
    '<g class="glow" fill="var(--yellow)"><circle cx="200" cy="62" r="150" fill-opacity=".1"/><circle cx="200" cy="62" r="92" fill-opacity=".16"/></g>'+
    '<g class="ray" fill="var(--yellow)">'+rays(0)+'</g><g class="ray two" fill="var(--yellow)">'+rays(30)+'</g>'+
    '<path fill="var(--brass)" d="M178 470h44v60h-44z"/><path fill="#0a1d18" fill-opacity=".25" d="M202 470h20v60h-20z"/>'+
    TIERS.map(function(t,i){return '<path class="'+(i%2?"z":"a")+'" d="'+tier(t[0],t[1],t[2],t[3])+'"/>'}).join("")+
    BALLS.map(function(b){return ball(b)}).join("")+'<g id="baru"></g>'+
    '<polygon class="star" fill="var(--yellow)" points="'+star(46,20)+'"/><polygon fill="var(--paper)" points="'+star(22,10)+'"/></svg>';

  var BOW='<svg viewBox="0 0 38 20" aria-hidden="true"><path d="M19 20C6 20 0 12 4 5S17 6 19 20C21 6 30-2 34 5S32 20 19 20Z"/></svg>';
  var G=[["19%","62px","var(--g3)","var(--r2)"],["15%","92px","var(--g1)","var(--r1)"],["23%","50px","var(--g2)","var(--r2)"],["14%","76px","var(--g4)","var(--r4)"],["18%","58px","var(--g1)","var(--g2)"]];

  var sec=document.createElement("section");
  sec.id="pohon";
  sec.innerHTML='<div class="scene">'+
    (DB?'<button type="button" class="tree" id="treeBtn" aria-expanded="false" aria-controls="tulis">'+art+'</button>':'<div class="tree">'+art+'</div>')+
    '<div class="gifts">'+G.map(function(g){return '<button type="button" class="gift" style="--w:'+g[0]+";--h:"+g[1]+";--c:"+g[2]+";--r:"+g[3]+'"><span class="lid">'+BOW+'</span><span class="box"></span></button>'}).join("")+'</div></div>'+
    '<div class="say"><p id="kado" aria-live="polite"></p><p id="ajak"></p><p id="lima"></p></div>';
  document.querySelector(".msg").after(sec);

  var $=function(i){return document.getElementById(i)},gifts=[].slice.call(sec.querySelectorAll(".gift")),shown=-1;
  function L(){return T[document.documentElement.lang==="en"?"en":"id"]}
  function words(){
    var t=L();
    $("ajak").textContent=DB?t.tree:"";$("ajak").hidden=!DB;
    $("lima").textContent=t.gifts;$("lima").hidden=gifts.every(function(g){return g.classList.contains("open")});
    $("kado").textContent=shown<0?"":t.notes[shown];
    gifts.forEach(function(g,i){g.setAttribute("aria-label",t.gift+" "+(i+1)+", "+(g.classList.contains("open")?t.open:t.shut))});
    if(DB){
      $("treeBtn").setAttribute("aria-label",t.treeLabel);
      $("tJudul").textContent=t.title;$("tTahu").textContent=t.open2;
      $("tNama").firstChild.textContent=t.name;$("tUcapan").firstChild.textContent=t.text;
      $("tKirim").textContent=sibuk?t.sending:t.send;$("tBatal").textContent=t.cancel;
      $("tErr").textContent=salah?t.err[salah]:"";$("tOk").textContent=terkirim?t.sent:"";
      lihat.setAttribute("aria-label",t.row);$("jeda").textContent=jeda?t.go:t.stop;
      if(kosong)kosong.textContent=gagalMuat?t.load:t.none;
    }
  }
  gifts.forEach(function(g,i){g.onclick=function(){g.classList.add("open");shown=i;words()}});

  /* Ucapan bersama: formulir, lalu satu baris yang bergulir ke kiri tepat di bawahnya */
  var sibuk=false,salah="",terkirim=false,jeda=false,gagalMuat=false,kosong=null,lihat=null,count=0;
  if(DB){
    var tenang=matchMedia("(prefers-reduced-motion:reduce)").matches;
    var isi=[],baru=null,x=0,lebar=0,akhir=0,sentuh=false,jalur=null;
    var d=document.createElement("section");d.id="dinding";
    d.innerHTML='<form id="tulis" novalidate hidden aria-labelledby="tJudul"><h2 id="tJudul"></h2><p class="tahu" id="tTahu"></p>'+
      '<label id="tNama">.<input id="fNama" maxlength="40" autocomplete="given-name"></label>'+
      '<label id="tUcapan">.<textarea id="fUcapan" maxlength="200" aria-describedby="tTahu"></textarea></label>'+
      '<p class="err" id="tErr" role="alert"></p><p class="ok" id="tOk" role="status"></p>'+
      '<div class="do"><button class="go" id="tKirim"></button><button type="button" class="no" id="tBatal"></button></div></form>'+
      '<div class="baris"><div class="lihat" id="lihat" role="region"></div><button type="button" id="jeda" hidden></button></div>';
    sec.after(d);lihat=$("lihat");

    /* Semua tulisan pengunjung masuk lewat textContent, jadi tidak pernah dibaca sebagai HTML */
    var daftar=function(k){
      var ul=document.createElement("ul");
      for(var n=0;n<k;n++)isi.forEach(function(u){
        var li=document.createElement("li");li.appendChild(document.createTextNode(u.ucapan));
        if(u.nama){var b=document.createElement("b");b.textContent=u.nama;li.appendChild(b)}
        if(n)li.setAttribute("aria-hidden","true");
        ul.appendChild(li);
      });
      return ul;
    };
    var susun=function(){
      lihat.textContent="";jalur=kosong=null;lebar=0;
      if(!isi.length){kosong=document.createElement("p");lihat.appendChild(kosong);$("jeda").hidden=true;words();return}
      jalur=document.createElement("div");jalur.className="jalur";lihat.appendChild(jalur);
      var satu=daftar(1);jalur.appendChild(satu);
      if(tenang){lihat.classList.add("diam");lihat.tabIndex=0;return}
      var k=Math.max(1,Math.ceil(lihat.clientWidth/Math.max(1,satu.offsetWidth)));
      if(k>1){jalur.replaceChild(daftar(k),satu)}
      var kembar=daftar(k);kembar.setAttribute("aria-hidden","true");jalur.appendChild(kembar);
      lebar=jalur.firstChild.offsetWidth;$("jeda").hidden=false;geser();
    };
    var geser=function(){if(jalur)jalur.style.transform="translateX("+x.toFixed(1)+"px)"};
    var pakai=function(b){isi=b;baru=null;susun()};
    var jalan=function(t){
      var dt=Math.min(64,t-akhir);akhir=t;
      if(jalur&&lebar&&!jeda&&!sentuh){
        x-=dt*.055;
        if(-x>=lebar){x+=lebar;if(baru)pakai(baru)}
        geser();
      }
      requestAnimationFrame(jalan);
    };
    var muat=function(){
      return ambil().then(function(b){
        gagalMuat=false;
        var beda=b.map(function(u){return u.id}).join()!==isi.map(function(u){return u.id}).join();
        if(!isi.length||!b.length||tenang){if(beda||!jalur)pakai(b)}else baru=beda?b:null;
      },function(){gagalMuat=true;if(!isi.length)susun()});
    };
    lihat.onpointerenter=function(e){if(e.pointerType==="mouse")sentuh=true};
    lihat.onpointerleave=function(){sentuh=false};
    $("jeda").onclick=function(){jeda=!jeda;words()};
    addEventListener("resize",function(){if(isi.length&&!tenang)susun()});
    setInterval(function(){if(!document.hidden)muat()},30000);

    $("treeBtn").onclick=function(){
      $("tulis").hidden=false;$("treeBtn").setAttribute("aria-expanded","true");
      $("fUcapan").focus({preventScroll:true});
      $("tulis").scrollIntoView({block:"center",behavior:tenang?"auto":"smooth"});
    };
    $("tBatal").onclick=function(){$("tulis").hidden=true;$("treeBtn").setAttribute("aria-expanded","false");$("treeBtn").focus()};
    $("tulis").onsubmit=function(e){
      e.preventDefault();
      if(sibuk)return;
      var rapi=function(i){return $(i).value.replace(/\s+/g," ").trim()},u=rapi("fUcapan"),n=rapi("fNama");
      terkirim=false;
      salah=!u?"kosong":/https?:|www\.|[a-z0-9-]\.(com|net|org|id|io|co|me|ly|gg|xyz|info|site|link|app|dev|tv|biz|online|shop)\b|(\d[\s().-]*){9}/i.test(u+" "+n)?"tautan":"";
      if(salah){words();$("fUcapan").focus();return}
      sibuk=true;$("tKirim").disabled=true;words();
      kirim({nama:n,ucapan:u}).then(function(){
        terkirim=true;$("fUcapan").value="";
        var s=SPOTS[count%SPOTS.length],svg=document.createElementNS("http://www.w3.org/2000/svg","g");
        svg.innerHTML=ball([s[0],s[1],["y","p","r"][count%3]],"new");$("baru").appendChild(svg);count++;
        /* Ucapannya sendiri langsung masuk dari kanan, tidak menunggu putaran berikutnya */
        var tampil=function(b){x=tenang?0:lihat.clientWidth*.45;pakai(b)};
        return ambil().then(tampil,function(){tampil([{id:"sendiri"+count,nama:n,ucapan:u}].concat(isi))});
      },function(g){salah=L().err[g.message]?g.message:"gagal"}).then(function(){sibuk=false;$("tKirim").disabled=false;words()});
    };
    susun();muat();requestAnimationFrame(jalan);
  }
  new MutationObserver(words).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});
  words();
})();
