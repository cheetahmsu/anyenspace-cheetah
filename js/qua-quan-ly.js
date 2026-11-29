/* LÀNG YÊN · Quản lý quà Giáng sinh 2026, dùng chung cho admin.html (admin) và account.html (nhà tài trợ).
   Kho quà: thêm, sửa số lượng, nạp mã e-voucher (mỗi dòng một mã), ẩn món quà.
   Trao quà: chọn món trong kho cho một người. Mỗi email chỉ giữ một món quà.
   Nhà tài trợ chỉ thấy tên hiển thị của người đã tham gia hoạt động ở gian, không thấy email.
   Mọi quyền kiểm tra ở máy chủ (supabase_gifts.sql). */
(function(){
  const css='.qg-box{margin-top:12px}.qg-row{border:1px solid rgba(230,200,142,.35);border-radius:16px;padding:14px;margin-top:10px;background:rgba(0,0,0,.18)}'+
   '.qg-row h4{margin:0 0 4px;font-size:16px}.qg-mut{font-size:12.5px;opacity:.8}.qg-acts{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px;align-items:center}'+
   '.qg-b{min-height:36px;padding:6px 14px;border-radius:999px;border:1px solid rgba(230,200,142,.6);background:transparent;color:inherit;cursor:pointer;font:inherit;font-size:14px}'+
   '.qg-b.p{background:#d8b56b;color:#1d1a12;border-color:#d8b56b;font-weight:700}.qg-b.d{border-color:#d98a7a;color:#f2b7a8}.qg-b:disabled{opacity:.5;cursor:default}'+
   '.qg-f{display:block;margin-top:10px;font-size:13px;opacity:.9}.qg-f input,.qg-f textarea,.qg-sel{display:block;width:100%;box-sizing:border-box;margin-top:4px;padding:9px 12px;border-radius:12px;border:1px solid rgba(230,200,142,.4);background:rgba(0,0,0,.3);color:inherit;font:inherit;font-size:16px}'+
   '.qg-f textarea{min-height:70px;resize:vertical}.qg-two{display:grid;grid-template-columns:90px 1fr;gap:10px}.qg-msg{font-size:13px;margin-top:8px;color:#f3d38a}';
  function style(){if(document.getElementById('qgCss'))return;const s=document.createElement('style');s.id='qgCss';s.textContent=css;document.head.append(s)}
  const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
  const b=(x,c,f)=>{const e=el('button','qg-b '+(c||''),x);e.type='button';e.onclick=f;return e};
  const errText=e=>{const m=String((e&&(e.message||e.details))||e||'');if(/function .* does not exist|Could not find the function/i.test(m))return 'Chưa có chức năng quà trên máy chủ. Hãy chạy supabase_gifts.sql trong Supabase SQL Editor.';return m||'Có lỗi, bạn thử lại nhé.'};
  async function call(c,n,a){const r=await c.rpc(n,a||{});if(r.error)throw r.error;return r.data}
  const EMO=['🎁','🕯️','🍚','🍵','📿','🌿','🧣','📖','🎟️','💐'];

  function field(label,input){const l=el('label','qg-f',label);l.append(input);return l}
  function stockForm(c,g,done){
    const f=el('div','qg-row');f.append(el('h4','',g?'Sửa món quà':'Thêm món quà vào kho'));
    const name=el('input');name.maxLength=80;name.value=g?g.name:'';name.placeholder='Ví dụ: Nến thơm hoa sen';
    const emo=el('input');emo.maxLength=8;emo.value=g?g.emoji:'🎁';
    const pick=el('div','qg-acts');EMO.forEach(x=>pick.append(b(x,'',()=>{emo.value=x})));
    const desc=el('textarea');desc.maxLength=300;desc.value=g&&g.description||'';desc.placeholder='Vài dòng giới thiệu món quà';
    const red=el('textarea');red.maxLength=600;red.value=g&&g.redeem||'';red.placeholder='Cách nhận quà ngoài đời: địa chỉ, cách dùng mã, hạn dùng…';
    const qty=el('input');qty.type='number';qty.min='0';qty.max='10000';qty.value=g?g.quantity:'1';
    const codes=el('textarea');codes.placeholder='Mỗi dòng một mã. Để trống nếu quà không có mã.';
    const two=el('div','qg-two');two.append(field('Biểu tượng',emo),field('Tên món quà',name));
    f.append(two,pick,field('Giới thiệu (người nhận thấy khi quà tới)',desc),field('Cách nhận quà (chỉ gửi qua email sau khi mở quà)',red),field('Số lượng',qty),
      field(g?'Nạp thêm mã e-voucher (tuỳ chọn)':'Mã e-voucher (tuỳ chọn)',codes));
    const m=el('p','qg-msg');const acts=el('div','qg-acts');
    acts.append(b(g?'Lưu':'Thêm vào kho','p',async()=>{
      m.textContent='';if(!name.value.trim()){m.textContent='Hãy đặt tên món quà.';return}
      const n=parseInt(qty.value,10);if(!(n>=0)){m.textContent='Số lượng chưa đúng.';return}
      try{await call(c,'anyen_gift_stock_save',{p_id:g?g.id:null,p_name:name.value,p_emoji:emo.value,p_desc:desc.value,p_redeem:red.value,p_quantity:n,p_codes:codes.value.trim()?codes.value:null});done(g?'Đã lưu món quà.':'Đã thêm vào kho.')}
      catch(e){m.textContent=errText(e)}
    }));
    if(g)acts.append(b('Huỷ','',()=>done()));
    f.append(acts,m);return f;
  }
  async function stock(host,c,opt){
    style();opt=opt||{};host.replaceChildren();const box=el('div','qg-box');host.append(box);
    const m=el('p','qg-msg');
    const reload=t=>stock(host,c,opt).then(()=>{if(t){const x=host.querySelector('.qg-top-msg');if(x)x.textContent=t}});
    let list;try{list=await call(c,'anyen_gift_stock_list')}catch(e){box.append(el('p','qg-msg',errText(e)));return}
    m.className='qg-msg qg-top-msg';box.append(m);
    box.append(el('p','qg-mut',opt.admin?'Quà admin nhập vào Kho quà Làng Yên, đứng tên Ông già Noel, dùng để trao theo ước nguyện. Bên dưới là kho của từng nhà tài trợ để bạn theo dõi. Mùa quà kết thúc ngày 6/1/2027.':'Kho quà của bạn. Bạn trao quà cảm ơn cho người đã tham gia hoạt động ở gian hàng của bạn. Mùa quà kết thúc ngày 6/1/2027.'));
    if(!list.length)box.append(el('p','qg-mut','Kho đang trống.'));
    const n=x=>+x||0,given=g=>n(g.pending)+n(g.opened);
    const groups=[];list.forEach(g=>{const k=g.sponsor?g.giver:'Làng Yên';let G=groups.find(x=>x.k===k);if(!G){G={k,items:[]};groups.push(G)}G.items.push(g)});
    const sum=(G)=>{const live=G.items.filter(g=>g.active!==false);const t={q:0,r:0,p:0,o:0};G.items.forEach(g=>{t.p+=n(g.pending);t.o+=n(g.opened)});live.forEach(g=>{t.q+=n(g.quantity);t.r+=n(g.remaining)});return t};
    groups.forEach(G=>{
      const t=sum(G);const h=el('div','qg-row');h.style.background='rgba(216,181,107,.12)';
      h.append(el('h4','',(G.k==='Làng Yên'?'🎄 Kho quà Làng Yên (Ông già Noel)':'🤝 Kho quà '+G.k)));
      h.append(el('div','','Còn '+t.r+' món · Đã tặng '+(t.p+t.o)+' món ('+t.o+' đã mở, '+t.p+' chờ mở)'));
      box.append(h);
      G.items.forEach(g=>{
      const d=el('div','qg-row');d.append(el('h4','',g.emoji+' '+g.name+(g.active===false?' · đã ẩn':'')));
      d.append(el('div','','Còn '+n(g.remaining)+'/'+n(g.quantity)+' · Đã tặng '+given(g)+' ('+n(g.opened)+' đã mở, '+n(g.pending)+' chờ mở)'));
      d.append(el('div','qg-mut',(n(g.returned)?n(g.returned)+' lượt được trả lại và đã về kho':'')+(g.codes_free?(n(g.returned)?' · ':'')+g.codes_free+' mã chưa dùng':'')));
      if(g.description)d.append(el('p','',g.description));
      if(g.redeem)d.append(el('p','qg-mut','Cách nhận: '+g.redeem));
      const a=el('div','qg-acts');
      if(g.active!==false&&(g.mine||opt.admin)){a.append(b('Sửa','',()=>{d.replaceWith(stockForm(c,g,reload))}));
        a.append(b('Ẩn khỏi kho','d',async()=>{if(!confirm('Ẩn "'+g.name+'" khỏi kho? Quà đã trao vẫn giữ nguyên.'))return;try{await call(c,'anyen_gift_stock_hide',{p_id:g.id});reload('Đã ẩn món quà.')}catch(e){m.textContent=errText(e)}}))}
      d.append(a);box.append(d);
      });
    });
    const nf=stockForm(c,null,reload);if(opt.admin)nf.firstChild.textContent='Thêm món quà vào Kho quà Làng Yên';box.append(nf);
  }
  // nút trao quà cho một người
  async function award(host,c,userId,opt){
    style();opt=opt||{};host.replaceChildren();
    let list;try{list=(await call(c,'anyen_gift_stock_list')).filter(g=>g.active!==false&&g.remaining>0&&(opt.admin?!g.sponsor:g.mine))}catch(e){host.append(el('p','qg-msg',errText(e)));return}
    if(!list.length){host.append(el('p','qg-mut','Kho chưa có món quà nào còn số lượng.'));return}
    const sel=el('select','qg-sel');list.forEach(g=>{const o=el('option','',g.emoji+' '+g.name+' (còn '+g.remaining+')');o.value=g.id;sel.append(o)});
    const msg=el('input');msg.maxLength=300;msg.placeholder=opt.admin?'Lời nhắn của Ông già Noel (tuỳ chọn)':'Lời cảm ơn (tuỳ chọn)';
    const m=el('p','qg-msg');const a=el('div','qg-acts');
    a.append(b('Trao quà','p',async function(){this.disabled=true;m.textContent='';
      try{await call(c,'anyen_award_gift',{p_user:userId,p_stock:sel.value,p_message:msg.value.trim()||null});m.textContent='Đã trao quà. Quà sẽ nằm trong Túi An Yên của người nhận ở lần vào trang tới.';if(opt.onDone)setTimeout(opt.onDone,1200)}
      catch(e){this.disabled=false;m.textContent=errText(e)}}),b('Đóng','',()=>{host.replaceChildren()}));
    host.append(field('Món quà',sel),field('Lời nhắn',msg),a,m);
  }
  // nhà tài trợ: người đã tham gia hoạt động ở gian (không có email)
  async function visitors(host,c){
    style();host.replaceChildren();
    let v;try{v=await call(c,'anyen_sponsor_list_visitors')}catch(e){host.append(el('p','qg-msg',errText(e)));return}
    host.append(el('p','qg-mut',v.length?v.length+' người đã tham gia hoạt động ở gian của bạn (chỉ tính người đăng nhập bằng email).':'Chưa có ai tham gia hoạt động ở gian của bạn.'));
    v.forEach(p=>{const d=el('div','qg-row');d.append(el('h4','',p.name),el('div','qg-mut','Tham gia: '+new Date(p.at).toLocaleString('vi-VN')+(p.has_gift?' · đang giữ một món quà':'')));
      const slot=el('div');const a=el('div','qg-acts');
      if(!p.has_gift)a.append(b('🎁 Gửi quà cảm ơn','p',()=>award(slot,c,p.user_id,{onDone:()=>visitors(host,c)})));
      d.append(a,slot);host.append(d)});
  }
  window.anyenGiftUI={stock,award,visitors,errText};
})();
