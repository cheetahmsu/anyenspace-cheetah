/* Một hàng nút trên cùng cho cả ba vùng 3D (12/12/2026, người dùng dặn theo ảnh iPhone và góp ý trên ảnh xem trước):
   "Gom các nút hoạt động, nhật ký vào menu rồi gom tất cả các nút thành một hàng ở trên cùng thôi", bản đứng và bản ngang như nhau.
   "Ngoài những nút chính ra, sẽ có các nút: bản đồ (có thể lựa chọn đến ngay lập tức hoặc đi đến, riêng Vịnh Yên có thêm đi theo lịch trình),
    các hoạt động (đến lập tức và làm hoạt động), các nghi thức, và các phần khác như nhật ký, trang phục…"
   "…cộng thêm nút chọn vị trí camera … thêm nút chụp ảnh để biến mất tất cả và chỉ chỉnh camera được góc đẹp nhất để chụp hình",
   "nút chụp ảnh nằm bên trong nút chọn camera nhé, không làm nút riêng".
   Hàng trên cùng: [buổi · mưa · âm thanh của vùng] · 🗺 Bản đồ · 🧭 Hoạt động · 🪷 Nghi thức · 🎥 Camera · ☰ Khác · 🏠.
   ✨ Đồ họa đẹp ở lại hàng trên cùng; trên điện thoại dọc mười nút chia đều chiều ngang.
   Mỗi nút giữa mở một bảng chung (#mhPanel) có năm thẻ để chuyển qua lại. Cột nút bên phải, nút 📔 Nhật ký, ⓘ, nơi về (🏡/🏝)
   và hàng điều khiển du thuyền thứ hai được ẩn; các mục trong bảng bấm hộ nút gốc (vẫn còn trong trang) nên điều kiện và hành động cũ giữ nguyên.
   Chế độ chụp ảnh (trong 🎥 Camera): ẩn mọi nút và chữ, chỉ còn cảnh 3D để vuốt chỉnh góc; dưới cùng có nút 📷 Chụp và ✕ Thoát (hoặc phím Esc).
   Tắt cả tính năng: thêm ?motHang=0 vào địa chỉ. */
(function(){
  if(/[?&]motHang=0\b/.test(location.search))return;
  const d=document,B=()=>d.body;
  const css=d.createElement('style');css.textContent=
    'html.mh-on body.immersive #zenToolbar#zenToolbar{display:none!important}'
    +'html.mh-on #zenJournalOpen#zenJournalOpen,html.mh-on #anyenPhotoBtn#anyenPhotoBtn,html.mh-on #yenInfoBtn#yenInfoBtn,html.mh-on body.immersive #homeBtn#homeBtn,html.mh-on body.immersive #forestMapOpen#forestMapOpen,html.mh-on .yt-pills [data-sk="map"]{display:none!important}'
    +'html.mh-on #bayHUD > .bay-row:first-child{display:none!important}'
    +'html.mh-on #snowBox .sn-rail{display:none!important}html.mh-on #snowBox .sn-sheet{right:calc(12px + env(safe-area-inset-right))}'
    +'html.mh-on #snowBox .sn-top button.mh-old{display:none!important}'
    /* 12/12 (người dùng dặn): ✨ Đồ họa đẹp về lại hàng trên cùng, mọi nút trong hàng cách đều nhau */
    +'html.mh-on body.immersive #immersiveHUD .yt-pills{display:contents!important}html.mh-on body.immersive #immersiveHUD .immersive-top{gap:8px!important;justify-content:flex-end!important}html.mh-on body.immersive #immersiveHUD .immersive-name{margin-right:auto}html.mh-on #snowBox .sn-top{gap:8px}html.mh-on #immersiveHUD .immersive-top .yt-lb,html.mh-on #snowBox .sn-top .sn-lb{display:none!important}'/* mười nút chỉ còn biểu tượng ở mọi cỡ màn, tên nút vẫn có khi giữ hoặc rê chuột (title) */
    /* màn hẹp: chín nút tròn vừa một hàng, tên vùng xuống dòng nhỏ dưới hàng */
    +'@media(max-width:560px){html.mh-on body.immersive #immersiveHUD .immersive-top .immersive-name,html.mh-on #snowBox .sn-top strong{position:fixed;left:calc(12px + env(safe-area-inset-left,0px));top:calc(env(safe-area-inset-top,0px) + 48px);font-size:17px!important;line-height:1.2;opacity:.95;pointer-events:none;margin:0!important}'
    +'html.mh-on body.immersive #immersiveHUD .immersive-top{gap:3px!important;justify-content:space-between!important}html.mh-on #immersiveHUD .yt-pill,html.mh-on body.immersive #exit3D{flex:1 1 0!important;max-width:40px!important;padding:7px 0!important;min-width:0!important;min-height:34px!important;font-size:15px!important}'
    +'html.mh-on #snowBox .sn-top{gap:3px!important;justify-content:space-between}html.mh-on #snowBox .sn-top button{flex:1 1 0!important;max-width:40px!important;padding:7px 0!important;min-width:0!important;min-height:34px!important;font-size:15px!important}html.mh-on #snowBox .sn-top .sn-sp{display:none}'
    +'html.mh-on #mhPlace{top:calc(env(safe-area-inset-top,0px) + 74px)!important;left:calc(24px + env(safe-area-inset-left,0px))!important}}'
    /* 12/12 (người dùng dặn): "Các bảng thông báo trong các hoạt động cũng làm thành 1 dòng luôn nhé, ngắn gọn".
       Thanh trạng thái hoạt động (thuyền hồ sen) và các dòng nhắc (Rừng Yên, trong nhà, Vịnh Yên, Xứ Yên) chỉ một dòng, nằm dưới tên vùng và nhãn nơi đang đứng. */
    +'html.mh-on #boatHud{top:auto!important;bottom:calc(env(safe-area-inset-bottom,0px) + 18px)!important;font-size:12.5px!important;max-width:calc(100vw - 16px);padding:4px 6px 4px 12px!important;gap:6px!important;white-space:nowrap;border-radius:999px!important}html.mh-on #boatHudLabel{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;min-width:0}html.mh-on #boatHud button{padding:5px 9px!important;border-radius:999px!important}'
    +'html.mh-on body:has(#boatHud:not([hidden])) #zenHint{display:none!important}'
    +'html.mh-on #zenHint,html.mh-on #snowBox .sn-cap{top:calc(env(safe-area-inset-top,0px) + 94px)!important}html.mh-on body.immersive.yen-bay #bayCapBox{top:calc(env(safe-area-inset-top,0px) + 94px)!important;bottom:auto!important}'
    /* 12/12 (người dùng dặn): "Các bảng hướng dẫn để lên cao nhé để còn thấy được nhân vật và hoạt động": bảng hướng dẫn hoạt động đứng ngay dưới dòng trạng thái, cao tối đa gần nửa màn hình */
    +'html.mh-on #flowerSheet,html.mh-on #bouquetBox,html.mh-on #cdPanel,html.mh-on #shellPanel,html.mh-on .yen-hint,html.mh-on #snowBox .sn-wish,html.mh-on #snowBox .sn-pan,html.mh-on #snowBox .sn-wait{top:calc(env(safe-area-inset-top,0px) + 134px)!important;bottom:auto!important;max-height:min(46dvh,calc(100dvh - 150px))!important;overflow:auto!important}'
    +'html.mh-on .yen-hint{transform:translate(-50%,0)!important}'
    /* tên nơi đang đứng (Hồ Sen, Hồ Sắc…, điểm tàu đang ở, khu của Xứ Yên): một dòng chữ nhỏ dưới tên vùng, bỏ viên nút giữa màn hình */
    +'html.mh-on #anyenCurrentLake{display:none!important}'
    +'html.mh-on #zenHint,html.mh-on .rm-hint,html.mh-on #snowBox .sn-cap,html.mh-on .bay-caption{white-space:nowrap!important;overflow:hidden!important;text-overflow:ellipsis!important;max-width:calc(100vw - 24px)!important;box-sizing:border-box}'
    +'@media(max-width:560px){html.mh-on #boatHud .bh-lb{display:none}}'
    +'#mhPlace{position:fixed;z-index:60;left:calc(12px + env(safe-area-inset-left,0px));top:calc(env(safe-area-inset-top,0px) + 50px);font-size:13px;font-family:Cambria,"Noto Serif",Georgia,serif;line-height:1.2;color:#f5e6c9;opacity:.85;text-shadow:0 1px 3px #0b2824;pointer-events:none;white-space:nowrap;display:none}'
    +'html.mh-on body.immersive.yen-bay:not(.bay-island):not(.bay-clean):not(.bay-photo-open):not(.bay-map-open):not(.bay-outfit-open) #mhPlace.has,html.mh-on body.immersive:not(.yen-bay):not(.room-open) #mhPlace.has,html.mh-on #snowBox:not(.sn-kota) #mhPlace.has{display:block}#snowBox #mhPlace{position:absolute}'
    +'.mh-btn.on{background:#6f6544ee!important;border-color:#e0c48a!important}'
    +'#mhPanel{position:fixed;z-index:400;left:50%;top:calc(env(safe-area-inset-top,0px) + 64px);transform:translateX(-50%);width:min(580px,calc(100vw - 16px));max-height:calc(100dvh - 84px - env(safe-area-inset-top,0px) - env(safe-area-inset-bottom,0px));display:flex;flex-direction:column;box-sizing:border-box;background:#0b2d28;border:1px solid #c8a96a88;border-radius:18px;color:#f3e7cc;box-shadow:0 18px 50px #0009;font:14px/1.4 system-ui,sans-serif;touch-action:pan-y}'
    +'#mhPanel[hidden]{display:none}#mhPanel.snow{position:absolute;background:#0b1424;border-color:#d6b87866}'
    +'#mhPanel .mh-tabs{display:flex;gap:2px;padding:8px 6px 0;align-items:center}#mhPanel .mh-tabs button{flex:1;min-width:0;background:transparent;color:#f3e7cc;border:1px solid transparent;border-radius:12px 12px 0 0;padding:9px 2px;font:inherit;font-size:12.5px;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:1px;line-height:1.15}'
    +'#mhPanel .mh-tabs button i{font-style:normal;font-size:21px}#mhPanel .mh-tabs button.on{background:#1b4332;border-color:#c8a96a77;border-bottom-color:transparent;color:#f5deb1;font-weight:600}#mhPanel.snow .mh-tabs button.on{background:#16233a}'
    +'#mhPanel .mh-tabs .mh-x{flex:0 0 auto;border:1px solid #c8a96a77;border-radius:999px;padding:6px 10px;align-self:center;margin-left:2px}'
    +'#mhPanel .mh-body{overflow:auto;padding:10px 12px 12px;border-top:1px solid #c8a96a55}'
    +'#mhPanel .mh-sec{margin:0 0 12px}#mhPanel .mh-sec>b{display:block;font-size:12px;letter-spacing:.06em;text-transform:uppercase;color:#d8c08a;margin:2px 2px 6px;font-weight:600}'
    +'#mhPanel .mh-grid{display:grid;grid-template-columns:1fr 1fr;gap:8px}@media(min-width:700px){#mhPanel .mh-grid{grid-template-columns:1fr 1fr 1fr}}'
    +'#mhPanel .mh-grid button,#mhPanel .mh-row button{display:flex;align-items:center;gap:8px;text-align:left;background:#1b4332;color:#f5f1e6;border:1px solid #c8a96a77;border-radius:12px;padding:9px 10px;min-height:44px;font:inherit;cursor:pointer}'
    +'#mhPanel.snow .mh-grid button,#mhPanel.snow .mh-row button{background:#16233a;border-color:#d6b87866}#mhPanel .mh-grid button.big{grid-column:1/-1;justify-content:center;background:#6f6544;font-weight:600}'
    +'#mhPanel .mh-i{flex:0 0 auto;font-size:18px;line-height:1;display:inline-flex}#mhPanel .mh-i svg{width:20px;height:20px}'
    +'#mhPanel .mh-list{display:flex;flex-direction:column;gap:6px}#mhPanel .mh-row{display:flex;align-items:center;gap:6px}#mhPanel .mh-row>span{flex:1;min-width:0}#mhPanel .mh-row button{min-height:38px;padding:6px 10px;font-size:13px;white-space:nowrap}'
    +'#mhPanel .mh-sub{display:flex;gap:6px;margin:0 0 10px;flex-wrap:wrap}#mhPanel .mh-sub button{flex:1;background:transparent;color:#f3e7cc;border:1px solid #c8a96a77;border-radius:999px;padding:7px 10px;font:inherit;font-size:13px;cursor:pointer;white-space:nowrap}#mhPanel .mh-sub button.on{background:#6f6544;color:#fff3d6;border-color:#e0c48a;font-weight:600}#mhPanel .mh-pane[hidden]{display:none}#mhPanel canvas.mh-map{display:block;width:100%;height:auto;border-radius:12px;border:1px solid #c8a96a55;cursor:pointer;background:#0b2824}#mhPanel .mh-note{font-size:12.5px;opacity:.8;margin:0 2px 8px}'
    /* chế độ chụp ảnh: chỉ còn cảnh 3D và hai nút nhỏ */
    +'html.mh-shot body *{visibility:hidden!important}html.mh-shot .mh-main,html.mh-shot #mhShot,html.mh-shot #mhShot *{visibility:visible!important}'
    +'#mhShot{position:fixed;z-index:400;left:50%;transform:translateX(-50%);bottom:calc(env(safe-area-inset-bottom,0px) + 18px);display:none;gap:14px;align-items:center}html.mh-shot #mhShot{display:flex}'
    +'#mhShot button{border:1px solid #f3e7cc99;background:#0b2d2899;color:#f5e6c9;border-radius:999px;font:600 14px system-ui,sans-serif;padding:10px 16px;min-height:44px;cursor:pointer;backdrop-filter:blur(4px)}#mhShot .shoot{width:64px;height:64px;padding:0;font-size:26px;background:#f3e7cccc;color:#0b2824}'
    +'#mhPhoto{position:absolute;inset:0;z-index:420;background:#0b1424e6;display:flex;align-items:center;justify-content:center;padding:16px;box-sizing:border-box}#mhPhoto>div{max-width:min(720px,100%);display:flex;flex-direction:column;gap:12px;align-items:center}#mhPhoto img{max-width:100%;max-height:70dvh;border-radius:14px;box-shadow:0 10px 40px #000a}#mhPhoto .row{display:flex;gap:8px;flex-wrap:wrap;justify-content:center}#mhPhoto .row a,#mhPhoto .row button{border:1px solid #d6b87899;background:#16233a;color:#f5e6c9;border-radius:999px;padding:10px 14px;font:600 14px system-ui,sans-serif;text-decoration:none;cursor:pointer}#mhPhoto .row [hidden]{display:none}'+'#mhShotTip{position:fixed;z-index:400;left:50%;transform:translateX(-50%);top:calc(env(safe-area-inset-top,0px) + 14px);background:#0b2d28aa;color:#f5e6c9;border-radius:999px;padding:6px 12px;font:13px system-ui,sans-serif;display:none;transition:opacity 1s}html.mh-shot #mhShotTip{display:block;visibility:visible!important}';
  d.head.appendChild(css);

  const shown=b=>b&&!b.hidden&&getComputedStyle(b).display!=='none';
  const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  function face(b){const sm=b.querySelector('small');if(sm){const c=b.cloneNode(true);c.querySelectorAll('small').forEach(x=>x.remove());return [c.innerHTML.trim(),sm.textContent.trim()]}
    const ic=b.querySelector('.yt-ic,.bay-st-ico');if(ic)return [esc(ic.textContent),(b.querySelector('.yt-lb')||b.querySelector('.bay-st-text'))?.textContent.trim()||b.title];
    const sp=b.querySelector('span');if(sp){const t=b.textContent.replace(sp.textContent,'').trim();return [esc(t),sp.textContent.trim()]}
    const t=b.textContent.trim(),m=t.match(/^(\S+)\s+(.+)$/);if(m&&!/[A-Za-zÀ-ỹ]/.test(m[1]))return [esc(m[1]),m[2]];return [esc(t),b.getAttribute('aria-label')||b.title||'']}
  const btn=(ic,lb,f,keep)=>{const p=d.createElement('button');p.type='button';p.innerHTML='<span class="mh-i">'+ic+'</span><span>'+esc(lb)+'</span>';p.addEventListener('click',e=>{e.stopPropagation();if(!keep)closePanel();f()});return p};
  const proxy=(o,lb,ic,keep)=>{if(!o)return null;const [i,l]=face(o);return btn(ic||i,lb||l,()=>o.click(),keep)};
  function sec(title,items,note){items=items.filter(Boolean);if(!items.length)return null;const s=d.createElement('div');s.className='mh-sec';s.innerHTML=(title?'<b>'+esc(title)+'</b>':'')+(note?'<p class="mh-note">'+esc(note)+'</p>':'');const g=d.createElement('div');g.className='mh-grid';items.forEach(x=>g.appendChild(x));s.appendChild(g);return s}
  function places(title,rows){if(!rows.length)return null;const s=d.createElement('div');s.className='mh-sec';s.innerHTML='<b>'+esc(title)+'</b>';const L=d.createElement('div');L.className='mh-list';
    for(const [ic,name,acts] of rows){const r=d.createElement('div');r.className='mh-row';r.innerHTML='<span>'+esc(ic)+' '+esc(name)+'</span>';for(const [lb,f] of acts){const b=d.createElement('button');b.type='button';b.textContent=lb;b.addEventListener('click',e=>{e.stopPropagation();closePanel();f()});r.appendChild(b)}L.appendChild(r)}
    s.appendChild(L);return s}

  const where=()=>{const sb=d.getElementById('snowBox');if(sb&&!sb.hidden&&getComputedStyle(sb).display!=='none')return 'snow';const b=B().classList;if(!b.contains('immersive'))return '';if(b.contains('yen-bay'))return b.contains('bay-island')?'island':'bay';return 'forest'};
  const closeZen=()=>{B().className=B().className.replace(/\bzen-sheet-\S+/g,'').trim()};
  const zb=k=>{const b=d.querySelector('#zenToolbar [data-zen="'+k+'"]');return shown(b)?b:null};
  const um=k=>d.querySelector('#zenUnifiedMenu [data-zen-action="'+k+'"]');
  const rl=k=>{const b=d.querySelector('#snowBox .sn-rail button[data-rl="'+k+'"]');return b&&shown(b)?b:null};
  const snowTop=ic=>[...d.querySelectorAll('#snowBox .sn-top button')].find(b=>!b.classList.contains('mh-btn')&&b.textContent.includes(ic));
  const hud=k=>{const b=d.querySelector('#bayHUD [data-bay="'+k+'"]');return b&&!b.hidden?b:null};

  // Xứ Yên: danh sách hoạt động lấy từ bảng ✦ Hoạt động (mở ẩn rồi đóng), chạm một mục là bấm hộ đúng mục đó: tới nơi và làm
  function snowActs(){const box=d.getElementById('snowBox'),actB=box&&box.querySelector('.sn-rail button[data-rl="act"]'),sh=box&&box.querySelector('.sn-sheet');if(!actB||!sh)return [];
    actB.click();const out=[...sh.querySelectorAll('.sn-gr')].map(g=>[g.textContent.trim(),[...(g.nextElementSibling?.querySelectorAll('button[data-ac]')||[])].map(b=>{const c=b.cloneNode(true),ic=c.querySelector('span')?.textContent||'';c.querySelector('span')?.remove();const em=c.querySelector('em');const lb=c.textContent.replace(em?em.textContent:'','').trim();return em?null:[b.dataset.ac,ic,lb]}).filter(Boolean)]);
    sh.querySelector('[data-rl="x"]')?.click();sh.hidden=true;
    const run=ac=>()=>{actB.click();sh.querySelector('button[data-ac="'+ac+'"]')?.click();if(!sh.hidden){sh.querySelector('[data-rl="x"]')?.click();sh.hidden=true}};
    return out.map(([g,list])=>[g,list.map(([ac,ic,lb])=>[ac,ic,lb,run(ac)])])}

  // ---- chế độ chụp ảnh ----
  const shot=d.createElement('div');shot.id='mhShot';shot.innerHTML='<button type="button" class="out">✕ Thoát</button><button type="button" class="shoot" aria-label="Chụp ảnh">📷</button>';
  const shotTip=d.createElement('div');shotTip.id='mhShotTip';shotTip.textContent='Vuốt để chỉnh góc, chụm hai ngón để lại gần hoặc ra xa';
  ['pointerdown','pointerup','touchstart'].forEach(ev=>shot.addEventListener(ev,e=>e.stopPropagation(),{passive:true}));
  function tagMain(){let best=null,a=0;for(const c of d.querySelectorAll('canvas[data-engine],#snowCanvas')){const r=c.getBoundingClientRect();if(r.width*r.height>a&&shown(c)){a=r.width*r.height;best=c}}d.querySelectorAll('.mh-main').forEach(c=>c.classList.remove('mh-main'));if(best)best.classList.add('mh-main')}
  function shotOn(){closePanel();closeZen();tagMain();d.documentElement.classList.add('mh-shot');shotTip.style.opacity=1;setTimeout(()=>shotTip.style.opacity=0,3500)}
  function shotOff(){d.documentElement.classList.remove('mh-shot')}
  function shoot(){const w=where();if(w==='snow'){const url=window.__snowShot&&window.__snowShot();shotOff();if(url)preview(url);return}shotOff();setTimeout(()=>{if(w==='bay'){hud('photo')?.click();return}const z=d.querySelector('#zenToolbar [data-zen="photo"]');if(z)z.click();else window.dispatchEvent(new Event('anyen-photo'))},60)}
  /* Xứ Yên: xem ảnh vừa chụp, tải về hoặc chia sẻ */
  function preview(url){const v=d.createElement('div');v.id='mhPhoto';v.innerHTML='<div><img alt="Ảnh vừa chụp ở Xứ Yên"><div class="row"><a class="dl" download="xu-yen.jpg">⬇ Tải ảnh</a><button type="button" class="sh">↗ Chia sẻ</button><button type="button" class="again">📷 Chụp lại</button><button type="button" class="x">✕ Đóng</button></div></div>';
    v.querySelector('img').src=url;v.querySelector('.dl').href=url;['pointerdown','pointerup','touchstart','click'].forEach(ev=>v.addEventListener(ev,e=>e.stopPropagation()));
    const sh=v.querySelector('.sh');if(!navigator.share)sh.hidden=true;sh.onclick=async()=>{try{const b=await (await fetch(url)).blob();const f=new File([b],'xu-yen.jpg',{type:'image/jpeg'});if(navigator.canShare&&navigator.canShare({files:[f]}))await navigator.share({files:[f],title:'Xứ Yên · Làng Yên'});else await navigator.share({title:'Xứ Yên · Làng Yên',url:location.href})}catch(e){}};
    v.querySelector('.x').onclick=()=>v.remove();v.querySelector('.again').onclick=()=>{v.remove();shotOn()};(d.getElementById('snowBox')||B()).appendChild(v)}
  shot.querySelector('.out').onclick=e=>{e.stopPropagation();shotOff()};shot.querySelector('.shoot').onclick=e=>{e.stopPropagation();shoot()};

  const TABS=[['map','🗺','Bản đồ'],['act','🧭','Hoạt động'],['rit','🪷','Nghi thức'],['cam','🎥','Camera'],['more','☰','Khác']];
  function fill(tab,body){const w=where();const add=x=>{if(x)body.appendChild(x)};
    let paneMap=null;
    if(tab==='map'){/* người dùng chốt: nút Bản đồ mở các thẻ con: Bản đồ (chạm là đến ngay) · Điểm đến (danh sách, Đi tới hoặc Đến ngay) · Đi theo lịch trình (chỉ Vịnh Yên) */
      const subs=[['diem','📍 Điểm đến']];if(w==='bay'||w==='island')subs.push(['lich','🧭 Lịch trình']);subs.push(['ban','🗺 Bản đồ']);/* 12/12 (người dùng dặn): Điểm đến đứng đầu và mở sẵn; Vịnh Yên: Điểm đến, Lịch trình, rồi Bản đồ */
      const bar=d.createElement('div');bar.className='mh-sub';const panes={};
      for(const [k,l] of subs){const b=d.createElement('button');b.type='button';b.textContent=l;b.dataset.sub=k;bar.appendChild(b);const pn=d.createElement('div');pn.className='mh-pane';pn.dataset.sub=k;panes[k]=pn}
      const show=k=>{subMap=k;for(const b of bar.children)b.classList.toggle('on',b.dataset.sub===k);for(const x in panes)panes[x].hidden=x!==k};
      bar.addEventListener('click',e=>{const b=e.target.closest('[data-sub]');if(b){e.stopPropagation();show(b.dataset.sub)}});
      body.appendChild(bar);for(const k in panes)body.appendChild(panes[k]);paneMap=panes.ban;
      const P=(k,x)=>{if(x)panes[k].appendChild(x)};
      if(w==='forest'&&window.__forestMap){P('diem',places('Chọn nơi muốn đến',window.__forestMap.places().map(([ic,n],i)=>[ic,n,[['🚶 Đi tới',()=>window.__forestMap.go(i,false)],['✨ Đến ngay',()=>window.__forestMap.go(i,true)]]])))}
      else if(w==='bay'||w==='island'){const L=window.__bayList?window.__bayList():{lm:[],tours:[]},N=window.__bayNav||{};
        P('lich',sec('Du thuyền',[btn('⛵','Dạo ngắm vịnh',()=>window.__bayTrip&&window.__bayTrip('cruise')),proxy(hud('pause')),proxy(hud('fast'))]));
        P('lich',places('Chọn lịch trình',L.tours.map(([id,n])=>['🧭',n,[['▶ Bắt đầu',()=>N.tour&&N.tour(id)]]])));
        const td=d.getElementById('homeBtn');
        P('diem',places('Chọn nơi muốn đến',[...(td?[['🏝','Đảo Yên của bạn',[['⛵ Đi tới',()=>hud('tudao')?.click()],['✨ Đến ngay',()=>td.click()]]]]:[]),...L.lm.map(([id,n])=>['📍',n,[['⛵ Đi tới',()=>N.sail&&N.sail(id)],['✨ Đến ngay',()=>N.warp&&N.warp(id)]]])]))}
      else if(w==='snow'&&window.__snowZones){P('diem',places('Chọn nơi muốn đến',window.__snowZones.list().map(([ic,n],i)=>[ic,n,[['🚶 Đi tới',()=>window.__snowZones.go(i,false)],['✨ Đến ngay',()=>window.__snowZones.go(i,true)]]])));P('diem',sec('',[proxy(rl('fair'),'Tới Hội chợ Giáng sinh')]))}
      show(panes[subMap]?subMap:'diem')}
    if(tab==='map'){/* bản đồ thật vẽ ngay dưới danh sách điểm đến (người dùng góp ý trên ảnh), tự cập nhật vị trí của bạn; chạm vào để mở bản đồ lớn */
      const src=w==='forest'?window.__forestMap&&window.__forestMap.cv:(w==='bay'||w==='island')?window.__bayMapCv:w==='snow'?window.__snowZones&&window.__snowZones.cv:null;
      if(src){const s2=d.createElement('div');s2.className='mh-sec';s2.innerHTML='<b>Chạm vào bản đồ để đến ngay</b>';const c=d.createElement('canvas');c.className='mh-map';c.setAttribute('aria-label','Bản đồ, chạm vào một chỗ để đến ngay');s2.appendChild(c);(paneMap||body).appendChild(s2);
        const draw=()=>{try{const o=src();if(!o||!o.width)return;if(c.width!==o.width){c.width=o.width;c.height=o.height}c.getContext('2d').drawImage(o,0,0)}catch(e){}};draw();
        clearInterval(mapTimer);mapTimer=setInterval(()=>{if(!panel||panel.hidden||cur!=='map'||!c.isConnected){clearInterval(mapTimer);return}draw()},1000);
        const tap=w==='forest'?window.__forestMap.tap:w==='snow'?window.__snowZones.tap:window.__bayMapTap;
        c.addEventListener('click',e=>{e.stopPropagation();const r=c.getBoundingClientRect();const u=(e.clientX-r.left)/r.width,v=(e.clientY-r.top)/r.height;closePanel();if(tap)tap(u,v)});
        }}
    if(tab==='act'){
      if(w==='snow'){const rk=g=>/Kết nối/i.test(g)?0:/Dạo chơi/i.test(g)?1:/bình an/i.test(g)?2:3;/* người dùng dặn: Kết nối lên trước, rồi Dạo chơi, rồi Tìm bình an */for(const [g,list] of snowActs().sort((a,b)=>rk(a[0])-rk(b[0]))){const items=list.filter(x=>x[0]!=='0,0').map(([,ic,lb,f])=>btn(esc(ic),lb,f));const s=sec(g,items);if(s)add(s)}add(sec('Cùng mọi người',[proxy(rl('gest'))]))}
      else{const order=w==='bay'?['slide','kayak','sit','bell','gestures','boat']:['sit','medwalk','shell','cairn','coin','gestures','boat'];
        const lab={slide:['Neo tàu rồi bơi','🏊'],kayak:['Neo tàu rồi chèo kayak','🛶']};
        add(sec(w==='bay'?'Trên du thuyền':w==='island'?'Trên Đảo Yên':'Tại chỗ',order.map(k=>{const b=zb(k)||(w==='bay'&&k==='bell'?d.querySelector('#zenToolbar [data-zen="bell"]'):null);return lab[k]&&b?proxy(b,lab[k][0],lab[k][1]):proxy(b)})));
        if(w==='forest'&&window.__forest&&window.__forest.boat)add(sec('Dạo chơi',[btn('🚣','Đi thuyền ngắm hồ sen',()=>window.__forest.boat())],'Tới ngay Bến Sen, lên thuyền dạo một vòng hồ sen rồi về bến.'));
        if(w==='island'&&window.__bay&&window.__bay.tdTap){const T=k=>()=>window.__bay.tdTap(k);add(sec('Vào nhà và ngắm cảnh',[btn('🧘','Vào Nhà Thiền',T('med')),btn('🏡','Vào nhà nghỉ trên đảo',T('house')),btn('🪜','Lên chòi ngắm cảnh',T('gaz'))]))}
        if(w==='forest'){const rp=k=>d.querySelector('#zenRitualPanel [data-ritual="'+k+'"]');add(sec('Dâng lên tượng Phật',[proxy(rp('offer-flowers'),'Dâng bó hoa tượng Phật'),proxy(rp('kathina'),'Dâng y Phật')],'Đi tới tượng Phật trên đồi và làm nghi thức cùng mọi người.'))}
        if(w==='forest'&&window.__forest&&window.__forest.houses)add(sec('Đến ngay và vào nhà',window.__forest.houses().map(([id,ic,n])=>btn(esc(ic),n,()=>{if(!window.__forest.house(id))window.__forest.goHouse(id)})),'Chạm là tới ngay cửa và vào trong để bắt đầu.'))}}
    if(tab==='rit'){
      if(w==='snow'){const all=snowActs().flatMap(x=>x[1]);const inc=all.find(x=>x[0]==='0,0'),R=k=>()=>window.__snowRit&&window.__snowRit(k);/* 12/12 (người dùng dặn): Chùa Tuyết Yên có đủ 4 nghi thức như Nhà Thiền ở Đảo Yên */
        add(sec('Nghi thức ở Chùa Tuyết Yên',[btn('🥣','Thỉnh chuông',R('chuong')),btn('🪔','Dâng hương',R('huong')),btn('🪷','Dâng hoa sen',R('sen')),btn('🕯','Dâng đèn',R('den')),inc?btn('🧘','Ngồi thiền trước tượng Phật',inc[3]):null],'Chạm là lên chùa trên núi, ngồi xuống bồ đoàn và làm nghi thức trước tượng Phật.'))}
      else{const rp=k=>d.querySelector('#zenRitualPanel [data-ritual="'+k+'"]'),forest=w==='forest';
        if(forest)add(sec('Nghi thức',[proxy(zb('bell')),...['offer-flowers','kathina','incense','flower','candle'].map(k=>proxy(rp(k)))]));
        else if(w==='bay')add(sec('Nghi thức',[proxy(d.getElementById('homeBtn'),'Lên Đảo Yên','🏝')],'Các nghi thức có khi bạn lên Đảo Yên. Trên du thuyền, Thỉnh chuông nằm ở thẻ Hoạt động.'));
        else{const T=l=>()=>window.__thienRit&&window.__thienRit(l);add(sec('Nghi thức ở Nhà Thiền',[btn('🥣','Thỉnh chuông',T('Thỉnh chuông')),btn('🪔','Dâng hương',T('Dâng hương')),btn('🪷','Dâng hoa sen',T('Dâng hoa sen')),btn('🕯','Dâng đèn',T('Dâng đèn')),btn('🧘','Ngồi thiền trước bàn thờ',T('Ngồi thiền'))],'Chạm là vào Nhà Thiền và làm nghi thức trước bàn thờ Phật.'))}}}
    if(tab==='cam'){
      add(sec('',[btn('📷','Chế độ chụp ảnh: ẩn hết nút, chỉnh góc rồi chụp',shotOn)].map(b=>(b.classList.add('big'),b))));
      if(w==='bay'){const N=window.__bayNav||{};add(sec('Góc nhìn trên du thuyền',[btn('🧍','Từ mũi tàu',()=>N.view&&N.view('bow')),btn('☀️','Từ boong tàu',()=>N.view&&N.view('sundeck')),btn('🛳','Ngắm tàu từ xa',()=>N.view&&N.view('far')),btn('⛰','Ngắm vịnh từ trên cao',()=>N.view&&N.view('sky'))],'Ở mọi góc bạn vẫn vuốt trái, phải để nhìn quanh.'))}
      else if(w==='snow'&&window.__snowGoc){const G=window.__snowGoc;add(sec('Góc nhìn',[btn('🧍','Sau lưng, nhìn gần',()=>G.far(false)),btn('🔭','Nhìn xa, thấy cả khung cảnh',()=>G.far(true))],'Vuốt để xoay quanh, chụm hai ngón để lại gần hoặc ra xa.'))}
      else{const zb2=k=>d.querySelector('#camZoomBox [data-z="'+k+'"]');add(sec('Góc nhìn',[proxy(zb2('in'),'Lại gần','＋',true),proxy(zb2('out'),'Ra xa, nhìn toàn cảnh','－',true),w==='island'?null:null],'Vuốt để xoay quanh. Bấm nhiều lần để lại gần hoặc ra xa thêm.'))}}
    if(tab==='more'){
      if(w==='snow'){add(sec('Của bạn',[proxy(rl('journal')),proxy(rl('outfit')),proxy(rl('bag'))]));add(sec('Cài đặt và khác',[proxy(d.getElementById('yenInfoBtn'),'Giới thiệu nơi này','ⓘ')]))}
      else{
        add(sec('Của bạn',[proxy(um('journal')),proxy(um('profile')),proxy(um('bag')),proxy(um('items'))]));
        add(sec('Cài đặt và khác',[proxy(um('people')),proxy(d.getElementById('homeBtn')),w==='bay'?proxy(hud('clean')):null,proxy(d.getElementById('yenInfoBtn'),'Giới thiệu nơi này','ⓘ')]))}}
    if(!body.children.length)body.innerHTML='<p class="mh-note">Ở chỗ này chưa có mục nào.</p>'}

  let panel=null,cur=null,mapTimer=0,subMap='diem';
  function closePanel(){if(panel)panel.hidden=true;cur=null;d.querySelectorAll('.mh-btn').forEach(b=>b.classList.remove('on'))}
  function openPanel(tab){const w=where();if(!w)return;if(cur===tab&&panel&&!panel.hidden){closePanel();return}if(!panel||panel.hidden)subMap='diem';closeZen();
    if(!panel){panel=d.createElement('section');panel.id='mhPanel';panel.setAttribute('role','dialog');['pointerdown','pointerup','touchstart','wheel','keydown','click'].forEach(ev=>panel.addEventListener(ev,e=>e.stopPropagation(),{passive:ev!=='click'}))}
    const host=w==='snow'?d.getElementById('snowBox'):B();if(panel.parentNode!==host)host.appendChild(panel);panel.classList.toggle('snow',w==='snow');
    panel.innerHTML='<div class="mh-tabs" role="tablist">'+TABS.map(([k,i,l])=>'<button type="button" role="tab" data-t="'+k+'" aria-selected="'+(k===tab)+'" aria-label="'+l+'" title="'+l+'"'+(k===tab?' class="on"':'')+'><i>'+i+'</i></button>').join('')+'<button type="button" class="mh-x" aria-label="Đóng">✕</button></div><div class="mh-body"></div>';
    panel.querySelector('.mh-x').onclick=()=>closePanel();panel.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{cur=null;openPanel(b.dataset.t)});
    fill(tab,panel.querySelector('.mh-body'));panel.hidden=false;cur=tab;d.querySelectorAll('.mh-btn').forEach(b=>b.classList.toggle('on',b.dataset.mh===tab))}
  /* dòng nhắc trong hoạt động: chỉ giữ câu đầu cho ngắn gọn (câu đầy đủ vẫn còn khi giữ hoặc rê chuột, title) */
  const shortTxt=t=>{const m=t.match(/^(.{6,}?[.!?…])\s+\S/);return m?m[1]:t};
  setInterval(()=>{if(!d.documentElement.classList.contains('mh-on'))return;for(const e of d.querySelectorAll('#zenHint,.rm-hint,#snowBox .sn-cap,.bay-caption')){if(e.children.length)continue;const t=e.textContent;if(!t||t===e.dataset.mhs)continue;const st=shortTxt(t);e.title=t;e.dataset.mhs=st;if(st!==t)e.textContent=st}},300);
  window.__motHang={open:openPanel,close:closePanel,shot:shotOn};

  function mkPills(make,before,parent){for(const [k,i,l] of TABS){const p=make(k,i,l);p.dataset.mh=k;p.classList.add('mh-btn');p.title=l;p.setAttribute('aria-label',l);
      p.addEventListener('pointerdown',e=>e.stopPropagation());p.addEventListener('click',e=>{e.stopPropagation();e.stopImmediatePropagation();openPanel(k)},true);before?before.before(p):parent.appendChild(p)}}
  function zenSetup(){const row=d.querySelector('.yt-pills');if(!row||d.querySelector('.yt-pill.mh-btn'))return;const ex=d.getElementById('exit3D');
    mkPills((k,i,l)=>{const p=d.createElement('button');p.type='button';p.className='yt-pill';p.dataset.sk='mh-'+k;p.innerHTML='<span class="yt-ic">'+i+'</span><span class="yt-lb"> '+l+'</span>';return p},ex&&ex.parentNode===row.parentNode?ex:null,row)}
  function snowSetup(){const top=d.querySelector('#snowBox .sn-top');if(!top||top.querySelector('.mh-btn'))return;const btns=[...top.querySelectorAll('button')];const home=btns[btns.length-1],ref=btns[0];[snowTop('🗺')].forEach(b=>b&&b.classList.add('mh-old'));{const a=top.querySelector('[data-sn="acts"]');if(a&&!a.querySelector('.sn-lb'))a.innerHTML='✦<span class="sn-lb"> Hoạt động</span>'}/* trong nhà: nút ✦ của nhà gọn thành biểu tượng trên điện thoại như các nút khác, không đè lên hàng nút */
    mkPills((k,i,l)=>{const p=d.createElement('button');p.type='button';p.className=ref?ref.className.replace(/\bon\b/,''):'';p.innerHTML='<span class="sn-ic">'+i+'</span><span class="sn-lb"> '+l+'</span>';return p},home,top)}
  const place=d.createElement('div');place.id='mhPlace';place.setAttribute('aria-live','polite');
  function tick(){const w=where();d.documentElement.classList.toggle('mh-on',!!w);if(!w){if(panel&&!panel.hidden)closePanel();shotOff()}
    zenSetup();if(w==='snow')snowSetup();let s='';if(w==='bay'){const t=d.querySelector('#bayHUD .bay-st-text');s=t?t.textContent.trim():''}else if(w==='forest'){const l=d.getElementById('anyenCurrentLake');s=l?l.textContent.trim():''}else if(w==='snow'&&window.__snowWhere)s=window.__snowWhere()||'';
    if(place.textContent!==s)place.textContent=s;if(s){const nm=d.querySelector(w==='snow'?'#snowBox .sn-top strong':'#immersiveHUD .immersive-name');if(nm){const r=nm.getBoundingClientRect(),o=place.offsetParent?place.offsetParent.getBoundingClientRect():{top:0,left:0};if(r.height){place.style.setProperty('top',Math.round(r.bottom-o.top+1)+'px','important');place.style.setProperty('left',Math.round(r.left-o.left)+'px','important')}}}/* dòng vị trí nằm ngay dưới tên vùng, thẳng lề với tên */place.classList.toggle('has',!!s);const ph=w==='snow'?d.getElementById('snowBox'):B();if(place.parentNode!==ph)ph.appendChild(place);
    for(const el of [shot,shotTip])if(!el.isConnected)B().appendChild(el)}
  function start(){tick();setInterval(tick,700);d.addEventListener('keydown',e=>{if(e.key!=='Escape')return;if(d.documentElement.classList.contains('mh-shot'))shotOff();else if(panel&&!panel.hidden)closePanel()});
    d.addEventListener('pointerdown',e=>{if(panel&&!panel.hidden&&!panel.contains(e.target)&&!e.target.closest('.mh-btn'))closePanel()})}
  if(d.readyState==='loading')d.addEventListener('DOMContentLoaded',start,{once:true});else start();
})();
