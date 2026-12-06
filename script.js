// Edit product names, prices and image paths here. Null means price not supplied.
const products = [
  {
    id: 'blue-drip',
    name: 'Blue Drip',
    format: 'Extrait de Parfum',
    audience: 'Unisex',
    category: 'Fresh',
    note: 'Fresh · Citrus & Marine · Unisex',
    tagline: 'Crisp sea spray cut with cold-pressed bergamot and clean mineral musk.',
    description: 'Built for bright mornings and high-energy days, Blue Drip opens with chilled citrus zest before settling into an effortless coastal breeze and skin-warm cedar.',
    notes: { top: 'Bergamot, Crushed Mint, Sea Salt', heart: 'Marine Accord, White Lavender, Neroli', base: 'Driftwood, Clean Musk, Ambergris' },
    concentration: 'Extrait de Parfum (30% Oil)',
    longevity: '8–10 hours',
    sillage: 'Moderate',
    sizes: ['50 ml'],
    wearTip: 'Mist twice on pulse points after a morning shower; layers cleanly with woody bases for evening depth.',
    gradient: 'linear-gradient(155deg,#a9c4ca 0%,#638690 55%,#2e454d 100%)',
    price: 849,
    comparePrice: 1499,
    image: 'Amazon/Blue Drip/BLUE DRIP.jpg',
    images: ['Amazon/Blue Drip/BLUE DRIP.jpg']
  },
  {
    id: 'rich-af',
    name: 'Rich AF',
    format: 'Extrait de Parfum',
    audience: 'For Him',
    pairId: 'rich-af-solid',
    category: 'Woody',
    note: 'Woody · Oud, Saffron & Amberwood · For Him',
    tagline: 'Smoked agarwood and golden saffron anchored by dark oud and birch.',
    description: 'Confident, nocturnal, and unapologetically bold. Rich AF wraps smoky incense and saffron around a charcoal-patchouli heart and warm amberwood-oud dry-down.',
    notes: { top: 'Agarwood, Incense, Rose', heart: 'Saffron, Charcoal Accord, Patchouli', base: 'Amberwood, Oud, Birch' },
    concentration: 'Extrait de Parfum (30% Oil)',
    longevity: '10–12 hours',
    sillage: 'Strong',
    sizes: ['50 ml'],
    wearTip: 'Apply to collarbones and wrists 15 minutes before heading out so the saffron and amberwood heart blooms on warm skin.',
    gradient: 'linear-gradient(155deg,#a68b70 0%,#6e523a 55%,#322318 100%)',
    price: 849,
    comparePrice: 1499,
    image: 'Amazon/Rich AF/1.png',
    images: [
      'Amazon/Rich AF/1.png',
      'Amazon/Rich AF/2.png',
      'Amazon/Rich AF/3.png',
      'Amazon/Rich AF/8.png',
      'Amazon/Rich AF/4.png',
      'Amazon/Rich AF/5.png',
      'Amazon/Rich AF/6.png',
      'Amazon/Rich AF/7.png'
    ]
  },
  {
    id: 'what-if',
    name: 'What If',
    format: 'Extrait de Parfum',
    audience: 'For Him',
    pairId: 'what-if-solid',
    category: 'Fresh',
    note: 'Fresh · Vetiver, Leather & Cardamom · For Him',
    tagline: 'Crisp vetiver and citrus cut with dark leather, charcoal, and spiced lavender.',
    description: 'Curious and quietly magnetic, What If opens with bright vetiver and citrus musk before revealing an edgy black leather and charcoal core warmed by cardamom and jasmine.',
    notes: { top: 'Vetiver, Citrus, Musk', heart: 'Black Leather, Charcoal Accord', base: 'Cardamom, Jasmine, Lavender' },
    concentration: 'Extrait de Parfum (30% Oil)',
    longevity: '8–10 hours',
    sillage: 'Moderate to Strong',
    sizes: ['50 ml'],
    wearTip: 'Ideal for day-to-night wear; mist lightly on neck and wrists for a crisp opening with a smooth spiced trail.',
    gradient: 'linear-gradient(155deg,#c7d6d5 0%,#8ea6a8 55%,#4f6468 100%)',
    price: 949,
    comparePrice: 1499,
    image: 'Amazon/What IF/1.png',
    images: [
      'Amazon/What IF/1.png',
      'Amazon/What IF/2.png',
      'Amazon/What IF/3.png',
      'Amazon/What IF/8.png',
      'Amazon/What IF/4.png',
      'Amazon/What IF/5.png',
      'Amazon/What IF/6.png',
      'Amazon/What IF/7.png'
    ]
  },
  {
    id: 'lush-muse',
    name: 'Lush Muse',
    format: 'Extrait de Parfum',
    audience: 'For Her',
    category: 'Floral',
    note: 'Floral · Bulgarian Rose & White Freesia · For Her',
    tagline: 'Bright tangerine and white freesia draped over Bulgarian rose and creamy amber musk.',
    description: 'A luminous floral with modern warmth. Lush Muse opens with sparkling blackcurrant and tangerine before blooming into oriental lily and Bulgarian rose on a velvet amber-apricot base.',
    notes: { top: 'Tangerine, Blackcurrant, White Freesia', heart: 'Oriental Lily, Bulgarian Rose, Stephanotis', base: 'Creamy Musk, Lemon, Amber, Apricot Skin' },
    concentration: 'Extrait de Parfum (30% Oil)',
    longevity: '8–10 hours',
    sillage: 'Moderate to Strong',
    sizes: ['50 ml'],
    wearTip: 'Wear solo for effortless polish or layer over Vanillicious to turn the floral heart plush and gourmand.',
    gradient: 'linear-gradient(155deg,#d7b2bc 0%,#9d6a79 55%,#522e39 100%)',
    price: 899,
    comparePrice: 1499,
    image: 'Amazon/Lush Muse/1.png',
    images: [
      'Amazon/Lush Muse/1.png',
      'Amazon/Lush Muse/2.png',
      'Amazon/Lush Muse/3.png',
      'Amazon/Lush Muse/8.png',
      'Amazon/Lush Muse/4.png',
      'Amazon/Lush Muse/5.png',
      'Amazon/Lush Muse/6.png',
      'Amazon/Lush Muse/7.png'
    ]
  },
  {
    id: 'vanillicious',
    name: 'Vanillicious',
    format: 'Extrait de Parfum',
    audience: 'For Her',
    pairId: 'vanillicious-solid',
    category: 'Vanilla',
    note: 'Vanilla · Whipped Cream, Pastry & Cacao · For Her',
    tagline: 'Whipped vanilla bean and ripe peach melted into French pastry and dark cacao.',
    description: 'Indulgent without tipping overly sweet. Vanillicious layers creamy vanilla bean, osmanthus, and warm patisserie notes over rich vanilla absolute and roasted cacao.',
    notes: { top: 'Vanilla Bean, Whipped Cream, Peach', heart: 'French Pastry Accord, Osmanthus', base: 'Vanilla Absolute, Cacao' },
    concentration: 'Extrait de Parfum (30% Oil)',
    longevity: '9–11 hours',
    sillage: 'Moderate to Strong',
    sizes: ['50 ml'],
    wearTip: 'Our favorite layering base—pair underneath Rich AF or Lush Muse to soften spice and boost gourmand warmth.',
    gradient: 'linear-gradient(155deg,#e6d4b4 0%,#b89b6d 55%,#5c482c 100%)',
    price: 849,
    comparePrice: 1499,
    image: 'Amazon/Vanillicious/1.png',
    images: [
      'Amazon/Vanillicious/1.png',
      'Amazon/Vanillicious/2.png',
      'Amazon/Vanillicious/3.png',
      'Amazon/Vanillicious/8.png',
      'Amazon/Vanillicious/4.png',
      'Amazon/Vanillicious/5.png',
      'Amazon/Vanillicious/6.png',
      'Amazon/Vanillicious/7.png'
    ]
  },
  {
    id: 'rouge-fantasy',
    name: 'Rouge Fantasy',
    format: 'Extrait de Parfum',
    audience: 'Unisex',
    pairId: 'rouge-fantasy-solid',
    category: 'Floral',
    note: 'Floral · Black Cherry, Saffron & Amberwood · Unisex',
    tagline: 'Juicy black cherry and crimson saffron woven through peony, fir resin, and cedar.',
    description: 'Hypnotic and luminous from first spray to midnight dry-down. Rouge Fantasy pairs dark cherry and saffron jasmine with resinous amberwood over spun sugar and cedar.',
    notes: { top: 'Black Cherry, Saffron, Jasmine', heart: 'Amberwood, Peony, Fir Resin', base: 'Sugar, Cedar' },
    concentration: 'Extrait de Parfum (30% Oil)',
    longevity: '10–12 hours',
    sillage: 'Strong',
    sizes: ['50 ml'],
    wearTip: 'One to two sprays go a long way; best worn on pulse points when you want an unforgettable statement trail.',
    gradient: 'linear-gradient(155deg,#cf9ba2 0%,#8d4551 55%,#451b23 100%)',
    price: 849,
    comparePrice: 1499,
    image: 'Amazon/Rouge Fantasy/1.png',
    images: [
      'Amazon/Rouge Fantasy/1.png',
      'Amazon/Rouge Fantasy/2.png',
      'Amazon/Rouge Fantasy/3.png',
      'Amazon/Rouge Fantasy/8.png',
      'Amazon/Rouge Fantasy/4.png',
      'Amazon/Rouge Fantasy/5.png',
      'Amazon/Rouge Fantasy/6.png',
      'Amazon/Rouge Fantasy/7.png'
    ]
  },
  {
    id: 'rich-af-solid',
    name: 'Rich AF Solid Perfume',
    format: 'Solid Perfume',
    audience: 'For Him',
    pairId: 'rich-af',
    category: 'Woody',
    note: 'Solid Perfume · 10 g · Woody & Oud · For Him',
    tagline: 'Pocket-sized solid balm infused with Rich AF’s smoky oud, saffron, and amberwood.',
    description: 'Travel-ready and spill-proof in a sleek sliding tin. Swipe Rich AF Solid Perfume onto wrists and collarbones anytime for instant spiced wood and oud warmth on the go.',
    notes: { top: 'Agarwood, Incense, Rose', heart: 'Saffron, Charcoal Accord, Patchouli', base: 'Amberwood, Oud, Birch' },
    concentration: 'Solid Perfume Balm (10 g)',
    longevity: '6–8 hours',
    sillage: 'Intimate to Moderate',
    sizes: ['10 g'],
    wearTip: 'Warm a small amount on your fingertip and press onto pulse points behind ears, neck, and wrists.',
    gradient: 'linear-gradient(155deg,#a68b70 0%,#6e523a 55%,#322318 100%)',
    price: 299,
    comparePrice: 499,
    image: 'Amazon/Rich AF Solid Perfume/rich-af-solid-perfume-2156031.jpg',
    images: [
      'Amazon/Rich AF Solid Perfume/rich-af-solid-perfume-2156031.jpg',
      'Amazon/Rich AF Solid Perfume/rich-af-solid-perfume-1012513.png',
      'Amazon/Rich AF Solid Perfume/rich-af-solid-perfume-7211824.jpg',
      'Amazon/Rich AF Solid Perfume/rich-af-solid-perfume-2674768.jpg',
      'Amazon/Rich AF Solid Perfume/rich-af-solid-perfume-9089495.jpg',
      'Amazon/Rich AF Solid Perfume/rich-af-solid-perfume-2195676.jpg'
    ]
  },
  {
    id: 'what-if-solid',
    name: 'What If Solid Perfume',
    format: 'Solid Perfume',
    audience: 'For Him',
    pairId: 'what-if',
    category: 'Fresh',
    note: 'Solid Perfume · 10 g · Vetiver & Leather · For Him',
    tagline: 'Slide-tin solid balm carrying What If’s crisp vetiver, black leather, and cardamom.',
    description: 'Made for gym bags, flights, and desk drawers. What If Solid Perfume melts cleanly into skin for a grounded, long-wearing blend of citrus vetiver, leather, and spice.',
    notes: { top: 'Vetiver, Citrus, Musk', heart: 'Black Leather, Charcoal Accord', base: 'Cardamom, Jasmine, Lavender' },
    concentration: 'Solid Perfume Balm (10 g)',
    longevity: '6–8 hours',
    sillage: 'Intimate to Moderate',
    sizes: ['10 g'],
    wearTip: 'Swipe directly onto neck and wrists to refresh your scent after commuting or workouts.',
    gradient: 'linear-gradient(155deg,#c7d6d5 0%,#8ea6a8 55%,#4f6468 100%)',
    price: 299,
    comparePrice: 499,
    image: 'Amazon/What IF Solid Perfume/what-if-solid-perfume-2462166.jpg',
    images: [
      'Amazon/What IF Solid Perfume/what-if-solid-perfume-2462166.jpg',
      'Amazon/What IF Solid Perfume/what-if-solid-perfume-3067484.jpg',
      'Amazon/What IF Solid Perfume/what-if-solid-perfume-3072256.jpg',
      'Amazon/What IF Solid Perfume/what-if-solid-perfume-4711036.jpg',
      'Amazon/What IF Solid Perfume/what-if-solid-perfume-9425806.jpg'
    ]
  },
  {
    id: 'vanillicious-solid',
    name: 'Vanillicious Solid Perfume',
    format: 'Solid Perfume',
    audience: 'For Her',
    pairId: 'vanillicious',
    category: 'Vanilla',
    note: 'Solid Perfume · 10 g · Vanilla & Cacao · For Her',
    tagline: 'Pocket balm of whipped vanilla bean, peach, French pastry, and warm cacao.',
    description: 'Soft, skin-hugging gourmand warmth in a pocket sliding tin. Wear Vanillicious Solid Perfume solo for an intimate vanilla aura or use it as a priming base under Extrait sprays.',
    notes: { top: 'Vanilla Bean, Whipped Cream, Peach', heart: 'French Pastry Accord, Osmanthus', base: 'Vanilla Absolute, Cacao' },
    concentration: 'Solid Perfume Balm (10 g)',
    longevity: '6–8 hours',
    sillage: 'Intimate to Moderate',
    sizes: ['10 g'],
    wearTip: 'Tap onto wrists and collarbones before spraying Vanillicious Extrait to lock in scent all day.',
    gradient: 'linear-gradient(155deg,#e6d4b4 0%,#b89b6d 55%,#5c482c 100%)',
    price: 299,
    comparePrice: 499,
    image: 'Amazon/Vanillicious Solid Perfume/WhatsApp Image 2026-09-05 at 14.57.09 (4).jpeg',
    images: [
      'Amazon/Vanillicious Solid Perfume/WhatsApp Image 2026-09-05 at 14.57.09 (4).jpeg',
      'Amazon/Vanillicious Solid Perfume/WhatsApp Image 2026-09-05 at 14.57.09.jpeg',
      'Amazon/Vanillicious Solid Perfume/WhatsApp Image 2026-09-05 at 14.57.09 (1).jpeg',
      'Amazon/Vanillicious Solid Perfume/WhatsApp Image 2026-09-05 at 14.57.09 (3).jpeg',
      'Amazon/Vanillicious Solid Perfume/WhatsApp Image 2026-09-05 at 14.57.09 (2).jpeg'
    ]
  },
  {
    id: 'rouge-fantasy-solid',
    name: 'Rouge Fantasy Solid Perfume',
    format: 'Solid Perfume',
    audience: 'Unisex',
    pairId: 'rouge-fantasy',
    category: 'Floral',
    note: 'Solid Perfume · 10 g · Black Cherry & Cedar · Unisex',
    tagline: 'Spill-proof solid tin of black cherry, saffron, peony, and warm amberwood.',
    description: 'All the magnetic allure of Rouge Fantasy in a sleek 10 g slide tin. Glides smoothly onto pulse points without alcohol sting, making touch-ups effortless anywhere.',
    notes: { top: 'Black Cherry, Saffron, Jasmine', heart: 'Amberwood, Peony, Fir Resin', base: 'Sugar, Cedar' },
    concentration: 'Solid Perfume Balm (10 g)',
    longevity: '6–8 hours',
    sillage: 'Intimate to Moderate',
    sizes: ['10 g'],
    wearTip: 'Apply to pulse points behind the ears and wrists whenever you want a quick evening boost.',
    gradient: 'linear-gradient(155deg,#cf9ba2 0%,#8d4551 55%,#451b23 100%)',
    price: 299,
    comparePrice: 499,
    image: 'Amazon/Rouge Fantasy Solid Perfume/WhatsApp Image 2026-09-05 at 12.12.58.jpeg',
    images: [
      'Amazon/Rouge Fantasy Solid Perfume/WhatsApp Image 2026-09-05 at 12.12.58.jpeg',
      'Amazon/Rouge Fantasy Solid Perfume/WhatsApp Image 2026-09-05 at 12.12.59.jpeg',
      'Amazon/Rouge Fantasy Solid Perfume/WhatsApp Image 2026-09-05 at 12.12.59 (1).jpeg',
      'Amazon/Rouge Fantasy Solid Perfume/WhatsApp Image 2026-09-05 at 12.12.59 (2).jpeg'
    ]
  },
  {
    id: 'solid-perfume-pack-4',
    name: 'Solid Perfume Pack of 4',
    format: 'Solid Perfume',
    audience: 'Unisex',
    category: 'Vanilla',
    note: 'Bundle · 4 × 10 g Solid Perfumes · Gift Set',
    tagline: 'All four signature solid perfumes—Rich AF, What If, Vanillicious & Rouge Fantasy—in one set.',
    description: 'Switch your mood anytime without carrying glass bottles. This 4-piece solid perfume pack brings together Rich AF, What If, Vanillicious, and Rouge Fantasy (10 g each) for travel, gifting, or daily layering.',
    notes: { top: 'Vetiver, Cherry, Agarwood, Vanilla Bean', heart: 'Black Leather, Peony, Saffron, Pastry', base: 'Oud, Cedar, Cardamom, Cacao' },
    concentration: '4 × 10 g Solid Perfume Tins',
    longevity: '6–8 hours',
    sillage: 'Intimate to Moderate',
    sizes: ['4 × 10 g'],
    wearTip: 'Layer Vanillicious beneath Rich AF or Rouge Fantasy on pulse points to create your own custom signature.',
    gradient: 'linear-gradient(155deg,#d8c3a5 0%,#9b7e59 55%,#433221 100%)',
    price: 849,
    comparePrice: 1996,
    image: 'Amazon/Solid_Perfume_Pack_Of_4/Build your Bundle (Solid perfume).png',
    images: [
      'Amazon/Solid_Perfume_Pack_Of_4/Build your Bundle (Solid perfume).png',
      'Amazon/Rich AF Solid Perfume/rich-af-solid-perfume-2156031.jpg',
      'Amazon/What IF Solid Perfume/what-if-solid-perfume-2462166.jpg',
      'Amazon/Vanillicious Solid Perfume/WhatsApp Image 2026-09-05 at 14.57.09 (4).jpeg',
      'Amazon/Rouge Fantasy Solid Perfume/WhatsApp Image 2026-09-05 at 12.12.58.jpeg'
    ]
  }
];
// Edit UGC posts here. Add an image or video path to replace the editorial card art.
const ugcPosts = [
  {
    id: 'ugc-1',
    handle: '@ananya.wears',
    type: 'Reel',
    quote: '“Two spritzes before coffee and it still lingers by 8 PM.”',
    caption: 'Morning routine featuring Blue Drip for crisp, clean energy all day.',
    productId: 'blue-drip',
    gradient: 'linear-gradient(160deg,#7b9aa2,#395058)',
    image: ''
  },
  {
    id: 'ugc-2',
    handle: '@kabir.edit',
    type: 'Photo',
    quote: '“Warm, sweet without being heavy — my new cold-weather staple.”',
    caption: 'Layering Vanillicious over cedarwood oil for an effortless evening trail.',
    productId: 'vanillicious',
    gradient: 'linear-gradient(160deg,#cbb289,#735b3d)',
    image: ''
  },
  {
    id: 'ugc-3',
    handle: '@meera.daily',
    type: 'Reel',
    quote: '“Someone asked what I was wearing before I even reached the elevator.”',
    caption: 'Date-night rotation: Rich AF paired with minimal gold and silk.',
    productId: 'rich-af',
    gradient: 'linear-gradient(160deg,#9c7c5e,#453427)',
    image: ''
  },
  {
    id: 'ugc-4',
    handle: '@rohan_vibes',
    type: 'Photo',
    quote: '“Soft floral with an edge. Bottle stays in my carry-on.”',
    caption: 'Weekend getaway essentials anchored by Lush Muse.',
    productId: 'lush-muse',
    gradient: 'linear-gradient(160deg,#c1909e,#673f4b)',
    image: ''
  }
];
const money = p => p == null ? 'Price to be added' : new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(Math.round(p));
const discountPct = p => (p && typeof p.price === 'number' && typeof p.comparePrice === 'number' && p.comparePrice > p.price) ? Math.round((1 - p.price / p.comparePrice) * 100) : 0;
const saveTag = p => { const d = discountPct(p); return d ? `<span class="tag save-tag">SAVE ${d}%</span>` : ''; };
const priceHtml = p => `<span class="price-sale">${money(p.price)}</span>${p.comparePrice && p.comparePrice > p.price ? ` <s class="price-mrp">${money(p.comparePrice)}</s>` : ''}`;
let bag = {};
try { bag = JSON.parse(localStorage.getItem('sg-bag') || '{}'); } catch { }
function save() { try { localStorage.setItem('sg-bag', JSON.stringify(bag)); } catch { } document.querySelectorAll('[data-count]').forEach(e => e.textContent = Object.values(bag).reduce((a, b) => a + b, 0)); }
function add(id, qty = 1) { bag[id] = (bag[id] || 0) + qty; save(); }
function picture(p) { return p.image ? `<img src="${encodeURI(p.image)}" alt="${p.name}" loading="lazy">` : '<div class="placeholder">SG.</div>'; }
function productCard(p) {
  return `<article class="product-card"><a class="product-image" href="product.html?id=${p.id}">${picture(p)}${saveTag(p)}</a><div class="product-info"><a href="product.html?id=${p.id}"><h3>${p.name}</h3></a><p class="pdp-card-note">${p.note}</p><p class="price-line">${priceHtml(p)}</p><button class="btn outline" data-buy="${p.id}">Add to bag</button></div></article>`;
}
const SCENT_EDIT_LIMIT = 4;
const grid = document.querySelector('#product-grid');
const filterBar = document.querySelector('#product-filters');
const productsActions = document.querySelector('#products-actions');
const showAllBtn = document.querySelector('#show-all-products');
let activeFilter = 'Extrait de Parfum';
let showAllProducts = false;
function renderProducts(filter = activeFilter, expand = false) {
  activeFilter = filter;
  showAllProducts = expand;
  if (!grid) return;
  const list = products.filter(p => p.format === filter || p.category === filter);
  const visible = showAllProducts ? list : list.slice(0, SCENT_EDIT_LIMIT);
  grid.innerHTML = visible.map(productCard).join('');
  if (filterBar) {
    filterBar.querySelectorAll('[data-filter]').forEach(btn => {
      const on = btn.dataset.filter === filter;
      btn.classList.toggle('is-active', on);
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
  }
  if (productsActions && showAllBtn) {
    const hasMore = list.length > SCENT_EDIT_LIMIT;
    productsActions.hidden = !hasMore;
    showAllBtn.textContent = showAllProducts ? 'Show Less' : 'All Products';
    showAllBtn.setAttribute('aria-expanded', showAllProducts ? 'true' : 'false');
  }
}
renderProducts('Extrait de Parfum');

[
  { grid: '#discover-edps', count: '#discover-edps-count', format: 'Extrait de Parfum', limit: 2 },
  { grid: '#discover-solids', count: '#discover-solids-count', format: 'Solid Perfume', limit: 2 },
  { grid: '#all-edps', count: '#all-edps-count', format: 'Extrait de Parfum' },
  { grid: '#all-solids', count: '#all-solids-count', format: 'Solid Perfume' }
].forEach(({ grid: gridSel, count: countSel, format, limit }) => {
  const el = document.querySelector(gridSel);
  if (!el) return;
  const items = products.filter(p => p.format === format);
  const shown = typeof limit === 'number' ? items.slice(0, limit) : items;
  el.innerHTML = shown.map(productCard).join('');
  const countEl = document.querySelector(countSel);
  if (countEl) {
    countEl.textContent = typeof limit === 'number' && items.length > limit
      ? `Showing ${shown.length} of ${items.length}`
      : `${items.length} ${items.length === 1 ? 'scent' : 'scents'}`;
  }
});

const catalogFilters = document.querySelector('#catalog-filters');
function setCatalogFilter(choice = 'all') {
  const edpsSection = document.querySelector('#edps-section');
  const solidsSection = document.querySelector('#solids-section');
  if (edpsSection) edpsSection.hidden = choice === 'solids';
  if (solidsSection) solidsSection.hidden = choice === 'edps';
  if (catalogFilters) {
    catalogFilters.querySelectorAll('[data-catalog-filter]').forEach(btn => {
      const on = btn.dataset.catalogFilter === choice;
      btn.classList.toggle('is-active', on);
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
  }
}

// Build Your Own Bundle (3-scent trio)
const BUNDLE_SIZE = 3;
const BUNDLE_DISCOUNT = 0.15;
let bundleSelection = [];
const bundleProducts = products.filter(p => p.format === 'Extrait de Parfum');
const bundleGrid = document.querySelector('#bundle-grid');
const bundleSlots = document.querySelector('#bundle-slots');
const bundleStatus = document.querySelector('#bundle-status');
const bundleTotal = document.querySelector('#bundle-total');
const bundleAddBtn = document.querySelector('#bundle-add');
const bundleClearBtn = document.querySelector('#bundle-clear');
const bundleFeedback = document.querySelector('#bundle-feedback');

function renderBundle() {
  if (!bundleGrid || !bundleSlots) return;
  const counts = bundleSelection.reduce((acc, id) => { acc[id] = (acc[id] || 0) + 1; return acc; }, {});
  const full = bundleSelection.length >= BUNDLE_SIZE;
  bundleGrid.innerHTML = bundleProducts.map(p => {
    const count = counts[p.id] || 0;
    return `<article class="bundle-card${count ? ' is-selected' : ''}">
      <div class="bundle-thumb">
        ${picture(p)}
        ${count ? `<span class="bundle-count-badge">${count} in trio</span>` : ''}
      </div>
      <div class="bundle-meta">
        <h3>${p.name}</h3>
        <p class="bundle-note">${p.note || ''}</p>
        <p class="price-line">${priceHtml(p)}</p>
      </div>
      <div class="bundle-actions">
        ${count ? `<button class="bundle-step" type="button" data-bundle-dec="${p.id}" aria-label="Remove one ${p.name}">−</button>` : ''}
        <button class="btn outline" type="button" data-bundle-inc="${p.id}" ${full ? 'disabled' : ''}>${full ? 'Trio full' : '+ Add'}</button>
      </div>
    </article>`;
  }).join('');

  bundleSlots.innerHTML = Array.from({ length: BUNDLE_SIZE }, (_, i) => {
    const id = bundleSelection[i];
    const p = products.find(item => item.id === id);
    if (!p) return `<div class="bundle-slot"><span class="bundle-slot-empty">Slot ${i + 1} — Pick a scent</span></div>`;
    return `<div class="bundle-slot filled">
      <div class="bundle-slot-info"><span class="bundle-swatch">${p.image ? `<img src="${encodeURI(p.image)}" alt="">` : 'SG.'}</span><strong>${p.name}</strong></div>
      <button class="bundle-remove" type="button" data-bundle-remove-idx="${i}" aria-label="Remove ${p.name} from slot ${i + 1}">×</button>
    </div>`;
  }).join('');

  const remaining = BUNDLE_SIZE - bundleSelection.length;
  if (bundleStatus) bundleStatus.textContent = remaining ? `Select ${remaining} more fragrance${remaining > 1 ? 's' : ''} to complete your bundle` : 'Trio complete — 15% bundle savings unlocked';
  if (bundleTotal) {
    if (remaining) {
      bundleTotal.textContent = 'Select 3 scents';
    } else {
      const picked = bundleSelection.map(id => products.find(p => p.id === id));
      const allPriced = picked.every(p => p && typeof p.price === 'number');
      if (allPriced) {
        const subtotal = picked.reduce((sum, p) => sum + p.price, 0);
        bundleTotal.innerHTML = `<s>${money(subtotal)}</s> ${money(subtotal * (1 - BUNDLE_DISCOUNT))}`;
      } else {
        bundleTotal.textContent = '15% off applied (price to be added)';
      }
    }
  }
  if (bundleAddBtn) {
    bundleAddBtn.disabled = remaining > 0;
    bundleAddBtn.textContent = remaining ? `Select ${BUNDLE_SIZE} scents (${bundleSelection.length}/${BUNDLE_SIZE})` : 'Add bundle to bag';
  }
  if (bundleClearBtn) bundleClearBtn.hidden = bundleSelection.length === 0;
}

// UGC Community Grid & Modal
const ugcGrid = document.querySelector('#ugc-grid');
const ugcModal = document.querySelector('#ugc-modal');
function renderUgcVisual(post) {
  if (post.image) return `<img src="${post.image}" alt="Community post by ${post.handle}">`;
  return `<div class="ugc-art" style="background:${post.gradient}">
    <span class="ugc-badge">${post.type}</span>
    <span class="ugc-art-quote">${post.quote}</span>
  </div>`;
}
if (ugcGrid) {
  ugcGrid.innerHTML = ugcPosts.map(post => {
    const p = products.find(item => item.id === post.productId);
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
function openUgcModal(id) {
  if (!ugcModal) return;
  const post = ugcPosts.find(item => item.id === id);
  if (!post) return;
  const p = products.find(item => item.id === post.productId);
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
  if (typeof ugcModal.showModal === 'function') ugcModal.showModal();
  else ugcModal.setAttribute('open', '');
}
ugcModal?.addEventListener('click', e => {
  if (e.target === ugcModal || e.target.closest('[data-ugc-close]')) {
    if (typeof ugcModal.close === 'function') ugcModal.close();
    else ugcModal.removeAttribute('open');
  }
});

const detail = document.querySelector('#product-detail');
function renderPdpStage(p, view) {
  const idx = Number(view);
  const imgs = p.images && p.images.length ? p.images : (p.image ? [p.image] : []);
  if (!Number.isNaN(idx) && imgs[idx]) {
    return `<img src="${encodeURI(imgs[idx])}" alt="${p.name} — view ${idx + 1}">`;
  }
  if (view === 'notes') {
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
  if (view === 'mood') {
    return `<div class="pdp-art pdp-art-mood" style="background:${p.gradient}">
      <span class="pdp-art-eyebrow">WEAR PROFILE · ${p.audience.toUpperCase()}</span>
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

if (detail) {
  const params = new URLSearchParams(location.search);
  const requestedId = params.get('id');
  const p = requestedId ? products.find(item => item.id === requestedId) : products[0];
  const breadcrumb = document.querySelector('#product-breadcrumb');
  const switcher = document.querySelector('#product-switcher');
  const relatedEl = document.querySelector('#related-products');
  const pdpUgcEl = document.querySelector('#product-ugc');

  if (switcher) {
    switcher.innerHTML = products.map(item => `<a class="pdp-pill${p && item.id === p.id ? ' is-active' : ''}" href="product.html?id=${item.id}">${item.name}</a>`).join('');
  }

  if (!p) {
    document.title = 'Scent Games | Fragrance Not Found';
    if (breadcrumb) breadcrumb.innerHTML = '<a href="index.html">Home</a> <span>/</span> <a href="index.html#products">Shop</a> <span>/</span> <span>Not found</span>';
    detail.innerHTML = `<div class="pdp-empty">
      <p class="eyebrow">SCENT GAMES</p>
      <h1>Fragrance not found</h1>
      <p>We could not find that scent. Choose one of our signature fragrances below or return to the full collection.</p>
      <a class="btn" href="product.html?id=${products[0].id}">Explore ${products[0].name}</a>
    </div>`;
  } else {
    document.title = `Scent Games | ${p.name}`;
    if (breadcrumb) breadcrumb.innerHTML = `<a href="index.html">Home</a> <span>/</span> <a href="index.html#products">Shop</a> <span>/</span> <span>${p.name}</span>`;
    const sizes = p.sizes || ['50 ml'];
    const imgs = p.images && p.images.length ? p.images : (p.image ? [p.image] : []);
    const pairProduct = p.pairId ? products.find(item => item.id === p.pairId) : null;
    const views = imgs.length
      ? [
        ...imgs.map((src, i) => ({ id: String(i), src, label: `View ${i + 1}` })),
        { id: 'mood', label: 'Profile' }
      ]
      : [
        { id: 'bottle', label: 'Signature' },
        { id: 'notes', label: 'Notes' },
        { id: 'mood', label: 'Profile' }
      ];
    detail.innerHTML = `
      <div class="gallery">
        <div class="pdp-stage" id="pdp-stage">${renderPdpStage(p, views[0].id)}</div>
        <div class="pdp-thumbs${imgs.length ? ' is-photo-grid' : ''}" role="tablist" aria-label="Product gallery views">
          ${views.map((v, i) => `<button class="pdp-thumb${v.src ? ' is-photo' : ''}${i === 0 ? ' is-active' : ''}" type="button" data-pdp-view="${v.id}" aria-pressed="${i === 0 ? 'true' : 'false'}" aria-label="${v.label}">
            ${v.src
        ? `<img src="${encodeURI(v.src)}" alt="${p.name} thumbnail ${i + 1}">`
        : `<span class="pdp-thumb-swatch" style="background:${p.gradient}">${v.label.slice(0, 1)}</span><span>${v.label}</span>`}
          </button>`).join('')}
        </div>
      </div>
      <div class="details">
        <p class="eyebrow">SCENT GAMES · ${p.format.toUpperCase()} · ${p.audience.toUpperCase()}</p>
        <h1>${p.name}</h1>
        <p class="pdp-note-line">${p.note}</p>
        <p class="price">${priceHtml(p)}${discountPct(p) ? ` <span class="pdp-save-badge">SAVE ${discountPct(p)}%</span>` : ''}</p>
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
          <span class="pdp-option-label">${p.format === 'Solid Perfume' ? 'Pack size' : 'Bottle size'}</span>
          <div class="pdp-sizes" role="group" aria-label="Select size">
            ${sizes.map((s, i) => `<button class="pdp-size${i === 0 ? ' is-active' : ''}" type="button" data-pdp-size="${s}" aria-pressed="${i === 0 ? 'true' : 'false'}">${s}</button>`).join('')}
          </div>
          ${pairProduct ? `<p class="pdp-format-link">Also available in <a href="product.html?id=${pairProduct.id}">${pairProduct.name} (${pairProduct.sizes[0]}) →</a></p>` : ''}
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
            <p>Mix any 3 signature Extrait bottles in our Build Your Own Trio.</p>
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

    detail.addEventListener('click', e => {
      const viewBtn = e.target.closest('[data-pdp-view]');
      if (viewBtn) {
        const stage = document.querySelector('#pdp-stage');
        if (stage) stage.innerHTML = renderPdpStage(p, viewBtn.dataset.pdpView);
        detail.querySelectorAll('[data-pdp-view]').forEach(btn => {
          const active = btn === viewBtn;
          btn.classList.toggle('is-active', active);
          btn.setAttribute('aria-pressed', active ? 'true' : 'false');
        });
        return;
      }
      const sizeBtn = e.target.closest('[data-pdp-size]');
      if (sizeBtn) {
        detail.querySelectorAll('[data-pdp-size]').forEach(btn => {
          const active = btn === sizeBtn;
          btn.classList.toggle('is-active', active);
          btn.setAttribute('aria-pressed', active ? 'true' : 'false');
        });
        return;
      }
      const qtyInput = document.querySelector('#pdp-qty-input');
      if (e.target.closest('[data-qty-dec]') && qtyInput) {
        qtyInput.value = String(Math.max(1, (parseInt(qtyInput.value, 10) || 1) - 1));
        return;
      }
      if (e.target.closest('[data-qty-inc]') && qtyInput) {
        qtyInput.value = String(Math.min(10, (parseInt(qtyInput.value, 10) || 1) + 1));
        return;
      }
      const pdpBuy = e.target.closest('[data-pdp-buy]');
      if (pdpBuy) {
        const qty = Math.max(1, Math.min(10, parseInt(qtyInput?.value, 10) || 1));
        const activeSize = detail.querySelector('.pdp-size.is-active')?.dataset.pdpSize || sizes[0];
        add(p.id, qty);
        pdpBuy.textContent = 'Added to bag';
        const fb = document.querySelector('#pdp-feedback');
        if (fb) fb.innerHTML = `Added ${qty} × ${p.name} (${activeSize}) to your bag. <a href="cart.html">View bag →</a>`;
      }
    });

    if (pdpUgcEl) {
      const matchingPosts = ugcPosts.filter(post => post.productId === p.id);
      const postsToShow = matchingPosts.length ? matchingPosts : ugcPosts.slice(0, 2);
      pdpUgcEl.innerHTML = `<div class="pdp-ugc-head">
        <div>
          <p class="eyebrow">COMMUNITY NOTES</p>
          <h2>${matchingPosts.length ? `Seen wearing ${p.name}` : 'From the Scent Games community'}</h2>
        </div>
        <a class="btn outline" href="index.html#ugc">View all posts</a>
      </div>
      <div class="pdp-ugc-list">
        ${postsToShow.map(post => `<article class="pdp-ugc-card">
          <div class="pdp-ugc-media">${renderUgcVisual(post)}</div>
          <div class="pdp-ugc-copy">
            <p class="eyebrow">${post.handle}</p>
            <p>${post.caption}</p>
          </div>
        </article>`).join('')}
      </div>`;
    }
  }

  if (relatedEl) {
    const related = products.filter(item => !p || item.id !== p.id).slice(0, 4);
    relatedEl.innerHTML = related.map(productCard).join('');
  }
}
function renderCart() {
  const el = document.querySelector('#cart-items');
  if (!el) return;
  const items = products.filter(p => bag[p.id] > 0);
  if (!items.length) { el.innerHTML = '<p>Your bag is empty.</p>'; return; }
  const subtotal = items.reduce((sum, p) => sum + (p.price || 0) * bag[p.id], 0);
  el.innerHTML = items.map(p => `<div class="cart-row">${p.image ? `<a class="cart-thumb" href="product.html?id=${p.id}"><img src="${encodeURI(p.image)}" alt="${p.name}"></a>` : ''}<div><a href="product.html?id=${p.id}"><h3>${p.name}</h3></a><p class="price-line">${priceHtml(p)} × ${bag[p.id]} = <strong>${money((p.price || 0) * bag[p.id])}</strong></p><button class="btn outline" data-remove="${p.id}">Remove one</button></div></div>`).join('') + `<div class="cart-summary"><span>Subtotal</span><strong>${money(subtotal)}</strong></div>`;
}
document.addEventListener('click', e => {
  const filterBtn = e.target.closest('[data-filter]');
  if (filterBtn) { renderProducts(filterBtn.dataset.filter); return; }
  const catalogBtn = e.target.closest('[data-catalog-filter]');
  if (catalogBtn) { setCatalogFilter(catalogBtn.dataset.catalogFilter); return; }
  if (e.target.closest('#show-all-products')) { renderProducts(activeFilter, !showAllProducts); return; }
  const inc = e.target.closest('[data-bundle-inc]');
  if (inc && bundleSelection.length < BUNDLE_SIZE) { bundleSelection.push(inc.dataset.bundleInc); if (bundleFeedback) bundleFeedback.textContent = ''; renderBundle(); return; }
  const dec = e.target.closest('[data-bundle-dec]');
  if (dec) { const idx = bundleSelection.lastIndexOf(dec.dataset.bundleDec); if (idx > -1) bundleSelection.splice(idx, 1); if (bundleFeedback) bundleFeedback.textContent = ''; renderBundle(); return; }
  const remIdx = e.target.closest('[data-bundle-remove-idx]');
  if (remIdx) { bundleSelection.splice(Number(remIdx.dataset.bundleRemoveIdx), 1); if (bundleFeedback) bundleFeedback.textContent = ''; renderBundle(); return; }
  if (e.target.closest('#bundle-clear')) { bundleSelection = []; if (bundleFeedback) bundleFeedback.textContent = ''; renderBundle(); return; }
  if (e.target.closest('#bundle-add') && bundleSelection.length === BUNDLE_SIZE) {
    bundleSelection.forEach(id => { bag[id] = (bag[id] || 0) + 1; });
    save();
    bundleSelection = [];
    renderBundle();
    if (bundleFeedback) bundleFeedback.textContent = 'Your 3-scent bundle has been added to your bag.';
    return;
  }
  const ugcBtn = e.target.closest('[data-ugc-open]');
  if (ugcBtn) { openUgcModal(ugcBtn.dataset.ugcOpen); return; }
  const b = e.target.closest('[data-buy]'); if (b) { add(b.dataset.buy); b.textContent = 'Added to bag'; }
  const r = e.target.closest('[data-remove]'); if (r) { bag[r.dataset.remove] = Math.max(0, (bag[r.dataset.remove] || 0) - 1); save(); renderCart(); }
});
document.querySelector('#newsletter')?.addEventListener('submit', e => { e.preventDefault(); document.querySelector('#newsletter-message').textContent = 'Demo only — connect an email service to subscribe.'; });

const availableTrack = document.querySelector('#available-track');
if (availableTrack) {
  const marketplaces = [
    {
      name: 'Amazon',
      url: 'https://www.amazon.in/s?k=scent+games+perfume',
      svg: `<svg width="150" height="44" viewBox="0 0 150 44" fill="none" aria-hidden="true">
        <text x="12" y="26" fill="#111111" font-family="Arial,sans-serif" font-size="28" font-weight="800" letter-spacing="-0.8">amazon</text>
        <path d="M26 32C49 41 86 41 115 30" stroke="#FF9900" stroke-width="3.4" stroke-linecap="round"/>
        <path d="M107 27L118 29.5L111 38" stroke="#FF9900" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>`
    },
    {
      name: 'Flipkart',
      url: 'https://www.flipkart.com/search?q=scent+games+perfume',
      svg: `<svg width="156" height="44" viewBox="0 0 156 44" fill="none" aria-hidden="true">
        <rect x="6" y="8" width="28" height="28" rx="6" fill="#FFE500"/>
        <path d="M15 8V6C15 4.3 17.2 3 20 3C22.8 3 25 4.3 25 6V8" stroke="#2874F0" stroke-width="2.4" stroke-linecap="round"/>
        <text x="14" y="29" fill="#2874F0" font-family="Arial,sans-serif" font-size="20" font-weight="900" font-style="italic">f</text>
        <text x="41" y="29" fill="#2874F0" font-family="Arial,sans-serif" font-size="25" font-weight="800" font-style="italic" letter-spacing="-0.6">Flipkart</text>
      </svg>`
    }
  ];
  availableTrack.innerHTML = `<div class="available-group">${marketplaces.map(m => `<a class="available-logo" href="${m.url}" target="_blank" rel="noopener noreferrer" aria-label="Search Scent Games on ${m.name}" title="Search Scent Games on ${m.name}">${m.svg}</a>`).join('')}</div>`;
}

save(); renderBundle(); renderCart();
