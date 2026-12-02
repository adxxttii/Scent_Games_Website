// Edit product names, prices and image paths here. Null means price not supplied.
const products = [
  {id:'blue-drip', name:'Blue Drip', note:'Fresh · Citrus & Marine', price:null, image:''},
  {id:'rich-af', name:'Rich AF', note:'Woody · Amber & Spice', price:null, image:''},
  {id:'what-if', name:'What If', note:'Fresh · Airy & Crisp', price:null, image:''},
  {id:'lush-muse', name:'Lush Muse', note:'Floral · Velvet Rose', price:null, image:''},
  {id:'vanillicious', name:'Vanillicious', note:'Vanilla · Warm Gourmand', price:null, image:''},
  {id:'rouge-fantasy', name:'Rouge Fantasy', note:'Floral · Spiced Rouge', price:null, image:''}
];
// Edit UGC posts here. Add an image or video path to replace the editorial card art.
const ugcPosts = [
  {
    id:'ugc-1',
    handle:'@ananya.wears',
    type:'Reel',
    quote:'“Two spritzes before coffee and it still lingers by 8 PM.”',
    caption:'Morning routine featuring Blue Drip for crisp, clean energy all day.',
    productId:'blue-drip',
    gradient:'linear-gradient(160deg,#7b9aa2,#395058)',
    image:''
  },
  {
    id:'ugc-2',
    handle:'@kabir.edit',
    type:'Photo',
    quote:'“Warm, sweet without being heavy — my new cold-weather staple.”',
    caption:'Layering Vanillicious over cedarwood oil for an effortless evening trail.',
    productId:'vanillicious',
    gradient:'linear-gradient(160deg,#cbb289,#735b3d)',
    image:''
  },
  {
    id:'ugc-3',
    handle:'@meera.daily',
    type:'Reel',
    quote:'“Someone asked what I was wearing before I even reached the elevator.”',
    caption:'Date-night rotation: Rich AF paired with minimal gold and silk.',
    productId:'rich-af',
    gradient:'linear-gradient(160deg,#9c7c5e,#453427)',
    image:''
  },
  {
    id:'ugc-4',
    handle:'@rohan_vibes',
    type:'Photo',
    quote:'“Soft floral with an edge. Bottle stays in my carry-on.”',
    caption:'Weekend getaway essentials anchored by Lush Muse.',
    productId:'lush-muse',
    gradient:'linear-gradient(160deg,#c1909e,#673f4b)',
    image:''
  }
];
const money = p => p == null ? 'Price to be added' : new Intl.NumberFormat('en-IN',{style:'currency',currency:'INR'}).format(p);
let bag = {};
try { bag = JSON.parse(localStorage.getItem('sg-bag') || '{}'); } catch {}
function save(){try{localStorage.setItem('sg-bag',JSON.stringify(bag));}catch{} document.querySelectorAll('[data-count]').forEach(e=>e.textContent=Object.values(bag).reduce((a,b)=>a+b,0));}
function add(id){bag[id]=(bag[id]||0)+1;save();}
function picture(p){return p.image ? `<img src="${p.image}" alt="${p.name}">` : '<div class="placeholder">SG.</div>';}
const grid=document.querySelector('#product-grid');
if(grid) grid.innerHTML=products.map(p=>`<article class="product-card"><a class="product-image" href="product.html?id=${p.id}">${picture(p)}</a><div class="product-info"><a href="product.html?id=${p.id}"><h3>${p.name}</h3></a><p>${money(p.price)}</p><button class="btn outline" data-buy="${p.id}">Add to bag</button></div></article>`).join('');

// Build Your Own Bundle (3-scent trio)
const BUNDLE_SIZE = 3;
const BUNDLE_DISCOUNT = 0.15;
let bundleSelection = [];
const bundleGrid = document.querySelector('#bundle-grid');
const bundleSlots = document.querySelector('#bundle-slots');
const bundleStatus = document.querySelector('#bundle-status');
const bundleTotal = document.querySelector('#bundle-total');
const bundleAddBtn = document.querySelector('#bundle-add');
const bundleClearBtn = document.querySelector('#bundle-clear');
const bundleFeedback = document.querySelector('#bundle-feedback');

function renderBundle(){
  if(!bundleGrid || !bundleSlots) return;
  const counts = bundleSelection.reduce((acc,id)=>{acc[id]=(acc[id]||0)+1;return acc;},{});
  const full = bundleSelection.length >= BUNDLE_SIZE;
  bundleGrid.innerHTML = products.map(p=>{
    const count = counts[p.id] || 0;
    return `<article class="bundle-card${count ? ' is-selected' : ''}">
      <div class="bundle-thumb">
        ${picture(p)}
        ${count ? `<span class="bundle-count-badge">${count} in trio</span>` : ''}
      </div>
      <div class="bundle-meta">
        <h3>${p.name}</h3>
        <p class="bundle-note">${p.note || ''}</p>
      </div>
      <div class="bundle-actions">
        ${count ? `<button class="bundle-step" type="button" data-bundle-dec="${p.id}" aria-label="Remove one ${p.name}">−</button>` : ''}
        <button class="btn outline" type="button" data-bundle-inc="${p.id}" ${full ? 'disabled' : ''}>${full ? 'Trio full' : '+ Add'}</button>
      </div>
    </article>`;
  }).join('');

  bundleSlots.innerHTML = Array.from({length:BUNDLE_SIZE}, (_,i)=>{
    const id = bundleSelection[i];
    const p = products.find(item=>item.id===id);
    if(!p) return `<div class="bundle-slot"><span class="bundle-slot-empty">Slot ${i+1} — Pick a scent</span></div>`;
    return `<div class="bundle-slot filled">
      <div class="bundle-slot-info"><span class="bundle-swatch">${p.image ? `<img src="${p.image}" alt="">` : 'SG.'}</span><strong>${p.name}</strong></div>
      <button class="bundle-remove" type="button" data-bundle-remove-idx="${i}" aria-label="Remove ${p.name} from slot ${i+1}">×</button>
    </div>`;
  }).join('');

  const remaining = BUNDLE_SIZE - bundleSelection.length;
  if(bundleStatus) bundleStatus.textContent = remaining ? `Select ${remaining} more fragrance${remaining>1?'s':''} to complete your bundle` : 'Trio complete — 15% bundle savings unlocked';
  if(bundleTotal){
    if(remaining){
      bundleTotal.textContent = 'Select 3 scents';
    } else {
      const picked = bundleSelection.map(id=>products.find(p=>p.id===id));
      const allPriced = picked.every(p=>p && typeof p.price === 'number');
      if(allPriced){
        const subtotal = picked.reduce((sum,p)=>sum+p.price,0);
        bundleTotal.innerHTML = `<s>${money(subtotal)}</s> ${money(subtotal*(1-BUNDLE_DISCOUNT))}`;
      } else {
        bundleTotal.textContent = '15% off applied (price to be added)';
      }
    }
  }
  if(bundleAddBtn){
    bundleAddBtn.disabled = remaining > 0;
    bundleAddBtn.textContent = remaining ? `Select ${BUNDLE_SIZE} scents (${bundleSelection.length}/${BUNDLE_SIZE})` : 'Add bundle to bag';
  }
  if(bundleClearBtn) bundleClearBtn.hidden = bundleSelection.length === 0;
}

// UGC Community Grid & Modal
const ugcGrid = document.querySelector('#ugc-grid');
const ugcModal = document.querySelector('#ugc-modal');
function renderUgcVisual(post){
  if(post.image) return `<img src="${post.image}" alt="Community post by ${post.handle}">`;
  return `<div class="ugc-art" style="background:${post.gradient}">
    <span class="ugc-badge">${post.type}</span>
    <span class="ugc-art-quote">${post.quote}</span>
  </div>`;
}
if(ugcGrid){
  ugcGrid.innerHTML = ugcPosts.map(post=>{
    const p = products.find(item=>item.id===post.productId);
    return `<article class="ugc-card">
      <button class="ugc-media" type="button" data-ugc-open="${post.id}" aria-label="View post by ${post.handle}">
        ${renderUgcVisual(post)}
        <span class="ugc-handle">${post.handle}</span>
      </button>
      <div class="ugc-body">
        <p class="ugc-caption">${post.caption}</p>
        ${p ? `<a class="ugc-tag" href="product.html?id=${p.id}"><span>Wearing: <strong>${p.name}</strong></span><span>Shop →</span></a>` : ''}
      </div>
    </article>`;
  }).join('');
}
function openUgcModal(id){
  if(!ugcModal) return;
  const post = ugcPosts.find(item=>item.id===id);
  if(!post) return;
  const p = products.find(item=>item.id===post.productId);
  ugcModal.innerHTML = `<div class="ugc-modal-inner">
    <div class="ugc-modal-media">${renderUgcVisual(post)}</div>
    <div class="ugc-modal-copy">
      <button class="ugc-modal-close" type="button" data-ugc-close aria-label="Close post">×</button>
      <p class="eyebrow">${post.handle} · ${post.type}</p>
      <h3>${post.quote}</h3>
      <p>${post.caption}</p>
      ${p ? `<div class="ugc-modal-actions">
        <button class="btn" type="button" data-buy="${p.id}">Add ${p.name} to bag</button>
        <a class="btn outline" href="product.html?id=${p.id}">View ${p.name}</a>
      </div>` : ''}
    </div>
  </div>`;
  if(typeof ugcModal.showModal === 'function') ugcModal.showModal();
  else ugcModal.setAttribute('open','');
}
ugcModal?.addEventListener('click',e=>{
  if(e.target === ugcModal || e.target.closest('[data-ugc-close]')){
    if(typeof ugcModal.close === 'function') ugcModal.close();
    else ugcModal.removeAttribute('open');
  }
});

const detail=document.querySelector('#product-detail');
if(detail){const p=products.find(p=>p.id===new URLSearchParams(location.search).get('id'));detail.innerHTML=p?`<div class="gallery"><div class="product-image">${picture(p)}</div></div><div class="details"><p class="eyebrow">SCENT GAMES</p><h1>${p.name}</h1><p class="price">${money(p.price)}</p><button class="btn" data-buy="${p.id}">Add to bag</button></div>`:'<p>Product not found.</p>';}
function renderCart(){const el=document.querySelector('#cart-items');if(!el)return;el.innerHTML=products.filter(p=>bag[p.id]>0).map(p=>`<div class="cart-row"><div><h3>${p.name}</h3><p>${money(p.price)} × ${bag[p.id]}</p><button class="btn outline" data-remove="${p.id}">Remove one</button></div></div>`).join('')||'<p>Your bag is empty.</p>';}
document.addEventListener('click',e=>{
  const inc=e.target.closest('[data-bundle-inc]');
  if(inc && bundleSelection.length<BUNDLE_SIZE){bundleSelection.push(inc.dataset.bundleInc);if(bundleFeedback)bundleFeedback.textContent='';renderBundle();return;}
  const dec=e.target.closest('[data-bundle-dec]');
  if(dec){const idx=bundleSelection.lastIndexOf(dec.dataset.bundleDec);if(idx>-1)bundleSelection.splice(idx,1);if(bundleFeedback)bundleFeedback.textContent='';renderBundle();return;}
  const remIdx=e.target.closest('[data-bundle-remove-idx]');
  if(remIdx){bundleSelection.splice(Number(remIdx.dataset.bundleRemoveIdx),1);if(bundleFeedback)bundleFeedback.textContent='';renderBundle();return;}
  if(e.target.closest('#bundle-clear')){bundleSelection=[];if(bundleFeedback)bundleFeedback.textContent='';renderBundle();return;}
  if(e.target.closest('#bundle-add') && bundleSelection.length===BUNDLE_SIZE){
    bundleSelection.forEach(id=>{bag[id]=(bag[id]||0)+1;});
    save();
    bundleSelection=[];
    renderBundle();
    if(bundleFeedback)bundleFeedback.textContent='Your 3-scent bundle has been added to your bag.';
    return;
  }
  const ugcBtn=e.target.closest('[data-ugc-open]');
  if(ugcBtn){openUgcModal(ugcBtn.dataset.ugcOpen);return;}
  const b=e.target.closest('[data-buy]');if(b){add(b.dataset.buy);b.textContent='Added to bag';}
  const r=e.target.closest('[data-remove]');if(r){bag[r.dataset.remove]=Math.max(0,(bag[r.dataset.remove]||0)-1);save();renderCart();}
});
document.querySelector('#newsletter')?.addEventListener('submit',e=>{e.preventDefault();document.querySelector('#newsletter-message').textContent='Demo only — connect an email service to subscribe.';});
save();renderBundle();renderCart();
