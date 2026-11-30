/* LÀNG YÊN Lite · Gian hàng Bạn đồng hành dạng 2D (29/11/2026).
   Ở bản lite (…/?lite), bấm logo Bạn đồng hành ở trang chính mở thẻ gian hàng ngay trên trang, không tải three.js hay Xứ Yên 3D.
   Mỗi gian: đọc lời giới thiệu, rồi chơi một hoạt động chạm nhẹ khoảng một phút, giống hoạt động ở gian trong hội chợ Xứ Yên (js/snow3d.js, mục "Hoạt động ở gian Bạn đồng hành").
   Quà dùng đúng luồng sẵn có: window.anyenGifts.boothComplete / boothAnswer (js/qua-giang-sinh.js, supabase_booth_answers.sql),
   mở quà bằng anyenGifts.showPending() (email quà qua send-gift-email). Nhật ký ghi qua sự kiện anyen-journal-add như Xứ Yên.
   Nội dung gian (BINTRO, PINES9, OCDAO5, nến, lời nguyện, lời cảm ơn) chép từ js/snow3d.js; sửa bên đó thì sửa cả ở đây.
   Tệp chỉ tải khi bấm logo ở bản lite. */
(function(){
  if(window.anyenBooth2D)return;
  const esc=t=>String(t==null?'':t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const LS={get(k){try{const v=JSON.parse(localStorage.getItem(k)||'[]');return Array.isArray(v)?v:[]}catch(e){return []}},add(k,i){const a=LS.get(k);if(!a.includes(i))a.push(i);try{localStorage.setItem(k,JSON.stringify(a))}catch(e){}return a}};
  const journal=(quote,title,lake)=>window.dispatchEvent(new CustomEvent('anyen-journal-add',{detail:{lake:lake||'Xứ Yên',quote:String(quote).slice(0,400),at:Date.now(),title:String(title).slice(0,40)}}));

  // ---------- nội dung gian (theo js/snow3d.js) ----------
  const BINTRO={
    candle:{name:'Ann Candle',logo:'<img src="img/dong-hanh/nho/logo-ann-candle.webp" alt="Ann Candle">',rd:1,p:'<i>Một chút ánh nến, một chút hương thơm và một khoảng lặng dành cho chính mình.</i></p><p><b>Bộ nến Thiền Định.</b> Lấy cảm hứng từ những khoảnh khắc tĩnh tại, bộ nến Thiền Định được tạo nên dành cho những ai yêu thích không gian nhẹ nhàng, ấm áp và muốn có một khoảng thời gian riêng để thư giãn sau những bộn bề thường nhật.</p><p><b>Bộ nến Bình An.</b> Một món quà mang thông điệp yêu thương và bình an. Bộ nến Bình An được ANN CANDLE thiết kế với mong muốn gửi gắm lời chúc tốt đẹp đến người nhận: mong mỗi ngày đều có những phút giây nhẹ nhàng, an yên và đủ đầy yêu thương.</p><p class="g2-s">Liên hệ: An Nguyễn · 0903 36 39 07 · Fanpage Ann Candle · TikTok @anncandle.studio',a:'<em>Thắp một ngọn nến bình an</em>Chọn một ngọn nến hoa sen, thắp lên, nhìn lửa qua ba hơi thở rồi gửi một lời nguyện. Khoảng một phút. Làm trọn hoạt động, bạn nhận một e-voucher của Ann Candle vào Túi An Yên (khi đăng nhập bằng email, còn voucher).',go:'Thắp nến'},
    pottery:{name:'Halan Cham Pottery',logo:'<img src="img/dong-hanh/nho/logo-halan-cham.svg" alt="Halan Cham">',p:'Gốm Chăm làng Bàu Trúc nặn bằng tay, không bàn xoay: người thợ đi lùi quanh khối đất rồi nung lộ thiên. Trên quầy là chum, bình khắc hoạ tiết sóng nước, bình thon đen khói, bát, đĩa và tượng dê nhỏ.',a:'<em>Chạm vào đất</em>Đặt hai tay lên khối đất, thở ba hơi cùng đất, rồi chọn một dáng gốm và đi một vòng quanh nó như người thợ Bàu Trúc. Khoảng một phút.',go:'Chạm vào đất'},
    rice:{name:'MsSlim',logo:'<img src="img/dong-hanh/nho/logo-msslim.svg" alt="MsSlim">',p:'MsSlim · cơm độ dưỡng. Gian hàng mời bạn một bát cơm gạo lứt tím còn ấm.',a:'<em>Một miếng cơm chánh niệm</em>Nâng bát, nhìn màu cơm, thở một hơi, nhai chậm 30 nhịp và nói một lời cảm ơn bữa ăn. Khoảng một phút.',go:'Nâng bát cơm'},
    ocdao:{name:'Ốc đảo cảm xúc',logo:'<span>ỐC ĐẢO CẢM XÚC</span>',p:'Bộ thẻ thực hành chăm sóc tinh thần và cảm xúc của Mental Wellbeing · Thịnh vượng tâm trí: 5 phần như 5 hành trình nhỏ, 69 lá thẻ, lời mời sống chậm, lắng nghe và nuôi dưỡng một đời sống tinh thần cân bằng.',a:'<em>Rút một lá thẻ</em>Hôm nay bạn cần gì? Chạm vào xấp thẻ của phần đó, đọc lá thẻ và mang một việc nhỏ về đời thực.',go:'Rút thẻ'},
    /* 30/11: Nhà Chạm ở bản lite (Nhà trị liệu) mở thẻ này, hoạt động giống gian Halan Cham, không nhận quà gian */
    nha_cham:{name:'Nhà Chạm',house:1,p:'Gốm Chăm làng Bàu Trúc theo "bốn không": không bàn xoay, không khuôn, không men, nung lộ thiên. Người thợ đi lùi quanh khối đất, mỗi vòng một hơi thở, để bàn tay và đất cùng chậm lại.',a:'<em>Chạm vào đất</em>Đặt hai tay lên khối đất, thở ba hơi cùng đất, rồi chọn một dáng gốm và đi một vòng quanh nó như người thợ Bàu Trúc. Khoảng một phút.',go:'Chạm vào đất'},
    pines:{name:'PINES',logo:'<img src="img/dong-hanh/nho/logo-pines-icon.svg" alt=""><img src="img/dong-hanh/nho/logo-pines-chu.svg" alt="PINES">',dk:1,p:'PINES · seeds of happiness, cùng chỉ số H.A.P.P.I.N.E.S.S. Chín chiếc lá là chín khía cạnh của hạnh phúc.',a:'<em>Hành trình khám phá bản thân</em>Chạm chiếc lá bạn thấy gần mình nhất hôm nay, đọc một câu hỏi nhỏ, viết vài chữ và mang một việc nhỏ về đời thực. Viết đủ 3 chiếc lá, bạn nhận quà của PINES vào Túi An Yên (khi đăng nhập bằng email, còn quà). Lời bạn viết được gửi tới PINES kèm tên hiển thị, không kèm email.',more:'<a href="https://www.pines.one" target="_blank" rel="noopener noreferrer">Tìm hiểu PINES ↗</a>',go:'Chạm lá'}};
  const CANDLES=[['#bfe3d6','Sen ngọc bích'],['#d9c7e6','Sen oải hương'],['#f3e6c4','Sen kem'],['#f2c9d2','Sen hồng phấn']];
  const PRAY=['Mong mình bình an','Mong gia đình mạnh khoẻ','Mong người thương luôn vui','Mong mọi người bớt khổ'];
  const THANKS=['Cảm ơn người nông dân đã trồng lúa','Cảm ơn người đã nấu bữa ăn này','Cảm ơn cơ thể mình','Cảm ơn bữa ăn hôm nay'];
  const PINES9=[['Thân thể','#f2b8c6','Cơ thể bạn hôm nay đang nhắn nhủ điều gì?','Đứng dậy duỗi vai, uống một cốc nước ấm thật chậm.'],
    ['Cảm xúc','#f6c79a','Nếu gọi tên một cảm xúc bạn đang có, đó là gì?','Đặt tay lên ngực, thở ba hơi cùng cảm xúc ấy, không cần đổi nó.'],
    ['Tâm trí','#f3d77a','Điều gì đang chiếm nhiều chỗ nhất trong đầu bạn?','Viết điều đó ra giấy, rồi để tờ giấy sang một bên mười phút.'],
    ['Các mối quan hệ','#e6dc7a','Ở cạnh ai, bạn thấy mình được là chính mình?','Nhắn cho người ấy một lời hỏi thăm ngắn.'],
    ['Công việc và đóng góp','#c6df7c','Việc nhỏ nào gần đây làm bạn thấy mình có ích?','Làm trọn vẹn một việc nhỏ, không vừa làm vừa lướt điện thoại.'],
    ['Học hỏi và trưởng thành','#9fd69a','Gần đây bạn học được điều gì về chính mình?','Đọc mười trang sách, hoặc hỏi một người điều bạn tò mò.'],
    ['Ý nghĩa sống','#8fd6c8','Điều gì khiến một ngày của bạn trở nên đáng sống?','Viết một câu về điều bạn muốn giữ gìn trong năm tới.'],
    ['Biết ơn','#a2bfe8','Hôm nay có điều gì nhỏ mà bạn thấy biết ơn?','Nói lời cảm ơn với một người, bằng lời thật.'],
    ['Bình an nội tâm','#c4a8e6','Lúc nào trong ngày lòng bạn yên nhất?','Dành một phút ngồi yên, chỉ nghe hơi thở.']],PINESN=3;
  const OCDAO5=[['Khoảnh khắc an yên','✨','Chủ đề khởi đầu giúp bạn tìm lại sự bình yên vốn có bằng những hành động đơn giản như thở sâu, đi bộ, thưởng trà hay lắng nghe sâu sắc.','Biết ơn','Gratitude','Kết thúc một ngày thật ý nghĩa bằng cách ghi lại 3 điều mà bạn biết ơn.','#dce4e9','#2f3e4a',0],
    ['Khoảng lặng cảm xúc','💧','Viết ra nỗi niềm, dành thời gian lo lắng hay tha thứ cho chính mình: một khoảng lặng vừa đủ giúp bạn nhận diện, chấp nhận và lắng nghe tiếng nói của chính mình.','Viết tự do','Write freely','Viết về một cảm xúc mạnh mẽ mà bạn đã trải qua hôm nay mà không phán xét.','#8e9c8a','#f4f1ea',1],
    ['Kích hoạt năng lượng','🔥','Khi tâm hồn đã được lắng dịu, bạn sẵn sàng khơi dậy năng lượng tích cực qua những lá thẻ hành động như ngủ sâu, uống nước, nhảy nhót, hoạt động ngoài trời.','Tập trung vào thức ăn','Food focus','Ăn một bữa có nhiều rau và chú ý cảm giác của cơ thể bạn sau đó.','#e4dfd3','#3a3a36',0],
    ['Khơi nguồn phát triển','🌱','Gieo mầm cho sự phát triển nội tâm như viết ước mơ, đặt mục tiêu nhỏ, học một điều mới. Hiểu chính mình cũng chính là bước tiếp để tiến về phía trước.','Học kỹ năng mới','Skills school','Dành 30 phút để học một điều gì đó mới mẻ mà bạn thấy hứng thú và cuốn hút.','#4f6c86','#f1efe8',1],
    ['Sống đời thư giãn','🌸','Hành trình khép lại bằng sự thảnh thơi, như một kỳ nghỉ cho tâm trí: tận hưởng âm nhạc, thả mình vào thiên nhiên, hay thưởng cho bản thân một chuyến “đi trốn” cuối tuần.','Chuyến đi ngắn cuối tuần','Weekend getaway','Lên kế hoạch cho một kỳ nghỉ cuối tuần tại một địa điểm yên bình, tách biệt khỏi nhịp sống hối hả hằng ngày.','#a9bccb','#f6f2ea',2]];
  // Dáng gốm Bàu Trúc theo những món bày trên quầy gian Halan Cham ở Xứ Yên
  const POTS=[['Chum','M14 18h20l3 6c3 6 3 14-2 20H13c-5-6-5-14-2-20z'],['Bình thon','M20 8h8v5c6 4 8 12 6 20s-6 11-10 11-8-3-10-11 0-16 6-20z'],['Bát','M6 22h36c0 10-8 16-18 16S6 32 6 22z'],['Đĩa','M4 30c6 4 34 4 40 0-2 5-10 8-20 8S6 35 4 30z']];

  // ---------- khung thẻ ----------
  const CSS='.g2{position:fixed;inset:0;z-index:8500;display:flex;align-items:flex-end;justify-content:center;background:#050c0acc;opacity:0;transition:opacity .35s;font-family:inherit}.g2.on{opacity:1}'+
    '@media(min-width:700px){.g2{align-items:center}}'+
    '.g2-c{position:relative;width:min(440px,100%);max-height:92vh;overflow-y:auto;box-sizing:border-box;padding:20px 18px calc(18px + env(safe-area-inset-bottom));border-radius:20px 20px 0 0;background:#0e1c1a;border:1px solid #c8a96a55;color:#f3ead8;font-size:15px;line-height:1.5;text-align:center;box-shadow:0 -10px 40px #0008}'+
    '@media(min-width:700px){.g2-c{border-radius:20px}}'+
    '.g2-c h3{margin:0 26px 10px;font:500 18px Georgia,serif;color:#f3d58f}.g2-c p{margin:0 0 10px;opacity:.92;text-align:left}.g2-c p.g2-m{text-align:center}.g2-s{font-size:13px;opacity:.8}'+
    '.g2-x{position:absolute;top:10px;right:12px;background:none;border:0;color:inherit;opacity:.7;font-size:18px;padding:6px;cursor:pointer}'+
    '.g2-logo{display:flex;align-items:center;justify-content:center;gap:6px;height:44px;margin:0 auto 10px;padding:6px 14px;border-radius:12px;background:#f3ead8;width:max-content;max-width:86%}.g2-logo img{height:100%;width:auto}.g2-logo.dk{background:#2f5a40}.g2-logo.rd{height:84px;padding:0;background:none}.g2-logo.rd img{border-radius:50%}.g2-logo span{font:600 18px Georgia,serif;letter-spacing:2px;color:#4f6c86}'+
    '.g2-act{font-size:14px;border-top:1px solid #c8a96a44;padding-top:10px}.g2-act em{display:block;font-style:normal;font-weight:600;color:#f3d58f}.g2-c a{color:#e8cf96}'+
    '.g2-rw{display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin-top:12px}.g2-rw button,.g2-chip{padding:9px 16px;border-radius:14px;border:1px solid #ffffff33;background:none;color:inherit;font:inherit;font-size:14px;cursor:pointer;min-height:40px}.g2-rw .go{background:#c8a96a;color:#13202c;border-color:#c8a96a;font-weight:600}'+
    '.g2-wr{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin:6px 0 10px}.g2-chip{background:#ffffff10;padding:7px 11px;min-height:36px}'+
    '.g2-c input{width:100%;box-sizing:border-box;padding:10px 12px;border-radius:12px;border:1px solid #ffffff33;background:#ffffff10;color:inherit;font:inherit;font-size:15px;margin:4px 0 6px}'+
    '.g2-tap{font-size:13px;color:#f2dca8;margin:8px 0 0!important;text-align:center!important}'+
    '.g2-objs{display:flex;justify-content:center;gap:14px;flex-wrap:wrap;margin:16px 0 8px}.g2-o{background:none;border:0;color:inherit;font:inherit;font-size:12.5px;cursor:pointer;padding:4px;display:flex;flex-direction:column;align-items:center;gap:6px;transition:transform .25s}.g2-o:active,.g2-o:hover{transform:translateY(-3px)}'+
    '.g2-cd{position:relative;width:46px;height:52px;border-radius:6px 6px 16px 16px;background:var(--c);box-shadow:inset 0 -8px 0 #0001}.g2-cd:before{content:"";position:absolute;left:50%;top:-9px;width:2px;height:9px;margin-left:-1px;background:#5a4a3a}.g2-cd i{position:absolute;left:50%;top:-30px;width:14px;height:22px;margin-left:-7px;border-radius:50% 50% 50% 50%/60% 60% 40% 40%;background:radial-gradient(circle at 50% 70%,#fff6d0,#ffb347 60%,transparent 72%);opacity:0;transition:opacity .9s}.g2-cd.on i{opacity:1;animation:g2Fl 1.6s ease-in-out infinite}.g2-big{transform:scale(1.5);margin:34px auto 22px}'+
    '@keyframes g2Fl{50%{transform:scale(1.08,.92) translateY(1px)}}'+
    '.g2-orb{width:84px;height:84px;margin:14px auto;border-radius:50%;background:radial-gradient(circle,#f3d58f,#c8a96a44);transform:scale(.6);transition:transform 4s ease-in-out}.g2-orb.in{transform:scale(1)}'+
    '.g2-bowl{width:96px;height:44px;margin:14px auto 8px;border-radius:0 0 48px 48px;background:#f1e8d6;box-shadow:inset 0 11px 0 #6a3352;border:0;cursor:pointer}'+
    '.g2-n{font:600 38px Georgia,serif;color:#f3d58f;margin:2px 0 8px}'+
    '.g2-leaf{width:40px;height:40px;border-radius:0 100% 0 100%;transform:rotate(45deg);background:var(--c);box-shadow:0 0 14px var(--c)}.g2-leaf.dn{outline:2px solid #fff8;outline-offset:3px}.g2-lv{display:grid;grid-template-columns:repeat(3,1fr);gap:16px 8px;margin:14px 0 6px}.g2-lv .g2-o{font-size:12px;line-height:1.25}'+
    '.g2-stk{width:52px;height:70px;border-radius:5px;background:var(--c);box-shadow:3px 3px 0 #ffffff22,6px 6px 0 #ffffff14;display:flex;align-items:center;justify-content:center;font-size:22px}.g2-stk.dn{outline:2px solid #fff8;outline-offset:3px}'+
    '.g2-card{width:190px;margin:10px auto;padding:14px 12px;border-radius:6px;background:var(--c);color:var(--f);box-shadow:0 6px 18px #0006;animation:g2Card .6s ease-out both}.g2-card b{display:block;font:500 15px Georgia,serif;text-transform:uppercase;letter-spacing:.5px}.g2-card small{display:block;font-size:9.5px;letter-spacing:1px;text-transform:uppercase;opacity:.8;margin:2px 0 6px}.g2-card span{font-size:13px;line-height:1.45}'+
    '@keyframes g2Card{from{transform:rotateY(80deg);opacity:0}}'+
    '.g2-clay{width:110px;height:70px;margin:16px auto 8px;border-radius:50% 50% 44% 44%/60% 60% 40% 40%;background:radial-gradient(circle at 40% 35%,#c98d62,#8a5534);border:0;cursor:pointer;transition:transform 4s ease-in-out}.g2-clay.in{transform:scale(1.08,.94)}'+
    '.g2-pot{width:58px;height:58px}.g2-pot path{fill:#a8683f;stroke:#e6c79a;stroke-width:1}.g2-spin{animation:g2Sp 6s linear infinite;transform-origin:50% 50%}@keyframes g2Sp{50%{transform:scaleX(-1)}}'+
    '.g2-gift{font-size:14px;margin:6px 0 0!important;text-align:center!important}'+
    '@media(prefers-reduced-motion:reduce){.g2 *{animation:none!important;transition:none!important}}';

  let root=null,card=null,timers=[],th='',lastFocus=null;
  const clear=()=>{timers.forEach(clearTimeout);timers.forEach(clearInterval);timers=[]};
  const later=(f,ms)=>timers.push(setTimeout(f,ms));
  function close(){clear();if(!root)return;root.classList.remove('on');const r=root;root=null;setTimeout(()=>r.remove(),350);document.removeEventListener('keydown',onKey);if(lastFocus&&lastFocus.focus)lastFocus.focus()}
  const onKey=e=>{if(e.key==='Escape')close();if(e.key==='Enter'&&e.target.tagName==='INPUT'){const ok=card.querySelector('[data-ok]');if(ok){e.preventDefault();ok.click()}}};
  function show(h,tap){card.innerHTML='<button type="button" class="g2-x" data-x aria-label="Đóng">✕</button>'+h+(tap?'<p class="g2-tap">👆 '+tap+'</p>':'');card.scrollTop=0;const f=card.querySelector('input')||card.querySelector('.go,.g2-o,.g2-bowl,.g2-clay');if(f&&f.tagName!=='INPUT')f.focus({preventScroll:true})}
  const breath=(n,label,cb)=>{let i=0;const step=()=>{if(i>=n){cb();return}i++;show('<h3>'+label+'</h3><div class="g2-orb"></div><p class="g2-m g2-c1">Hít vào… ('+i+'/'+n+')</p>');requestAnimationFrame(()=>requestAnimationFrame(()=>{const o=card.querySelector('.g2-orb');if(o)o.classList.add('in')}));later(()=>{const c=card.querySelector('.g2-c1'),o=card.querySelector('.g2-orb');if(c)c.textContent='Thở ra… ('+i+'/'+n+')';if(o)o.classList.remove('in')},4000);later(step,8500)};step()};

  // ---------- quà: dùng đúng luồng của gian 3D ----------
  const signIn='<a href="account.html?next='+encodeURIComponent('index.html?lite')+'">Đăng nhập bằng email</a>';
  function gift(booth){const put=h=>{const n=card&&card.querySelector('.g2-gift');if(n)n.innerHTML=h};
    if(!window.anyenGifts||!window.anyenGifts.boothComplete)return;
    window.anyenGifts.boothComplete(booth).then(r=>{const st=r&&r.status;
      if(st==='awarded')put('🎁 <b>'+esc(r.giver)+'</b> gửi bạn <b>'+esc(((r.emoji||'')+' '+r.name).trim())+'</b>. Quà đã nằm trong Túi An Yên.<div class="g2-rw"><button type="button" class="go" data-gift>Mở quà</button></div>');
      else if(st==='login')put('<span style="opacity:.85">'+signIn+' để nhận quà cảm ơn từ gian hàng vào Túi An Yên.</span>');
      else if(st==='has_gift')put('<span style="opacity:.85">🎁 Bạn đã nhận quà của gian này rồi, quà vẫn ở Túi An Yên. Cảm ơn bạn đã ghé lại.</span>');
      else if(st==='no_stock')put('<span style="opacity:.85">Quà của gian đang tạm hết. Cảm ơn bạn đã dành một chút thời gian ở đây.</span>');
      else if(st==='closed')put('<span style="opacity:.85">Mùa quà Giáng sinh đã khép lại. Cảm ơn bạn đã ghé gian.</span>');
      else if(st==='need_more')put('Viết thêm '+Math.max(1,PINESN-(+r.count||0))+' chiếc lá nữa để nhận quà của PINES.');
    },()=>{})}
  const done=(title,line,quote,booth,lake)=>{journal(quote,title,lake);show('<h3>'+title+'</h3><p>'+line+'</p><p class="g2-gift"></p><div class="g2-rw"><button type="button" class="go" data-x>Xong</button></div>');if(booth)gift(booth)};

  // ---------- từng gian ----------
  function intro(){const I=BINTRO[th];show((I.logo?'<div class="g2-logo'+(I.dk?' dk':'')+(I.rd?' rd':'')+'" role="img" aria-label="'+esc(I.name)+'">'+I.logo+'</div>':'')+'<h3>'+(I.house?'🏺 ':'Gian ')+esc(I.name)+'</h3><p>'+I.p+'</p><p class="g2-act">'+I.a+'</p>'+(I.more?'<p class="g2-m g2-s">'+I.more+'</p>':'')+'<div class="g2-rw"><button type="button" class="go" data-go>'+I.go+'</button><button type="button" data-x>Để sau</button></div>')}
  const A={
    candle(){show('<h3>🕯 Thắp một ngọn nến bình an</h3><p class="g2-m">Chọn một ngọn nến hoa sen bạn thích.</p><div class="g2-objs">'+CANDLES.map((c,i)=>'<button type="button" class="g2-o" data-c="'+i+'"><span class="g2-cd" style="--c:'+c[0]+'"><i></i></span>'+c[1]+'</button>').join('')+'</div>','Chạm một ngọn nến')},
    rice(){show('<h3>🍚 Một miếng cơm chánh niệm</h3><p class="g2-m">Một bát cơm gạo lứt tím còn ấm. Mời bạn nâng bát lên bằng cả hai tay.</p><button type="button" class="g2-bowl" data-bowl aria-label="Nâng bát cơm"></button>','Chạm vào bát để nâng lên')},
    pines(){const w=LS.get('xuyen-pines-viet'),seen=LS.get('xuyen-pines-la');show('<h3>🌿 Chín chiếc lá PINES</h3><p class="g2-m">Chín chiếc lá là chín khía cạnh của hạnh phúc. Chạm vào chiếc lá bạn thấy gần mình nhất hôm nay.</p><div class="g2-lv">'+PINES9.map((L,i)=>'<button type="button" class="g2-o" data-l="'+i+'"><span class="g2-leaf'+(seen.includes(i)?' dn':'')+'" style="--c:'+L[1]+'"></span>'+L[0]+'</button>').join('')+'</div>'+(w.length<PINESN?'<p class="g2-m g2-s">🎁 Viết đủ '+PINESN+' chiếc lá để nhận quà của PINES'+(w.length?' (đã viết '+w.length+'/'+PINESN+')':'')+'.</p>':''))},
    ocdao(){const seen=LS.get('xuyen-ocdao');show('<h3>🏝 Ốc đảo cảm xúc · Rút một lá thẻ</h3><p class="g2-m">Năm xấp thẻ là năm phần của Ốc đảo. Chạm vào xấp bạn thấy cần nhất hôm nay.</p><div class="g2-objs">'+OCDAO5.map((C,i)=>'<button type="button" class="g2-o" data-oc="'+i+'" style="width:64px"><span class="g2-stk'+(seen.includes(i)?' dn':'')+'" style="--c:'+C[6]+'">'+C[1]+'</span>'+C[0]+'</button>').join('')+'</div>')},
    nha_cham(){A.pottery()},
    pottery(){show('<h3>🏺 Chạm vào đất</h3><p class="g2-m">Một khối đất sét Bàu Trúc còn ẩm. Đặt hai bàn tay lên đất.</p><button type="button" class="g2-clay" data-clay aria-label="Đặt tay lên khối đất"></button>','Chạm vào khối đất')}};
  const pinesLeaf=i=>{const L=PINES9[i],w=LS.get('xuyen-pines-viet').length;show('<h3>🍃 Lá '+(i+1)+' · '+L[0]+'</h3><div class="g2-objs"><span class="g2-leaf" style="--c:'+L[1]+'"></span></div><p class="g2-m">'+L[2]+'</p><p class="g2-m g2-s">Thở một hơi chậm, rồi viết vài chữ thật lòng.</p><input maxlength="120" placeholder="Vài chữ của bạn">'+(w<PINESN?'<p class="g2-m g2-s">🎁 Viết đủ '+PINESN+' chiếc lá để nhận quà của PINES'+(w?' (đã viết '+w+'/'+PINESN+')':'')+'.</p>':'')+'<p class="g2-m g2-s" style="font-size:12px;opacity:.7">Lời bạn viết sẽ được gửi tới PINES kèm tên hiển thị của bạn, không kèm email.</p><div class="g2-rw"><button type="button" class="go" data-ok data-pl="'+i+'">Ghi vào Nhật ký</button><button type="button" data-pl="'+i+'" data-plq>Chỉ nghĩ thôi</button></div>')};
  const pinesDone=(i,t)=>{const L=PINES9[i],seen=LS.add('xuyen-pines-la',i);if(t)journal('Chiếc lá '+L[0]+' ở gian PINES, Hội Chợ Giáng Sinh Xứ Yên. '+L[2]+' '+t,'🍃 PINES · '+L[0]);
    show('<h3>🍃 '+L[0]+'</h3><p><b>Mang Yên về đời thực:</b> '+L[3]+'</p><p class="g2-m g2-s">Bạn đã chạm '+Math.min(9,seen.length)+'/9 chiếc lá'+(t?', lời của bạn đã vào Nhật ký':'')+'.</p>'+(seen.length>=9?'<p>Bạn đã đi qua đủ chín chiếc lá. Muốn đi sâu hơn, PINES có hành trình khám phá bản thân đầy đủ tại <a href="https://www.pines.one/" target="_blank" rel="noopener">pines.one</a>.</p>':'')+'<p class="g2-gift"></p><div class="g2-rw"><button type="button" class="go" data-go>Chạm lá khác</button><button type="button" data-x>Xong</button></div>');
    const put=h=>{const n=card.querySelector('.g2-gift');if(n)n.innerHTML=h},left=n=>'Viết thêm '+(PINESN-n)+' chiếc lá nữa để nhận quà của PINES.';
    if(!t){const n=LS.get('xuyen-pines-viet').length;if(n<PINESN)put('<span style="opacity:.85">Lá này bạn giữ trong lòng. '+left(n)+'</span>');return}
    if(!window.anyenGifts||!window.anyenGifts.boothAnswer){put('<span style="opacity:.85">Lời của bạn đã vào Nhật ký.</span>');return}
    window.anyenGifts.boothAnswer('pines',i,L[2],t).then(r=>{const st=r&&r.status;
      if(st==='saved'){LS.add('xuyen-pines-viet',i);const n=+r.count||0;if(n>=PINESN){put('🍃 Đã gửi tới PINES.');gift('pines')}else put('🍃 Đã gửi tới PINES. Bạn đã viết '+n+'/'+PINESN+' lá. '+left(n))}
      else if(st==='login')put('<span style="opacity:.85">Lời của bạn đã vào Nhật ký. '+signIn+' để gửi tới PINES và nhận quà.</span>');
      else if(st==='missing'){const n=LS.add('xuyen-pines-viet',i).length;if(n>=PINESN)gift('pines');else put(left(n))}
      else put('<span style="opacity:.85">Chưa gửi được tới PINES, bạn chạm lại chiếc lá này sau nhé. Lời của bạn vẫn ở Nhật ký.</span>')})};
  const ocOpen=i=>{const C=OCDAO5[i];show('<h3>'+C[1]+' '+C[0]+'</h3><p class="g2-s">'+C[2]+'</p><div class="g2-card" style="--c:'+C[6]+';--f:'+C[7]+'"><b>'+C[3]+'</b><small>'+C[4]+'</small><span>'+C[5]+'</span></div><input maxlength="120" placeholder="Vài chữ của bạn (không bắt buộc)"><div class="g2-rw"><button type="button" class="go" data-ok data-ocw="'+i+'">Ghi vào Nhật ký</button></div>')};
  const ocDone=(i,t)=>{const C=OCDAO5[i],seen=LS.add('xuyen-ocdao',i);journal('Lá thẻ '+C[3]+' ('+C[0]+') ở gian Ốc đảo cảm xúc, Hội Chợ Giáng Sinh Xứ Yên: '+C[5]+(t?' Lời của bạn: '+t:''),C[1]+' Ốc đảo cảm xúc · '+C[3]);
    show('<h3>'+C[1]+' '+C[3]+' · đã vào Nhật ký</h3><p><b>'+C[0]+':</b> '+C[2]+'</p><p>Mang lá thẻ này về đời thực, bắt đầu ngay hôm nay. Bạn đã ghé '+Math.min(5,seen.length)+'/5 phần của Ốc đảo.</p><p class="g2-gift"></p><div class="g2-rw"><button type="button" class="go" data-go>Rút phần khác</button><button type="button" data-x>Xong</button></div>');gift('ocdao')};
  const candleLit=i=>{const c=CANDLES[i];show('<h3>🕯 '+c[1]+'</h3><button type="button" class="g2-o" data-lit="'+i+'" aria-label="Thắp nến" style="margin:0 auto"><span class="g2-cd g2-big" style="--c:'+c[0]+'"><i></i></span></button><p class="g2-m">Ngọn nến đã sẵn sàng.</p>','Chạm vào ngọn nến để thắp')};
  const candleBreath=i=>{const c=CANDLES[i],cd=card.querySelector('.g2-cd');if(cd)cd.classList.add('on');const p=card.querySelector('.g2-m');if(p)p.textContent='Nhìn ngọn lửa. Để hơi thở tự chậm lại.';const t=card.querySelector('.g2-tap');if(t)t.remove();later(()=>breath(3,'🕯 Thở cùng ngọn lửa',()=>candleWish(i)),3000)};
  const candleWish=i=>show('<h3>🕯 Một lời nguyện bình an</h3><p class="g2-m">Cho mình, hoặc cho một người bạn thương.</p><div class="g2-wr">'+PRAY.map(t=>'<button type="button" class="g2-chip" data-pick="'+esc(t)+'">'+t+'</button>').join('')+'</div><input maxlength="120" placeholder="Hoặc viết lời nguyện bằng lời của bạn"><div class="g2-rw"><button type="button" class="go" data-ok data-wish="'+i+'">Gửi lời nguyện</button></div>');
  const riceLook=()=>{show('<h3>🍚 Nhìn bát cơm</h3><div class="g2-bowl"></div><p class="g2-m">Màu tím sẫm của gạo lứt, hạt cơm mềm, hơi ấm toả lên. Chỉ nhìn thôi, chưa vội ăn.</p>');later(()=>breath(1,'🍚 Thở một hơi trước khi ăn',riceChew),6000)};
  const riceChew=()=>{let n=0;show('<h3>🍚 Một miếng cơm, nhai thật chậm</h3><div class="g2-bowl"></div><p class="g2-m">Nhai theo nhịp số. Để vị ngọt của hạt gạo hiện ra từ từ.</p><div class="g2-n">0</div><div class="g2-rw"><button type="button" data-thanks>Xong rồi</button></div>');const iv=setInterval(()=>{n++;const e=card&&card.querySelector('.g2-n');if(e)e.textContent=n;if(n>=30){clearInterval(iv);riceThanks()}},1000);timers.push(iv)};
  const riceThanks=()=>{clear();show('<h3>🍚 Một lời cảm ơn bữa ăn</h3><div class="g2-wr">'+THANKS.map(t=>'<button type="button" class="g2-chip" data-pick="'+esc(t)+'">'+t+'</button>').join('')+'</div><input maxlength="120" placeholder="Hoặc viết lời cảm ơn của bạn"><div class="g2-rw"><button type="button" class="go" data-ok data-thx>Gửi lời cảm ơn</button></div>')};
  const clayBreath=()=>{let i=0;const step=()=>{if(i>=3){potPick();return}i++;show('<h3>🏺 Thở cùng đất</h3><div class="g2-clay"></div><p class="g2-m g2-c1">Hít vào, cảm nhận đất mát dưới tay… ('+i+'/3)</p>');requestAnimationFrame(()=>requestAnimationFrame(()=>{const o=card.querySelector('.g2-clay');if(o)o.classList.add('in')}));later(()=>{const c=card.querySelector('.g2-c1'),o=card.querySelector('.g2-clay');if(c)c.textContent='Thở ra, để đôi vai thả lỏng… ('+i+'/3)';if(o)o.classList.remove('in')},4000);later(step,8500)};step()};
  const potSvg=(d,cls)=>'<svg class="g2-pot'+(cls?' '+cls:'')+'" viewBox="0 0 48 48" aria-hidden="true"><path d="'+d+'"/></svg>';
  const potPick=()=>show('<h3>🏺 Hôm nay đất muốn thành gì?</h3><p class="g2-m">Chọn một dáng gốm, như những món trên quầy Halan Cham.</p><div class="g2-objs">'+POTS.map((p,i)=>'<button type="button" class="g2-o" data-pot="'+i+'">'+potSvg(p[1])+p[0]+'</button>').join('')+'</div>','Chạm một dáng gốm');
  const potWalk=i=>{const P=POTS[i];show('<h3>🏺 '+P[0]+'</h3><div class="g2-objs">'+potSvg(P[1],'g2-spin')+'</div><p class="g2-m">Người thợ Bàu Trúc không dùng bàn xoay: họ đi lùi quanh khối đất. Hãy nhìn '+P[0].toLowerCase()+' xoay một vòng, mỗi bước là một hơi thở.</p>');later(()=>th==='nha_cham'?done('🏺 Chạm vào đất','Một chiếc '+P[0].toLowerCase()+' mộc của riêng bạn đã thành hình ở Nhà Chạm, và được ghi vào Nhật ký.</p><p class="g2-s">🌱 <b>Mang Yên về đời thực:</b> hôm nay, rửa một chiếc bát bằng tay thật chậm, cảm nhận nước, đất và hơi ấm của bàn tay.','Chạm vào đất ở Nhà Chạm, Rừng Yên: thở ba hơi cùng đất, nặn một chiếc '+P[0].toLowerCase()+' theo cách người Chăm Bàu Trúc.',null,'Chạm'):done('🏺 Chạm vào đất','Một chiếc '+P[0].toLowerCase()+' mộc của riêng bạn đã thành hình, và được ghi vào Nhật ký. Cảm ơn bạn đã ghé gian Halan Cham Pottery.','Chạm vào đất ở gian Halan Cham Pottery, Hội Chợ Giáng Sinh Xứ Yên: thở ba hơi cùng đất, nặn một chiếc '+P[0].toLowerCase()+' theo cách người Chăm Bàu Trúc.','pottery'),9000)};

  function onClick(e){if(e.target===root){close();return}const b=e.target.closest('button');if(!b)return;const d=b.dataset;
    if(d.x!=null){close();return}
    if(d.gift!=null){close();if(window.anyenGifts)window.anyenGifts.showPending();return}
    if(d.go!=null){clear();A[th]();return}
    if(d.pick!=null){const inp=card.querySelector('input');if(inp)inp.value=d.pick;const ok=card.querySelector('[data-ok]');if(ok)ok.click();return}
    const val=()=>{const inp=card.querySelector('input');return (inp&&inp.value.trim()||'').slice(0,120)};
    if(d.c!=null){candleLit(+d.c);return}
    if(d.lit!=null){if(!b.disabled){b.disabled=true;candleBreath(+d.lit)}return}
    if(d.wish!=null){const t=val()||PRAY[0],c=CANDLES[+d.wish];done('🕯 Thắp một ngọn nến bình an','Ngọn nến '+c[1].toLowerCase()+' đã thắp cùng lời nguyện của bạn, và được ghi vào Nhật ký. Cảm ơn bạn đã ghé gian Ann Candle.','Thắp một ngọn nến bình an ('+c[1]+') ở gian Ann Candle, Hội Chợ Giáng Sinh Xứ Yên. Lời nguyện: '+t,'candle');return}
    if(d.bowl!=null){riceLook();return}
    if(d.thanks!=null){riceThanks();return}
    if(d.thx!=null){const t=val()||THANKS[3];done('🍚 Một miếng cơm chánh niệm','Lời cảm ơn của bạn đã được ghi vào Nhật ký. Bữa ăn tới, thử nhai chậm thêm một chút nhé. Cảm ơn bạn đã ghé gian MsSlim.','Một miếng cơm chánh niệm ở gian MsSlim, Hội Chợ Giáng Sinh Xứ Yên: nhìn, thở, nhai chậm 30 nhịp. Lời cảm ơn: '+t,'rice');return}
    if(d.l!=null){pinesLeaf(+d.l);return}
    if(d.pl!=null){const t=d.plq!=null?'':val();if(!t&&d.plq==null&&!card.querySelector('.g2-plw')){const inp=card.querySelector('input');if(inp){inp.insertAdjacentHTML('afterend','<p class="g2-m g2-s g2-plw" style="color:#f2dca8">Bạn viết vài chữ vào ô trên nhé. Chỉ muốn nghĩ trong lòng thì bấm "Chỉ nghĩ thôi".</p>');inp.focus()}return}pinesDone(+d.pl,t);return}
    if(d.oc!=null){ocOpen(+d.oc);return}
    if(d.ocw!=null){ocDone(+d.ocw,val());return}
    if(d.clay!=null){clayBreath();return}
    if(d.pot!=null){potWalk(+d.pot);return}}

  window.anyenBooth2D=function(booth){if(!BINTRO[booth])return false;
    if(!document.getElementById('g2Css')){const st=document.createElement('style');st.id='g2Css';st.textContent=CSS;document.head.appendChild(st)}
    if(root)close();clear();th=booth;lastFocus=document.activeElement;
    root=document.createElement('div');root.className='g2';root.setAttribute('role','dialog');root.setAttribute('aria-modal','true');root.setAttribute('aria-label',(BINTRO[booth].house?'':'Gian ')+BINTRO[booth].name);
    card=document.createElement('div');card.className='g2-c';root.appendChild(card);document.body.appendChild(root);
    root.addEventListener('click',onClick);document.addEventListener('keydown',onKey);
    intro();requestAnimationFrame(()=>root&&root.classList.add('on'));return true};
})();
