/* Một hàng nút trên cùng cho cả ba vùng 3D (12/12/2026, người dùng dặn theo ảnh iPhone):
   "Gom các nút hoạt động, nhật ký vào menu rồi gom tất cả các nút thành một hàng ở trên cùng thôi",
   bản đứng (điện thoại, app) và bản ngang (laptop, iPad, điện thoại nằm ngang) cùng một bố cục.
   - Rừng Yên, Vịnh Yên, Đảo Yên: ẩn cột nút bên phải (#zenToolbar), nút 📔 Nhật ký, nút 📸 cạnh Nhật ký, nút ⓘ, nút nơi về (🏡 Tư Gia / 🏝 Đảo Yên)
     và hàng điều khiển du thuyền thứ hai của Vịnh Yên. Thêm ☰ Menu vào hàng nút tròn trên đầu. Mở Menu thì thấy, ở đầu bảng:
     Hoạt động (đúng những nút hoạt động đang có ở chỗ đó), Du thuyền (Vịnh Yên), rồi Nơi về, Giới thiệu và các mục cũ của Menu (có Nhật ký).
   - Xứ Yên: ẩn cột bên phải (Hoạt động, Hội chợ, Tương tác, Trang phục, Nhật ký, Túi An Yên) và nút ⓘ, thêm ☰ Menu vào hàng trên đầu, mở ra bảng gồm các nút đó.
   Các mục trong Menu là bản sao bấm hộ nút gốc (nút gốc vẫn còn trong trang, chỉ ẩn), nên mọi điều kiện hiện/ẩn và hành động cũ giữ nguyên.
   Tắt cả tính năng: thêm ?motHang=0 vào địa chỉ. */
(function(){
  if(/[?&]motHang=0\b/.test(location.search))return;
  const d=document,B=()=>d.body;
  const css=d.createElement('style');css.textContent=
    'html.mh-on body.immersive #zenToolbar#zenToolbar{display:none!important}'
    +'html.mh-on #zenJournalOpen#zenJournalOpen,html.mh-on #anyenPhotoBtn#anyenPhotoBtn,html.mh-on #yenInfoBtn#yenInfoBtn,html.mh-on body.immersive #homeBtn#homeBtn{display:none!important}'
    +'html.mh-on #bayHUD > .bay-row:first-child{display:none!important}'
    +'html.mh-on #snowBox .sn-rail{display:none!important}html.mh-on #snowBox .sn-sheet{right:calc(12px + env(safe-area-inset-right))}'
    +'.mh-btn .yt-ic,.mh-btn .sn-ic{pointer-events:none}'
    +'#zenUnifiedMenu .mh-sec,#mhSnowMenu .mh-sec{margin:0 0 12px}#zenUnifiedMenu .mh-sec>b,#mhSnowMenu .mh-sec>b{display:block;font-size:12px;letter-spacing:.06em;text-transform:uppercase;color:#d8c08a;margin:2px 2px 6px;font-weight:600}'
    +'.mh-grid{display:grid;grid-template-columns:1fr 1fr;gap:8px}.mh-grid button{display:flex;align-items:center;gap:8px;text-align:left;background:#1b4332;color:#f5f1e6;border:1px solid #c8a96a77;border-radius:12px;padding:9px 10px;min-height:44px;font:inherit;font-size:14px;cursor:pointer}'
    +'.mh-grid button .mh-i{flex:0 0 auto;font-size:18px;line-height:1;display:inline-flex}.mh-grid button .mh-i svg{width:20px;height:20px}'
    +'@media(min-width:700px){.mh-grid{grid-template-columns:1fr 1fr 1fr}}'
    +'#mhPlace{position:fixed;z-index:60;left:calc(12px + env(safe-area-inset-left,0px));top:calc(env(safe-area-inset-top,0px) + 50px);font-size:12px;color:#f5e6c9;opacity:.85;text-shadow:0 1px 3px #0b2824;pointer-events:none;white-space:nowrap;display:none}'
    +'html.mh-on body.immersive.yen-bay:not(.bay-island):not(.bay-clean):not(.bay-photo-open):not(.bay-map-open):not(.bay-outfit-open) #mhPlace{display:block}'
    +'#mhSnowMenu{position:absolute;z-index:6;left:50%;top:calc(env(safe-area-inset-top,0px) + 62px);transform:translateX(-50%);width:min(440px,calc(100vw - 20px));max-height:calc(100% - 90px);overflow:auto;background:#0b1424f2;border:1px solid #d6b87866;border-radius:18px;padding:12px 14px;box-shadow:0 18px 50px #0008;color:#f3ead8;touch-action:pan-y}'
    +'#mhSnowMenu[hidden]{display:none}#mhSnowMenu .mh-head{display:flex;justify-content:space-between;align-items:center;margin-bottom:10px}#mhSnowMenu .mh-head strong{color:#f5deb1;font-weight:600}'
    +'#mhSnowMenu .mh-head button{background:transparent;color:#f3ead8;border:1px solid #d6b87866;border-radius:999px;padding:6px 12px;font:inherit;cursor:pointer}#mhSnowMenu .mh-grid button{background:#16233a;border-color:#d6b87866}';
  d.head.appendChild(css);

  const shown=b=>b&&!b.hidden&&getComputedStyle(b).display!=='none';
  const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  // biểu tượng + chữ của một nút gốc
  function face(b){const sm=b.querySelector('small');if(sm){const c=b.cloneNode(true);c.querySelectorAll('small').forEach(x=>x.remove());return [c.innerHTML.trim(),sm.textContent.trim()]}
    const sp=b.querySelector('span:not(.yt-ic):not(.bay-st-ico)');const ic=b.querySelector('.yt-ic,.bay-st-ico');
    if(ic){const lb=(b.querySelector('.yt-lb')||b.querySelector('.bay-st-text'))?.textContent.trim()||b.title;return [esc(ic.textContent),lb]}
    if(sp){const t=b.textContent.replace(sp.textContent,'').trim();return [esc(t),sp.textContent.trim()]}
    return [esc(b.textContent.trim()),b.getAttribute('aria-label')||b.title||'']}
  function proxy(orig,before,lb,ic){const [i,l]=face(orig);const p=d.createElement('button');p.type='button';p.innerHTML='<span class="mh-i">'+(ic||i)+'</span><span>'+esc(lb||l)+'</span>';
    p.addEventListener('click',e=>{e.stopPropagation();before&&before();orig.click()});return p}
  function sec(title,btns){if(!btns.length)return null;const s=d.createElement('div');s.className='mh-sec';s.innerHTML='<b>'+esc(title)+'</b>';const g=d.createElement('div');g.className='mh-grid';btns.forEach(x=>g.appendChild(x));s.appendChild(g);return s}

  // ---- Rừng Yên, Vịnh Yên, Đảo Yên ----
  const closeZen=()=>{B().className=B().className.replace(/\bzen-sheet-\S+/g,'').trim()};
  function fillZenMenu(){const menu=d.getElementById('zenUnifiedMenu');if(!menu)return;menu.querySelectorAll('.mh-sec').forEach(x=>x.remove());
    const head=menu.querySelector('.zen-menu-heading'),grid=menu.querySelector('.zen-menu-grid');
    const acts=[...d.querySelectorAll('#zenToolbar button[data-zen]')].filter(b=>b.dataset.zen!=='people'&&shown(b)).map(b=>proxy(b,closeZen));
    const bay=B().classList.contains('yen-bay')&&!B().classList.contains('bay-island');
    const ship=bay?[...d.querySelectorAll('#bayHUD > .bay-row:first-child button')].filter(b=>shown(b)&&b.dataset.bay!=='tudao').map(b=>b.dataset.bay==='status'?proxy(b,closeZen,'Hành trình · '+(b.querySelector('.bay-st-text')?.textContent.trim()||''),'🧭'):proxy(b,closeZen)):[];
    const other=[];const hb=d.getElementById('homeBtn');if(shown(hb)||hb&&B().classList.contains('immersive'))other.push(proxy(hb,closeZen));
    const ib=d.getElementById('yenInfoBtn');if(ib)other.push(proxy(ib,closeZen,'Giới thiệu nơi này','ⓘ'));
    let at=head?head.nextSibling:menu.firstChild;for(const s of [sec('Hoạt động',acts),sec('Du thuyền',ship),sec('Nơi về · Giới thiệu',other)])if(s){menu.insertBefore(s,at)}
    if(grid&&!grid.previousElementSibling?.classList.contains('mh-lang')){const t=d.createElement('b');t.className='mh-lang';t.textContent='Làng Yên';t.style.cssText='display:block;font-size:12px;letter-spacing:.06em;text-transform:uppercase;color:#d8c08a;margin:2px 2px 6px;font-weight:600';grid.before(t)}}
  function zenPill(){const row=d.querySelector('.yt-pills');if(!row||d.querySelector('.mh-btn[data-sk="mh"]'))return;const p=d.createElement('button');p.type='button';p.className='yt-pill mh-btn';p.dataset.sk='mh';p.title='Menu: hoạt động, nhật ký, túi, trang phục';p.setAttribute('aria-label','Mở menu');
    p.innerHTML='<span class="yt-ic">☰</span><span class="yt-lb"> Menu</span>';
    p.addEventListener('pointerdown',e=>e.stopPropagation());
    p.addEventListener('click',e=>{e.stopPropagation();e.stopImmediatePropagation();const t=d.querySelector('#zenToolbar [data-zen="people"]');if(t)t.click()},true);
    const ex=d.getElementById('exit3D');if(ex&&ex.parentNode===row.parentNode)ex.before(p);else row.appendChild(p)}
  // chỗ đang ở của du thuyền (trước nằm ở hàng điều khiển thứ hai), hiện nhỏ dưới tên Vịnh Yên
  const place=d.createElement('div');place.id='mhPlace';place.setAttribute('aria-live','polite');
  function tickPlace(){const t=d.querySelector('#bayHUD .bay-st-text');const s=t?t.textContent.trim():'';if(place.textContent!==s)place.textContent=s}

  // ---- Xứ Yên ----
  let snowMenu=null;
  function snowSetup(){const box=d.getElementById('snowBox');if(!box)return;const top=box.querySelector('.sn-top');if(!top||top.querySelector('.mh-btn'))return;
    const btns=[...top.querySelectorAll('button')];const home=btns[btns.length-1];const ref=btns[0];
    const p=d.createElement('button');p.type='button';p.className=(ref?ref.className.replace(/\bon\b/,''):'')+' mh-btn';p.title='Menu: hoạt động, hội chợ, nhật ký, túi';p.setAttribute('aria-label','Mở menu');
    p.innerHTML='<span class="sn-ic">☰</span><span class="sn-lb"> Menu</span>';home?home.before(p):top.appendChild(p);
    snowMenu=d.createElement('div');snowMenu.id='mhSnowMenu';snowMenu.hidden=true;snowMenu.setAttribute('role','dialog');snowMenu.setAttribute('aria-label','Menu Xứ Yên');box.appendChild(snowMenu);
    ['pointerdown','pointerup','touchstart','wheel','keydown'].forEach(ev=>snowMenu.addEventListener(ev,e=>e.stopPropagation(),{passive:true}));
    const close=()=>{snowMenu.hidden=true;p.classList.remove('on')};
    p.addEventListener('pointerdown',e=>e.stopPropagation());
    p.addEventListener('click',e=>{e.stopPropagation();if(!snowMenu.hidden){close();return}
      snowMenu.innerHTML='<div class="mh-head"><strong>☰ Xứ Yên</strong><button type="button">✕ Đóng</button></div>';snowMenu.querySelector('.mh-head button').onclick=e2=>{e2.stopPropagation();close()};
      const rail=[...box.querySelectorAll('.sn-rail button[data-rl]')].filter(shown).map(b=>proxy(b,close));
      const ib=d.getElementById('yenInfoBtn');const other=ib?[proxy(ib,close,'Giới thiệu nơi này','ⓘ')]:[];
      for(const s of [sec('Trong Xứ Yên',rail),sec('Giới thiệu',other)])if(s)snowMenu.appendChild(s);
      box.querySelector('.sn-sheet')&&(box.querySelector('.sn-sheet').hidden=true);snowMenu.hidden=false;p.classList.add('on')});
    box.addEventListener('pointerdown',e=>{if(snowMenu&&!snowMenu.hidden&&!snowMenu.contains(e.target)&&e.target!==p)close()})}

  function tick(){const snow=d.getElementById('snowBox');const snowOn=!!(snow&&getComputedStyle(snow).display!=='none'&&!snow.hidden);
    d.documentElement.classList.toggle('mh-on',B().classList.contains('immersive')||snowOn);
    zenPill();if(snowOn)snowSetup();tickPlace();if(!place.isConnected)B().appendChild(place)}
  function start(){tick();setInterval(tick,700);
    new MutationObserver(()=>{const open=/\bzen-sheet-menu\b/.test(B().className);if(open&&!start.o)fillZenMenu();start.o=open}).observe(B(),{attributes:true,attributeFilter:['class']})}
  if(d.readyState==='loading')d.addEventListener('DOMContentLoaded',start,{once:true});else start();
})();
