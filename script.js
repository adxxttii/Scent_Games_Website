// Edit product names, prices and image paths here. Null means price not supplied.
const products = [
  {
    id:'blue-drip',
    name:'Blue Drip',
    category:'Fresh',
    note:'Fresh · Citrus & Marine',
    tagline:'Crisp sea spray cut with cold-pressed bergamot and clean mineral musk.',
    description:'Built for bright mornings and high-energy days, Blue Drip opens with chilled citrus zest before settling into an effortless coastal breeze and skin-warm cedar.',
    notes:{top:'Bergamot, Crushed Mint, Sea Salt', heart:'Marine Accord, White Lavender, Neroli', base:'Driftwood, Clean Musk, Ambergris'},
    concentration:'Eau de Parfum',
    longevity:'7–9 hours',
    sillage:'Moderate',
    sizes:['50 ml', '100 ml'],
    wearTip:'Mist twice on pulse points after a morning shower; layers cleanly with Blue Drip or woody bases for evening depth.',
    gradient:'linear-gradient(155deg,#a9c4ca 0%,#638690 55%,#2e454d 100%)',
    price:null,
    image:''
  },
  {
    id:'rich-af',
    name:'Rich AF',
    category:'Woody',
    note:'Woody · Amber & Spice',
    tagline:'Smoked cardamom and golden amber anchored by dark sandalwood.',
    description:'Confident, nocturnal, and unapologetically warm. Rich AF wraps spiced saffron and resinous labdanum around creamy Mysore sandalwood for a lingering evening trail.',
    notes:{top:'Black Cardamom, Saffron, Pink Pepper', heart:'Roasted Tonka, Cashmere Wood, Labdanum', base:'Sandalwood, Golden Amber, Vetiver'},
    concentration:'Eau de Parfum',
    longevity:'9–12 hours',
    sillage:'Strong',
    sizes:['50 ml', '100 ml'],
    wearTip:'Apply to collarbones and wrists 15 minutes before heading out so the spiced amber heart blooms on warm skin.',
    gradient:'linear-gradient(155deg,#a68b70 0%,#6e523a 55%,#322318 100%)',
    price:null,
    image:''
  },
  {
    id:'what-if',
    name:'What If',
    category:'Fresh',
    note:'Fresh · Airy & Crisp',
    tagline:'Weightless pear blossom, rain-washed linen, and white tea.',
    description:'Curious and quietly magnetic, What If captures the pause before a bold move—sheer green tea steam lifted by crisp pear and velvety ambrette seed.',
    notes:{top:'Green Pear, Yuzu Peel, White Tea', heart:'Iris Mist, Rain Linen, Violet Leaf', base:'Ambrette Seed, Blond Woods, Sheer Musk'},
    concentration:'Eau de Parfum',
    longevity:'6–8 hours',
    sillage:'Intimate to Moderate',
    sizes:['50 ml', '100 ml'],
    wearTip:'Ideal for everyday signature wear or close-quarters settings; mist lightly on hairbrush or scarf for an airy aura.',
    gradient:'linear-gradient(155deg,#c7d6d5 0%,#8ea6a8 55%,#4f6468 100%)',
    price:null,
    image:''
  },
  {
    id:'lush-muse',
    name:'Lush Muse',
    category:'Floral',
    note:'Floral · Velvet Rose',
    tagline:'Dewy Damask rose petals pressed into pink pepper and cashmere.',
    description:'A modern floral with dark velvet edges. Lush Muse pairs bright lychee and crushed rose with warm suede and patchouli so it feels sculptural rather than powdery.',
    notes:{top:'Lychee, Pink Peppercorn, Mandarin', heart:'Damask Rose, Peony, Geranium Leaf', base:'White Suede, Patchouli Heart, Soft Vanilla'},
    concentration:'Eau de Parfum',
    longevity:'8–10 hours',
    sillage:'Moderate to Strong',
    sizes:['50 ml', '100 ml'],
    wearTip:'Wear solo for effortless polish or layer over Vanillicious to turn the rose heart plush and gourmand.',
    gradient:'linear-gradient(155deg,#d7b2bc 0%,#9d6a79 55%,#522e39 100%)',
    price:null,
    image:''
  },
  {
    id:'vanillicious',
    name:'Vanillicious',
    category:'Vanilla',
    note:'Vanilla · Warm Gourmand',
    tagline:'Whipped Madagascar vanilla bean warmed with toasted almond and benzoin.',
    description:'Indulgent without tipping overly sweet. Vanillicious balances smoky vanilla pod and caramelized sugar crystals with dry cedarwood and creamy skin musk.',
    notes:{top:'Toasted Almond, Mandarin Zest, Milk Accord', heart:'Madagascar Vanilla, Heliotrope, Brown Sugar', base:'Benzoin Resin, Cedarwood, Creamy Musk'},
    concentration:'Eau de Parfum',
    longevity:'8–11 hours',
    sillage:'Moderate to Strong',
    sizes:['50 ml', '100 ml'],
    wearTip:'Our favorite layering base—pair underneath Rich AF or Lush Muse to soften spice and boost longevity.',
    gradient:'linear-gradient(155deg,#e6d4b4 0%,#b89b6d 55%,#5c482c 100%)',
    price:null,
    image:''
  },
  {
    id:'rouge-fantasy',
    name:'Rouge Fantasy',
    category:'Floral',
    note:'Floral · Spiced Rouge',
    tagline:'Red plum, jasmine sambac, and molten ambergris.',
    description:'Hypnotic and luminous from first spray to midnight dry-down. Rouge Fantasy weaves tart red berries and night-blooming jasmine over caramelized cedar.',
    notes:{top:'Blood Orange, Red Plum, Crushed Saffron', heart:'Jasmine Sambac, Red Osmanthus, Fir Balsam', base:'Molten Amber, Burnt Sugar, Oakmoss'},
    concentration:'Eau de Parfum',
    longevity:'9–12 hours',
    sillage:'Strong',
    sizes:['50 ml', '100 ml'],
    wearTip:'One to two sprays go a long way; best worn on pulse points when you want an unforgettable statement trail.',
    gradient:'linear-gradient(155deg,#cf9ba2 0%,#8d4551 55%,#451b23 100%)',
    price:null,
    image:''
  }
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
function add(id, qty = 1){bag[id]=(bag[id]||0)+qty;save();}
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
function renderPdpStage(p, view){
  if(view==='bottle' && p.image) return `<img src="${p.image}" alt="${p.name}">`;
  if(view==='notes'){
    return `<div class="pdp-art pdp-art-notes" style="background:${p.gradient}">
      <span class="pdp-art-eyebrow">${p.category.toUpperCase()} · OLFACTIVE PYRAMID</span>
      <div class="pdp-art-pyramid">
        <div><small>TOP</small><strong>${p.notes.top}</strong></div>
        <div><small>HEART</small><strong>${p.notes.heart}</strong></div>
        <div><small>BASE</small><strong>${p.notes.base}</strong></div>
      </div>
      <span class="pdp-art-foot">${p.concentration}</span>
    </div>`;
  }
  if(view==='mood'){
    return `<div class="pdp-art pdp-art-mood" style="background:${p.gradient}">
      <span class="pdp-art-eyebrow">WEAR PROFILE</span>
      <p class="pdp-art-quote">“${p.tagline}”</p>
      <div class="pdp-art-stats">
        <span>Longevity: ${p.longevity}</span>
        <span>Sillage: ${p.sillage}</span>
      </div>
    </div>`;
  }
  return `<div class="pdp-art" style="background:${p.gradient}">
    <span class="pdp-art-eyebrow">SCENT GAMES · ${p.category.toUpperCase()}</span>
    <div class="pdp-art-monogram">
      <span class="pdp-bottle-cap"></span>
      <div class="pdp-bottle-body">
        <small>SCENT GAMES</small>
        <strong>${p.name}</strong>
        <span>${p.concentration}</span>
      </div>
    </div>
    <span class="pdp-art-foot">${p.note}</span>
  </div>`;
}

if(detail){
  const params=new URLSearchParams(location.search);
  const requestedId=params.get('id');
  const p=requestedId ? products.find(item=>item.id===requestedId) : products[0];
  const breadcrumb=document.querySelector('#product-breadcrumb');
  const switcher=document.querySelector('#product-switcher');
  const relatedEl=document.querySelector('#related-products');
  const pdpUgcEl=document.querySelector('#product-ugc');

  if(switcher){
    switcher.innerHTML=products.map(item=>`<a class="pdp-pill${p && item.id===p.id ? ' is-active' : ''}" href="product.html?id=${item.id}">${item.name}</a>`).join('');
  }

  if(!p){
    document.title='Scent Games | Fragrance Not Found';
    if(breadcrumb) breadcrumb.innerHTML='<a href="index.html">Home</a> <span>/</span> <a href="index.html#products">Shop</a> <span>/</span> <span>Not found</span>';
    detail.innerHTML=`<div class="pdp-empty">
      <p class="eyebrow">SCENT GAMES</p>
      <h1>Fragrance not found</h1>
      <p>We could not find that scent. Choose one of our signature fragrances below or return to the full collection.</p>
      <a class="btn" href="product.html?id=${products[0].id}">Explore ${products[0].name}</a>
    </div>`;
  } else {
    document.title=`Scent Games | ${p.name}`;
    if(breadcrumb) breadcrumb.innerHTML=`<a href="index.html">Home</a> <span>/</span> <a href="index.html#products">Shop</a> <span>/</span> <span>${p.name}</span>`;
    const sizes=p.sizes || ['50 ml', '100 ml'];
    const views=[
      {id:'bottle', label:p.image ? 'Bottle' : 'Signature'},
      {id:'notes', label:'Notes'},
      {id:'mood', label:'Profile'}
    ];
    detail.innerHTML=`
      <div class="gallery">
        <div class="pdp-stage" id="pdp-stage">${renderPdpStage(p, 'bottle')}</div>
        <div class="pdp-thumbs" role="tablist" aria-label="Fragrance views">
          ${views.map((v,i)=>`<button class="pdp-thumb${i===0?' is-active':''}" type="button" data-pdp-view="${v.id}" aria-pressed="${i===0?'true':'false'}">
            <span class="pdp-thumb-swatch" style="background:${p.gradient}">${i===0 && p.image ? `<img src="${p.image}" alt="">` : v.label.slice(0,1)}</span>
            <span>${v.label}</span>
          </button>`).join('')}
        </div>
      </div>
      <div class="details">
        <p class="eyebrow">SCENT GAMES · ${p.category.toUpperCase()}</p>
        <h1>${p.name}</h1>
        <p class="pdp-note-line">${p.note}</p>
        <p class="price">${money(p.price)}</p>
        <p class="pdp-desc">${p.description}</p>

        <div class="pdp-notes-card">
          <div class="pdp-notes-head">
            <span class="eyebrow">OLFACTORY NOTES</span>
            <span class="pdp-conc">${p.concentration}</span>
          </div>
          <div class="pdp-notes-grid">
            <div><small>Top</small><strong>${p.notes.top}</strong></div>
            <div><small>Heart</small><strong>${p.notes.heart}</strong></div>
            <div><small>Base</small><strong>${p.notes.base}</strong></div>
          </div>
          <div class="pdp-specs">
            <span><strong>Longevity:</strong> ${p.longevity}</span>
            <span><strong>Sillage:</strong> ${p.sillage}</span>
          </div>
        </div>

        <div class="pdp-option-group">
          <span class="pdp-option-label">Bottle size</span>
          <div class="pdp-sizes" role="group" aria-label="Select bottle size">
            ${sizes.map((s,i)=>`<button class="pdp-size${i===0?' is-active':''}" type="button" data-pdp-size="${s}" aria-pressed="${i===0?'true':'false'}">${s}</button>`).join('')}
          </div>
        </div>

        <div class="pdp-purchase">
          <div class="pdp-qty" aria-label="Quantity selector">
            <button type="button" data-qty-dec aria-label="Decrease quantity">−</button>
            <input type="number" id="pdp-qty-input" value="1" min="1" max="10" aria-label="Quantity">
            <button type="button" data-qty-inc aria-label="Increase quantity">+</button>
          </div>
          <button class="btn pdp-add-btn" type="button" data-pdp-buy="${p.id}">Add to bag</button>
        </div>
        <p class="pdp-feedback" id="pdp-feedback" aria-live="polite"></p>

        <div class="pdp-bundle-banner">
          <div>
            <strong>Play Your Way · Save 15%</strong>
            <p>Pair ${p.name} with any 2 scents in our Build Your Own Trio.</p>
          </div>
          <a class="btn outline" href="index.html#bundle">Build trio</a>
        </div>

        <div class="pdp-accordions">
          <details open>
            <summary>Fragrance Notes &amp; Mood</summary>
            <p>${p.tagline} Top notes of ${p.notes.top.toLowerCase()} open into ${p.notes.heart.toLowerCase()}, resting on ${p.notes.base.toLowerCase()}.</p>
          </details>
          <details>
            <summary>How to Wear &amp; Layer</summary>
            <p>${p.wearTip}</p>
          </details>
          <details>
            <summary>Shipping &amp; Returns</summary>
            <p>Demo storefront preview. Connect your Shopify or checkout provider to enable live shipping rates and order fulfillment.</p>
          </details>
        </div>
      </div>`;

    detail.addEventListener('click', e=>{
      const viewBtn=e.target.closest('[data-pdp-view]');
      if(viewBtn){
        const stage=document.querySelector('#pdp-stage');
        if(stage) stage.innerHTML=renderPdpStage(p, viewBtn.dataset.pdpView);
        detail.querySelectorAll('[data-pdp-view]').forEach(btn=>{
          const active=btn===viewBtn;
          btn.classList.toggle('is-active', active);
          btn.setAttribute('aria-pressed', active ? 'true' : 'false');
        });
        return;
      }
      const sizeBtn=e.target.closest('[data-pdp-size]');
      if(sizeBtn){
        detail.querySelectorAll('[data-pdp-size]').forEach(btn=>{
          const active=btn===sizeBtn;
          btn.classList.toggle('is-active', active);
          btn.setAttribute('aria-pressed', active ? 'true' : 'false');
        });
        return;
      }
      const qtyInput=document.querySelector('#pdp-qty-input');
      if(e.target.closest('[data-qty-dec]') && qtyInput){
        qtyInput.value=String(Math.max(1, (parseInt(qtyInput.value,10)||1)-1));
        return;
      }
      if(e.target.closest('[data-qty-inc]') && qtyInput){
        qtyInput.value=String(Math.min(10, (parseInt(qtyInput.value,10)||1)+1));
        return;
      }
      const pdpBuy=e.target.closest('[data-pdp-buy]');
      if(pdpBuy){
        const qty=Math.max(1, Math.min(10, parseInt(qtyInput?.value,10)||1));
        const activeSize=detail.querySelector('.pdp-size.is-active')?.dataset.pdpSize || sizes[0];
        add(p.id, qty);
        pdpBuy.textContent='Added to bag';
        const fb=document.querySelector('#pdp-feedback');
        if(fb) fb.innerHTML=`Added ${qty} × ${p.name} (${activeSize}) to your bag. <a href="cart.html">View bag →</a>`;
      }
    });

    if(pdpUgcEl){
      const matchingPosts=ugcPosts.filter(post=>post.productId===p.id);
      const postsToShow=matchingPosts.length ? matchingPosts : ugcPosts.slice(0, 2);
      pdpUgcEl.innerHTML=`<div class="pdp-ugc-head">
        <div>
          <p class="eyebrow">COMMUNITY NOTES</p>
          <h2>${matchingPosts.length ? `Seen wearing ${p.name}` : 'From the Scent Games community'}</h2>
        </div>
        <a class="btn outline" href="index.html#ugc">View all posts</a>
      </div>
      <div class="pdp-ugc-list">
        ${postsToShow.map(post=>`<article class="pdp-ugc-card">
          <div class="pdp-ugc-media">${renderUgcVisual(post)}</div>
          <div class="pdp-ugc-copy">
            <p class="eyebrow">${post.handle}</p>
            <p>${post.caption}</p>
          </div>
        </article>`).join('')}
      </div>`;
    }
  }

  if(relatedEl){
    const related=products.filter(item=>!p || item.id!==p.id).slice(0, 4);
    relatedEl.innerHTML=related.map(item=>`<article class="product-card">
      <a class="product-image" href="product.html?id=${item.id}">${picture(item)}</a>
      <div class="product-info">
        <a href="product.html?id=${item.id}"><h3>${item.name}</h3></a>
        <p class="pdp-card-note">${item.note}</p>
        <p>${money(item.price)}</p>
        <button class="btn outline" data-buy="${item.id}">Add to bag</button>
      </div>
    </article>`).join('');
  }
}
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
