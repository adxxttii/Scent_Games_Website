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
    image: 'Amazon/BL (Unzipped Files)/1.png',
    hoverImage: 'Amazon/BL (Unzipped Files)/6.png',
    images: [
      'Amazon/BL (Unzipped Files)/1.png',
      'Amazon/BL (Unzipped Files)/6.png',
      'Amazon/BL (Unzipped Files)/3.png',
      'Amazon/BL (Unzipped Files)/2.png',
      'Amazon/BL (Unzipped Files)/4.png',
      'Amazon/BL (Unzipped Files)/5.png'
    ],
    amazonUrl: 'https://www.amazon.in/Luxury-Perfume-Lasting-Sporty-Tropical/dp/B0HFC8R2NC/ref=sr_1_7?crid=GWLJH72RHDTG&dib=eyJ2IjoiMSJ9.KXTzEoX8HfjmDVz3mbwJHunmoWSATcSAMoorwxraxoB13p5ayNw-9UapTlr8l6SaVEK0g7iG1CblwHtINL-WPNmuQn-Tm-NqHA2rzq5OjPfF7mvLW01-ShsDsfObJi-FAissL3NJXcgTFiTOgfx_XfidwZlM4pDF72uLfffahnLH6I7sdDYclgpSwVDIrRxLPt5LjrJxEZMOOHjffeQokx6G9Bs9X0NpFsHTY03iOh_sofdSnMazvL53Q-s1iwhIBH5Gra3R-XqEZhHY6bORZ-Uq2uM1PhUoq8B2nKEO_Ws.vj6bEJbj2AdbOFhEOWoURJcna5DoAj9a2cv0ubwlkmc&dib_tag=se&keywords=scent+games&qid=1796555797&sprefix=scent+game%2Caps%2C360&sr=8-7',
    flipkartUrl: ''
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
    hoverImage: 'Amazon/Rich AF/h.jpeg',
    images: [
      'Amazon/Rich AF/1.png',
      'Amazon/Rich AF/h.jpeg',
      'WhatsApp Image 2026-12-09 at 15.06.08 (1).jpeg',
      'Amazon/Rich AF/2.png',
      'Amazon/Rich AF/3.png',
      'Amazon/Rich AF/8.png',
      'Amazon/Rich AF/4.png',
      'Amazon/Rich AF/5.png',
      'Amazon/Rich AF/6.png',
      'Amazon/Rich AF/7.png'
    ],
    amazonUrl: 'https://www.amazon.in/Extrait-Parfum-Perfume-Concentration-Lasting/dp/B0HH3PCXFD/ref=sr_1_8?crid=IT99JQ2E0NEN&dib=eyJ2IjoiMSJ9.MS-CZZ5ngNXcNCg9s_cJjtcLLeQCM420gqcNV0v08pCza5kakiOYjHphLEvbhZKQ.O_XBgfPZP6Cuv37y31ich9GeqsSWRU7A6YIGJMUwiOc&dib_tag=se&keywords=scent+games+rich+af&qid=1796556063&sprefix=scent+games+rich+a%2Caps%2C347&sr=8-8',
    flipkartUrl: 'https://www.flipkart.com/product/p/itme?pid=PERHTGY96R4QX33H'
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
    hoverImage: 'Amazon/What IF/h.jpeg',
    images: [
      'Amazon/What IF/1.png',
      'Amazon/What IF/h.jpeg',
      'WhatsApp Image 2026-12-09 at 15.06.08.jpeg',
      'Amazon/What IF/2.png',
      'Amazon/What IF/3.png',
      'Amazon/What IF/8.png',
      'Amazon/What IF/4.png',
      'Amazon/What IF/5.png',
      'Amazon/What IF/6.png',
      'Amazon/What IF/7.png'
    ],
    amazonUrl: 'https://www.amazon.in/Extrait-Confident-Scent-Lasting-Fragrance/dp/B0HH3VQVSW/ref=sr_1_19?crid=36UX815CHUSF1&dib=eyJ2IjoiMSJ9.NWjCl2BcNT59P6ZIh1WJUx6LlvyA4CDREa2FQHb23xehmgi8xKuD9KwGi3IBQT_39m4optZDVnTToug_xCajYVw6sOZfyOU4OPVAd2R0yP5M2Z0wMms1xnpashmCPBFXdREY1DXS3r4pPRd6-HfdJTt_5NgEHTAUmg0FLjfJC-_otuX28laYRjF7dT3yLOAYhaNetz_BzLaeixzY9gruR6KZSXfMuDSgqMiuGBjVmUiBvYGWHAUyqW_oSG6T0yDQYDcdtShJXC147b9Q93FkKrivFrSg47yQH2IYaAondOk.ZPTOzmdXO74TB6fIdvrHvHVbMqUBTXcnj_OT3C1yOKU&dib_tag=se&keywords=scent+games&qid=1796883791&sprefix=scent+games%2Caps%2C518&sr=8-19',
    flipkartUrl: ''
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
    hoverImage: 'Amazon/Lush Muse/h.png',
    images: [
      'Amazon/Lush Muse/1.png',
      'Amazon/Lush Muse/h.png',
      'WhatsApp Image 2026-12-09 at 15.06.08 (2).jpeg',
      'Amazon/Lush Muse/2.png',
      'Amazon/Lush Muse/3.png',
      'Amazon/Lush Muse/8.png',
      'Amazon/Lush Muse/4.png',
      'Amazon/Lush Muse/5.png',
      'Amazon/Lush Muse/6.png',
      'Amazon/Lush Muse/7.png'
    ],
    amazonUrl: '',
    flipkartUrl: ''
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
    hoverImage: 'Amazon/Vanillicious/h.jpeg',
    images: [
      'Amazon/Vanillicious/1.png',
      'Amazon/Vanillicious/h.jpeg',
      'WhatsApp Image 2026-12-09 at 15.06.08 (5).jpeg',
      'h.jpeg',
      'Amazon/Vanillicious/2.png',
      'Amazon/Vanillicious/3.png',
      'Amazon/Vanillicious/8.png',
      'Amazon/Vanillicious/4.png',
      'Amazon/Vanillicious/5.png',
      'Amazon/Vanillicious/6.png',
      'Amazon/Vanillicious/7.png'
    ],
    amazonUrl: 'https://www.amazon.in/Vanillicious-Extrait-Vanilla-Fragrance-Lasting/dp/B0HH4ND961/ref=sr_1_7?crid=36UX815CHUSF1&dib=eyJ2IjoiMSJ9.NWjCl2BcNT59P6ZIh1WJUx6LlvyA4CDREa2FQHb23xehmgi8xKuD9KwGi3IBQT_39m4optZDVnTToug_xCajYVw6sOZfyOU4OPVAd2R0yP5M2Z0wMms1xnpashmCPBFXdREY1DXS3r4pPRd6-HfdJTt_5NgEHTAUmg0FLjfJC-_otuX28laYRjF7dT3yLOAYhaNetz_BzLaeixzY9gruR6KZSXfMuDSgqMiuGBjVmUiBvYGWHAUyqW_oSG6T0yDQYDcdtShJXC147b9Q93FkKrivFrSg47yQH2IYaAondOk.ZPTOzmdXO74TB6fIdvrHvHVbMqUBTXcnj_OT3C1yOKU&dib_tag=se&keywords=scent+games&qid=1796883791&sprefix=scent+games%2Caps%2C518&sr=8-7',
    flipkartUrl: ''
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
    hoverImage: 'Amazon/Rouge Fantasy/h.jpeg',
    images: [
      'Amazon/Rouge Fantasy/1.png',
      'Amazon/Rouge Fantasy/h.jpeg',
      'WhatsApp Image 2026-12-09 at 15.06.08 (4).jpeg',
      'Amazon/Rouge Fantasy/2.png',
      'Amazon/Rouge Fantasy/3.png',
      'Amazon/Rouge Fantasy/8.png',
      'Amazon/Rouge Fantasy/4.png',
      'Amazon/Rouge Fantasy/5.png',
      'Amazon/Rouge Fantasy/6.png',
      'Amazon/Rouge Fantasy/7.png'
    ],
    amazonUrl: 'https://www.amazon.in/Fantasy-Extrait-Parfum-Unisex-Lasting/dp/B0HH4FQ3V1/ref=sr_1_18?crid=36UX815CHUSF1&dib=eyJ2IjoiMSJ9.NWjCl2BcNT59P6ZIh1WJUx6LlvyA4CDREa2FQHb23xehmgi8xKuD9KwGi3IBQT_39m4optZDVnTToug_xCajYVw6sOZfyOU4OPVAd2R0yP5M2Z0wMms1xnpashmCPBFXdREY1DXS3r4pPRd6-HfdJTt_5NgEHTAUmg0FLjfJC-_otuX28laYRjF7dT3yLOAYhaNetz_BzLaeixzY9gruR6KZSXfMuDSgqMiuGBjVmUiBvYGWHAUyqW_oSG6T0yDQYDcdtShJXC147b9Q93FkKrivFrSg47yQH2IYaAondOk.ZPTOzmdXO74TB6fIdvrHvHVbMqUBTXcnj_OT3C1yOKU&dib_tag=se&keywords=scent+games&qid=1796883791&sprefix=scent+games%2Caps%2C518&sr=8-18',
    flipkartUrl: ''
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
    ],
    amazonUrl: '',
    flipkartUrl: ''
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
    ],
    amazonUrl: '',
    flipkartUrl: ''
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
    ],
    amazonUrl: '',
    flipkartUrl: ''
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
    ],
    amazonUrl: '',
    flipkartUrl: ''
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
    ],
    amazonUrl: '',
    flipkartUrl: ''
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
    video: 'BD_Creative_Video.mp4',
    poster: 'Amazon/BL (Unzipped Files)/6.png',
    image: ''
  },
  {
    id: 'ugc-2',
    handle: '@kabir.edit',
    type: 'Reel',
    quote: '“Warm, sweet without being heavy — my new cold-weather staple.”',
    caption: 'Layering Vanillicious over cedarwood oil for an effortless evening trail.',
    productId: 'vanillicious',
    gradient: 'linear-gradient(160deg,#cbb289,#735b3d)',
    video: 'VAN_Creative_Video.mp4',
    poster: 'Amazon/Vanillicious/h.jpeg',
    image: ''
  },
  {
    id: 'ugc-3',
    handle: '@meera.daily',
    type: 'Reel',
    quote: '“Someone asked what I was wearing before I even reached the elevator.”',
    caption: 'Date-night rotation: Rouge Fantasy paired with minimal gold and silk.',
    productId: 'rouge-fantasy',
    gradient: 'linear-gradient(160deg,#cf9ba2,#451b23)',
    video: 'RF_CREATIVE_VIDEO.mp4',
    poster: 'Amazon/Rouge Fantasy/h.jpeg',
    image: ''
  },
  {
    id: 'ugc-4',
    handle: '@rohan_vibes',
    type: 'Reel',
    quote: '“Creamy vanilla bean and cacao — warm, effortless, and never overpowering.”',
    caption: 'Vanillicious Extrait in warm evening light, crafted for 9–11 hour wear.',
    productId: 'vanillicious',
    gradient: 'linear-gradient(160deg,#cbb289,#735b3d)',
    video: 'VAN_Creative_Video(2).mp4',
    poster: 'h.jpeg',
    image: ''
  }
];
const money = p => p == null ? 'Price to be added' : new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(Math.round(p));
const discountPct = p => (p && typeof p.price === 'number' && typeof p.comparePrice === 'number' && p.comparePrice > p.price) ? Math.round((1 - p.price / p.comparePrice) * 100) : 0;
const saveTag = p => { const d = discountPct(p); return d ? `<span class="tag save-tag">SAVE ${d}%</span>` : ''; };
const priceHtml = p => `<span class="price-sale">${money(p.price)}</span>${p.comparePrice && p.comparePrice > p.price ? ` <s class="price-mrp">${money(p.comparePrice)}</s>` : ''}`;
const marketplaceLogos = {
  amazon: `<svg width="150" height="44" viewBox="0 0 150 44" fill="none" aria-hidden="true">
    <text x="12" y="26" fill="#111111" font-family="Arial,sans-serif" font-size="28" font-weight="800" letter-spacing="-0.8">amazon</text>
    <path d="M26 32C49 41 86 41 115 30" stroke="#FF9900" stroke-width="3.4" stroke-linecap="round"/>
    <path d="M107 27L118 29.5L111 38" stroke="#FF9900" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>`,
  flipkart: `<svg width="156" height="44" viewBox="0 0 156 44" fill="none" aria-hidden="true">
    <rect x="6" y="8" width="28" height="28" rx="6" fill="#FFE500"/>
    <path d="M15 8V6C15 4.3 17.2 3 20 3C22.8 3 25 4.3 25 6V8" stroke="#2874F0" stroke-width="2.4" stroke-linecap="round"/>
    <text x="14" y="29" fill="#2874F0" font-family="Arial,sans-serif" font-size="20" font-weight="900" font-style="italic">f</text>
    <text x="41" y="29" fill="#2874F0" font-family="Arial,sans-serif" font-size="25" font-weight="800" font-style="italic" letter-spacing="-0.6">Flipkart</text>
  </svg>`
};
const freeSolidOptions = products.filter(p => p.format === 'Solid Perfume' && p.id !== 'solid-perfume-pack-4');
let bag = {};
let freeGift = '';
try {
  bag = JSON.parse(localStorage.getItem('sg-bag') || '{}');
  freeGift = localStorage.getItem('sg-free-gift') || '';
} catch { }
if (freeGift && !freeSolidOptions.some(g => g.id === freeGift)) freeGift = '';
function save() {
  const totalCount = Object.values(bag).reduce((a, b) => a + b, 0);
  if (totalCount === 0) freeGift = '';
  try {
    localStorage.setItem('sg-bag', JSON.stringify(bag));
    if (freeGift) localStorage.setItem('sg-free-gift', freeGift);
    else localStorage.removeItem('sg-free-gift');
  } catch { }
  document.querySelectorAll('[data-count]').forEach(e => {
    e.textContent = totalCount;
    if (e.classList.contains('bag-badge')) e.hidden = totalCount === 0;
  });
}
function setFreeGift(id) {
  freeGift = freeSolidOptions.some(g => g.id === id) ? id : '';
  save();
}
function defaultGiftFor(productId) {
  const p = products.find(item => item.id === productId);
  if (p && p.pairId && freeSolidOptions.some(g => g.id === p.pairId)) return p.pairId;
  return freeSolidOptions[0]?.id || '';
}
function add(id, qty = 1, giftId = '') {
  bag[id] = (bag[id] || 0) + qty;
  if (giftId && freeSolidOptions.some(g => g.id === giftId)) freeGift = giftId;
  else if (!freeGift) freeGift = defaultGiftFor(id);
  save();
}
function freeGiftCardsHtml(selectedId, attrName) {
  return freeSolidOptions.map(g => {
    const shortName = g.name.replace(/ Solid Perfume$/i, '');
    const active = g.id === selectedId;
    return `<button class="gift-option${active ? ' is-active' : ''}" type="button" ${attrName}="${g.id}" aria-pressed="${active ? 'true' : 'false'}">
      <span class="gift-thumb"><img src="${encodeURI(g.image)}" alt="${g.name}"></span>
      <span class="gift-meta"><strong>${shortName}</strong><small>10 g · FREE</small></span>
    </button>`;
  }).join('');
}
function picture(p) {
  if (!p.image) return '<div class="placeholder">SG.</div>';
  return `<img class="img-main" src="${encodeURI(p.image)}" alt="${p.name}" loading="lazy">${p.hoverImage ? `<img class="img-hover" src="${encodeURI(p.hoverImage)}" alt="" aria-hidden="true" loading="lazy">` : ''}`;
}
function productCard(p) {
  return `<article class="product-card"><a class="product-image" href="product.html?id=${p.id}">${picture(p)}${saveTag(p)}</a><div class="product-info"><a href="product.html?id=${p.id}"><h3>${p.name}</h3></a><p class="pdp-card-note">${p.note}</p><p class="price-line">${priceHtml(p)}</p><button class="btn outline" data-buy="${p.id}">Add to bag</button></div></article>`;
}
const discoverGrid = document.querySelector('#discover-grid');
if (discoverGrid) {
  const featuredIds = ['rich-af', 'lush-muse', 'blue-drip', 'what-if'];
  const featured = featuredIds.map(id => products.find(p => p.id === id)).filter(Boolean);
  discoverGrid.innerHTML = featured.map(p => {
    const ml = parseInt(p.sizes?.[0], 10) || 50;
    const perMl = typeof p.price === 'number' ? `₹${(p.price / ml).toFixed(2)} / ML` : '';
    const audienceLabel = p.audience === 'Unisex' ? 'for Unisex' : p.audience;
    return `<article class="discover-card">
      <a class="discover-link" href="product.html?id=${p.id}">
        <div class="discover-media">${picture(p)}${saveTag(p)}</div>
        <div class="discover-body">
          <h3>${p.name} ${p.format} ${audienceLabel} – ${p.sizes?.[0] || '50ml'}</h3>
          <p class="price-line">${priceHtml(p)}</p>
          ${perMl ? `<p class="discover-unit">${perMl}</p>` : ''}
        </div>
      </a>
    </article>`;
  }).join('');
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

// Build Your Own Bundle (3 to 5 scents: 15% off on 3, +5% each up to 25% on 5)
const BUNDLE_MIN = 3;
const BUNDLE_MAX = 5;
const bundleDiscountRate = n => n < BUNDLE_MIN ? 0 : Math.min(0.25, 0.15 + (Math.min(n, BUNDLE_MAX) - BUNDLE_MIN) * 0.05);
let bundleSelection = [];
const bundleProducts = products.filter(p => p.format === 'Extrait de Parfum');
const bundleGrid = document.querySelector('#bundle-grid');
const bundleSlots = document.querySelector('#bundle-slots');
const bundleStatus = document.querySelector('#bundle-status');
const bundleTiers = document.querySelector('#bundle-tiers');
const bundleDiscountEl = document.querySelector('#bundle-discount');
const bundleTotal = document.querySelector('#bundle-total');
const bundleAddBtn = document.querySelector('#bundle-add');
const bundleClearBtn = document.querySelector('#bundle-clear');
const bundleFeedback = document.querySelector('#bundle-feedback');

function renderBundle() {
  if (!bundleGrid || !bundleSlots) return;
  const counts = bundleSelection.reduce((acc, id) => { acc[id] = (acc[id] || 0) + 1; return acc; }, {});
  const len = bundleSelection.length;
  const full = len >= BUNDLE_MAX;
  const rate = bundleDiscountRate(len);
  const pct = Math.round(rate * 100);
  bundleGrid.innerHTML = bundleProducts.map(p => {
    const count = counts[p.id] || 0;
    return `<article class="bundle-card${count ? ' is-selected' : ''}">
      <div class="bundle-thumb">
        ${picture(p)}
        ${count ? `<span class="bundle-count-badge">${count} in bundle</span>` : ''}
      </div>
      <div class="bundle-meta">
        <h3>${p.name}</h3>
        <p class="bundle-note">${p.note || ''}</p>
        <p class="price-line">${priceHtml(p)}</p>
      </div>
      <div class="bundle-actions">
        ${count ? `<button class="bundle-step" type="button" data-bundle-dec="${p.id}" aria-label="Remove one ${p.name}">−</button>` : ''}
        <button class="btn outline" type="button" data-bundle-inc="${p.id}" ${full ? 'disabled' : ''}>${full ? 'Max 5' : '+ Add'}</button>
      </div>
    </article>`;
  }).join('');

  const slotCount = Math.max(BUNDLE_MIN, Math.min(BUNDLE_MAX, len + (len >= BUNDLE_MIN && len < BUNDLE_MAX ? 1 : 0)));
  bundleSlots.innerHTML = Array.from({ length: slotCount }, (_, i) => {
    const id = bundleSelection[i];
    const p = products.find(item => item.id === id);
    if (!p) {
      const nextTierPct = Math.round(bundleDiscountRate(i + 1) * 100);
      const label = i < BUNDLE_MIN
        ? `Slot ${i + 1} — Pick a scent`
        : `Slot ${i + 1} (Optional) — Add for ${nextTierPct}% off`;
      return `<div class="bundle-slot"><span class="bundle-slot-empty">${label}</span></div>`;
    }
    return `<div class="bundle-slot filled">
      <div class="bundle-slot-info"><span class="bundle-swatch">${p.image ? `<img src="${encodeURI(p.image)}" alt="">` : 'SG.'}</span><strong>${p.name}</strong></div>
      <button class="bundle-remove" type="button" data-bundle-remove-idx="${i}" aria-label="Remove ${p.name} from slot ${i + 1}">×</button>
    </div>`;
  }).join('');

  const remaining = Math.max(0, BUNDLE_MIN - len);
  if (bundleStatus) {
    if (remaining) {
      bundleStatus.textContent = `Select ${remaining} more fragrance${remaining > 1 ? 's' : ''} to unlock 15% off (up to 25% on 5)`;
    } else if (len < BUNDLE_MAX) {
      bundleStatus.textContent = `${len} scents selected (${pct}% off unlocked) — add 1 more for ${pct + 5}% off`;
    } else {
      bundleStatus.textContent = `5 scents selected — maximum 25% bundle savings unlocked`;
    }
  }
  if (bundleTiers) {
    bundleTiers.querySelectorAll('[data-tier]').forEach(el => {
      el.classList.toggle('is-active', Number(el.dataset.tier) === len);
    });
  }
  if (bundleDiscountEl) {
    if (remaining) bundleDiscountEl.textContent = '15%–25% off (3–5 scents)';
    else if (len < BUNDLE_MAX) bundleDiscountEl.textContent = `${pct}% off (+5% on ${len + 1})`;
    else bundleDiscountEl.textContent = '25% off (Max)';
  }
  if (bundleTotal) {
    if (remaining) {
      bundleTotal.textContent = `Select ${remaining} more scent${remaining > 1 ? 's' : ''}`;
    } else {
      const picked = bundleSelection.map(id => products.find(p => p.id === id));
      const allPriced = picked.every(p => p && typeof p.price === 'number');
      if (allPriced) {
        const subtotal = picked.reduce((sum, p) => sum + p.price, 0);
        bundleTotal.innerHTML = `<s>${money(subtotal)}</s> ${money(subtotal * (1 - rate))}`;
      } else {
        bundleTotal.textContent = `${pct}% off applied`;
      }
    }
  }
  if (bundleAddBtn) {
    bundleAddBtn.disabled = remaining > 0;
    bundleAddBtn.textContent = remaining
      ? `Select at least ${BUNDLE_MIN} scents (${len}/${BUNDLE_MIN})`
      : `Add ${len}-scent bundle (${pct}% off) to bag`;
  }
  if (bundleClearBtn) bundleClearBtn.hidden = len === 0;
}

// UGC Community Grid & Modal
const ugcGrid = document.querySelector('#ugc-grid');
const ugcModal = document.querySelector('#ugc-modal');
function renderUgcVisual(post, inModal = false) {
  if (post.video) {
    const posterAttr = post.poster ? ` poster="${encodeURI(post.poster)}"` : '';
    const videoAttrs = inModal
      ? 'autoplay controls playsinline loop'
      : 'autoplay muted loop playsinline preload="metadata"';
    return `<video src="${encodeURI(post.video)}"${posterAttr} ${videoAttrs}></video>`;
  }
  if (post.image) return `<img src="${encodeURI(post.image)}" alt="Community post by ${post.handle}">`;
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
    <div class="ugc-modal-media">${renderUgcVisual(post, true)}</div>
    <div class="ugc-modal-copy">
      <button class="ugc-modal-close" type="button" data-ugc-close aria-label="Close post">×</button>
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
function stopUgcModalVideo() {
  ugcModal?.querySelectorAll('video').forEach(v => v.pause());
}
ugcModal?.addEventListener('close', stopUgcModalVideo);
ugcModal?.addEventListener('click', e => {
  if (e.target === ugcModal || e.target.closest('[data-ugc-close]')) {
    stopUgcModalVideo();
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
      ? imgs.map((src, i) => ({ id: String(i), src, label: `View ${i + 1}` }))
      : [
        { id: 'bottle', label: 'Signature' },
        { id: 'notes', label: 'Notes' },
        { id: 'mood', label: 'Profile' }
      ];
    const initialGift = freeGift || defaultGiftFor(p.id);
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

        <div class="pdp-free-gift" aria-label="Complimentary solid perfume">
          <div class="pdp-gift-head">
            <div>
              <span class="pdp-option-label">Free gift with website order</span>
              <p class="pdp-gift-sub">Pick a complimentary 10 g Solid Perfume (worth ₹299)</p>
            </div>
            <span class="pdp-gift-badge">FREE</span>
          </div>
          <div class="gift-grid" id="pdp-gift-grid">${freeGiftCardsHtml(initialGift, 'data-pdp-gift')}</div>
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

        <div class="pdp-marketplaces" aria-label="Buy on marketplaces">
          <span class="pdp-option-label">Also available on</span>
          <div class="pdp-marketplace-btns">
            <a class="pdp-mp-btn" href="${p.amazonUrl || `https://www.amazon.in/s?k=${encodeURIComponent(`Scent Games ${p.name}`)}`}" target="_blank" rel="noopener noreferrer" aria-label="Buy ${p.name} on Amazon" title="Buy on Amazon">${marketplaceLogos.amazon}</a>
            <a class="pdp-mp-btn" href="${p.flipkartUrl || `https://www.flipkart.com/search?q=${encodeURIComponent(`Scent Games ${p.name}`)}`}" target="_blank" rel="noopener noreferrer" aria-label="Buy ${p.name} on Flipkart" title="Buy on Flipkart">${marketplaceLogos.flipkart}</a>
          </div>
        </div>

        <div class="pdp-bundle-banner">
          <div>
            <strong>Play Your Way · Save 15%–25%</strong>
            <p>Mix 3 to 5 Extrait bottles—15% off on 3, 20% on 4, and 25% on 5.</p>
          </div>
          <a class="btn outline" href="index.html#bundle">Build bundle</a>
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
      const giftBtn = e.target.closest('[data-pdp-gift]');
      if (giftBtn) {
        detail.querySelectorAll('[data-pdp-gift]').forEach(btn => {
          const active = btn === giftBtn;
          btn.classList.toggle('is-active', active);
          btn.setAttribute('aria-pressed', active ? 'true' : 'false');
        });
        if (Object.values(bag).some(q => q > 0)) setFreeGift(giftBtn.dataset.pdpGift);
        return;
      }
      const pdpBuy = e.target.closest('[data-pdp-buy]');
      if (pdpBuy) {
        const qty = Math.max(1, Math.min(10, parseInt(qtyInput?.value, 10) || 1));
        const activeSize = detail.querySelector('.pdp-size.is-active')?.dataset.pdpSize || sizes[0];
        const chosenGiftId = detail.querySelector('[data-pdp-gift].is-active')?.dataset.pdpGift || initialGift;
        add(p.id, qty, chosenGiftId);
        const giftProduct = freeSolidOptions.find(g => g.id === chosenGiftId);
        pdpBuy.textContent = 'Added to bag';
        const fb = document.querySelector('#pdp-feedback');
        if (fb) fb.innerHTML = `Added ${qty} × ${p.name} (${activeSize})${giftProduct ? ` + FREE ${giftProduct.name}` : ''} to your bag. <a href="cart.html">View bag →</a>`;
      }
    });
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
  if (!freeGift || !freeSolidOptions.some(g => g.id === freeGift)) {
    freeGift = defaultGiftFor(items[0].id);
    save();
  }
  const giftProduct = freeSolidOptions.find(g => g.id === freeGift);
  const subtotal = items.reduce((sum, p) => sum + (p.price || 0) * bag[p.id], 0);
  const extraitItems = items.filter(p => p.format === 'Extrait de Parfum');
  const extraitCount = extraitItems.reduce((sum, p) => sum + bag[p.id], 0);
  const extraitSubtotal = extraitItems.reduce((sum, p) => sum + (p.price || 0) * bag[p.id], 0);
  const bundleRate = bundleDiscountRate(extraitCount);
  const bundleSavings = Math.round(extraitSubtotal * bundleRate);
  const finalTotal = subtotal - bundleSavings;
  el.innerHTML = items.map(p => `<div class="cart-row">${p.image ? `<a class="cart-thumb" href="product.html?id=${p.id}"><img src="${encodeURI(p.image)}" alt="${p.name}"></a>` : ''}<div><a href="product.html?id=${p.id}"><h3>${p.name}</h3></a><p class="price-line">${priceHtml(p)} × ${bag[p.id]} = <strong>${money((p.price || 0) * bag[p.id])}</strong></p><button class="btn outline" data-remove="${p.id}">Remove one</button></div></div>`).join('')
    + (giftProduct ? `<div class="cart-row cart-gift-row">
        <a class="cart-thumb" href="product.html?id=${giftProduct.id}"><img src="${encodeURI(giftProduct.image)}" alt="${giftProduct.name}"></a>
        <div>
          <span class="pdp-gift-badge">FREE WEBSITE GIFT</span>
          <h3>${giftProduct.name} (10 g)</h3>
          <p class="price-line"><strong class="price-sale">FREE</strong> <s class="price-mrp">${money(giftProduct.price)}</s></p>
        </div>
      </div>` : '')
    + `<div class="cart-free-gift">
        <div class="pdp-gift-head">
          <div>
            <span class="pdp-option-label">Select your free solid perfume</span>
            <p class="pdp-gift-sub">Complimentary with your website order — switch scent anytime:</p>
          </div>
          <span class="pdp-gift-badge">₹0</span>
        </div>
        <div class="gift-grid">${freeGiftCardsHtml(freeGift, 'data-cart-gift')}</div>
      </div>`
    + (bundleSavings > 0 ? `<div class="cart-summary cart-discount-row"><span>Bundle discount (${Math.round(bundleRate * 100)}% off on ${extraitCount} Extraits)</span><strong>−${money(bundleSavings)}</strong></div>` : '')
    + `<div class="cart-summary"><span>Subtotal (incl. free solid perfume)</span><strong>${bundleSavings > 0 ? `<s class="price-mrp">${money(subtotal)}</s> ${money(finalTotal)}` : money(subtotal)}</strong></div>`;
}
document.addEventListener('click', e => {
  const cartGiftBtn = e.target.closest('[data-cart-gift]');
  if (cartGiftBtn) { setFreeGift(cartGiftBtn.dataset.cartGift); renderCart(); return; }
  const filterBtn = e.target.closest('[data-filter]');
  if (filterBtn) { renderProducts(filterBtn.dataset.filter); return; }
  const catalogBtn = e.target.closest('[data-catalog-filter]');
  if (catalogBtn) { setCatalogFilter(catalogBtn.dataset.catalogFilter); return; }
  if (e.target.closest('#show-all-products')) { renderProducts(activeFilter, !showAllProducts); return; }
  const inc = e.target.closest('[data-bundle-inc]');
  if (inc && bundleSelection.length < BUNDLE_MAX) { bundleSelection.push(inc.dataset.bundleInc); if (bundleFeedback) bundleFeedback.textContent = ''; renderBundle(); return; }
  const dec = e.target.closest('[data-bundle-dec]');
  if (dec) { const idx = bundleSelection.lastIndexOf(dec.dataset.bundleDec); if (idx > -1) bundleSelection.splice(idx, 1); if (bundleFeedback) bundleFeedback.textContent = ''; renderBundle(); return; }
  const remIdx = e.target.closest('[data-bundle-remove-idx]');
  if (remIdx) { bundleSelection.splice(Number(remIdx.dataset.bundleRemoveIdx), 1); if (bundleFeedback) bundleFeedback.textContent = ''; renderBundle(); return; }
  if (e.target.closest('#bundle-clear')) { bundleSelection = []; if (bundleFeedback) bundleFeedback.textContent = ''; renderBundle(); return; }
  if (e.target.closest('#bundle-add') && bundleSelection.length >= BUNDLE_MIN && bundleSelection.length <= BUNDLE_MAX) {
    const addedLen = bundleSelection.length;
    const addedPct = Math.round(bundleDiscountRate(addedLen) * 100);
    bundleSelection.forEach(id => { bag[id] = (bag[id] || 0) + 1; });
    if (!freeGift) freeGift = defaultGiftFor(bundleSelection[0]);
    save();
    bundleSelection = [];
    renderBundle();
    if (bundleFeedback) bundleFeedback.innerHTML = `Your ${addedLen}-scent bundle (${addedPct}% off) + FREE Solid Perfume have been added to your bag. <a href="cart.html">View bag →</a>`;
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
    { name: 'Amazon', url: 'https://www.amazon.in/s?k=scent+games+perfume', svg: marketplaceLogos.amazon },
    { name: 'Flipkart', url: 'https://www.flipkart.com/search?q=scent+games+perfume', svg: marketplaceLogos.flipkart }
  ];
  availableTrack.innerHTML = `<div class="available-group">${marketplaces.map(m => `<a class="available-logo" href="${m.url}" target="_blank" rel="noopener noreferrer" aria-label="Search Scent Games on ${m.name}" title="Search Scent Games on ${m.name}">${m.svg}</a>`).join('')}</div>`;
}

const promisesTrack = document.querySelector('#promises-track');
if (promisesTrack) {
  const promises = [
    {
      top: '30% OIL',
      bottom: 'EXTRAIT STRENGTH',
      icon: `<path d="M12 3.5S6.5 9.8 6.5 14a5.5 5.5 0 0 0 11 0c0-4.2-5.5-10.5-5.5-10.5Z"/><path d="M9.8 14.5a2.2 2.2 0 0 0 2.2 2.2"/>`
    },
    {
      top: 'HOMEGROWN',
      bottom: 'BRAND',
      icon: `<path d="M4 10.5 12 4l8 6.5V19a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 19v-8.5Z"/><path d="M12 16v-4.5c0-1.6 1.3-2.8 2.8-2.8 0 1.6-1.2 2.8-2.8 2.8Z"/><path d="M12 13.5c-1.5 0-2.6-1.1-2.6-2.6 1.5 0 2.6 1.1 2.6 2.6Z"/>`
    },
    {
      top: 'ANIMAL',
      bottom: 'CRUELTY-FREE',
      icon: `<path d="M8.5 17.5c-2.2 0-3.5-1.5-3.5-3.4 0-2.3 2.1-4 4.7-4 1.4 0 2.6.5 3.6 1.4 1.2-2.2 3.2-3.5 5.3-3.5 1.4 0 2.4 1 2.4 2.3 0 1.1-.7 2-1.7 2.3.4.8.5 1.7.1 2.6-.6 1.4-2.2 2.3-4.2 2.3H8.5Z"/><path d="M14.2 10.6c-.4-2.8.5-5.6 1.8-6.4.9-.5 1.4.8.9 2.9-.3 1.3-.9 2.6-1.6 3.6"/><path d="M16.2 10.8c1.1-2.4 3.1-4.8 4.4-5 .8-.1.7 1.3-.4 3.1-.7 1.1-1.6 2-2.6 2.6"/>`
    },
    {
      top: 'WHO-GMP',
      bottom: 'CERTIFIED',
      icon: `<path d="M12 3.5 5.5 6v5c0 4.4 2.8 7.7 6.5 9 3.7-1.3 6.5-4.6 6.5-9V6L12 3.5Z"/><path d="m9.2 11.8 2 2 3.8-4"/>`
    },
    {
      top: 'ISO 9001',
      bottom: 'QUALITY',
      icon: `<circle cx="12" cy="11" r="5.2"/><path d="m9.8 11 1.6 1.6 3-3.2"/><path d="M9.5 15.6 8.5 20l3.5-1.6L15.5 20l-1-4.4"/>`
    },
    {
      top: 'LONG',
      bottom: 'LASTING',
      icon: `<circle cx="12" cy="12" r="7.5"/><path d="M12 8v4l2.8 2"/>`
    }
  ];

  const stampHtml = (p, suffix) => `<span class="promise-stamp" title="${p.top} ${p.bottom}">
    <svg viewBox="0 0 120 120" width="112" height="112" aria-label="${p.top} ${p.bottom}">
      <defs>
        <path id="pt-${suffix}" d="M 18,60 A 42,42 0 1,1 102,60"/>
        <path id="pb-${suffix}" d="M 14,60 A 46,46 0 1,0 106,60"/>
      </defs>
      <circle cx="60" cy="60" r="56" fill="#fff" stroke="#1a1816" stroke-width="1.4"/>
      <text fill="#1a1816" font-family="Arial,sans-serif" font-size="8.2" font-weight="700" letter-spacing="1.2">
        <textPath href="#pt-${suffix}" startOffset="50%" text-anchor="middle">${p.top}</textPath>
      </text>
      <text fill="#1a1816" font-family="Arial,sans-serif" font-size="8.2" font-weight="700" letter-spacing="1.2">
        <textPath href="#pb-${suffix}" startOffset="50%" text-anchor="middle">${p.bottom}</textPath>
      </text>
      <svg x="38" y="38" width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="#1a1816" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${p.icon}</svg>
    </svg>
  </span>`;

  const groupA = promises.map((p, i) => stampHtml(p, `a-${i}`)).join('');
  const groupB = promises.map((p, i) => stampHtml(p, `b-${i}`)).join('');
  promisesTrack.innerHTML = `<div class="promises-group">${groupA}</div><div class="promises-group" aria-hidden="true">${groupB}</div>`;
}

const heroCarousel = document.querySelector('#hero-carousel');
const heroTrack = document.querySelector('#hero-track');
const heroDots = document.querySelector('#hero-dots');
if (heroCarousel && heroTrack && heroDots) {
  const heroBanners = [
    { id: 'rich-af', name: 'Rich AF', img: 'Rich AF_Banner.png' },
    { id: 'blue-drip', name: 'Blue Drip', img: 'Blue Drip_BANNER (1).png' },
    { id: 'lush-muse', name: 'Lush Muse', img: 'Lush Muse_BANNER.png' },
    { id: 'vanillicious', name: 'Vanillicious', img: 'Vanillicious_BANNER.png' },
    { id: 'what-if', name: 'What If', img: 'What If_BANNER.png' }
  ];
  const slides = heroBanners.map(b => {
    const p = products.find(item => item.id === b.id);
    return {
      id: b.id,
      title: p ? p.name : b.name,
      href: `product.html?id=${b.id}`,
      img: b.img,
      alt: `${p ? p.name : b.name} Extrait de Parfum banner`
    };
  });

  if (slides.length) {
    heroTrack.innerHTML = slides.map((s, i) => `<article class="hero-slide${i === 0 ? ' is-active' : ''}" aria-hidden="${i === 0 ? 'false' : 'true'}">
      <a class="hero-banner-link" href="${s.href}" aria-label="Shop ${s.title}">
        <img class="hero-banner-img" src="${encodeURI(s.img)}" alt="${s.alt}">
      </a>
    </article>`).join('');

    heroDots.innerHTML = slides.map((s, i) => `<button class="hero-dot${i === 0 ? ' is-active' : ''}" type="button" data-hero-dot="${i}" role="tab" aria-selected="${i === 0 ? 'true' : 'false'}" aria-label="Slide ${i + 1}: ${s.title}"></button>`).join('');

    let heroIdx = 0;
    let heroTimer = null;
    const goHero = nextIdx => {
      heroIdx = (nextIdx + slides.length) % slides.length;
      heroTrack.style.transform = `translateX(-${heroIdx * 100}%)`;
      heroTrack.querySelectorAll('.hero-slide').forEach((el, i) => {
        const on = i === heroIdx;
        el.classList.toggle('is-active', on);
        el.setAttribute('aria-hidden', on ? 'false' : 'true');
      });
      heroDots.querySelectorAll('.hero-dot').forEach((dot, i) => {
        const on = i === heroIdx;
        dot.classList.toggle('is-active', on);
        dot.setAttribute('aria-selected', on ? 'true' : 'false');
      });
    };

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const stopHero = () => { if (heroTimer) { clearInterval(heroTimer); heroTimer = null; } };
    const startHero = () => {
      stopHero();
      if (!reduceMotion && slides.length > 1) heroTimer = setInterval(() => goHero(heroIdx + 1), 3000);
    };

    heroCarousel.addEventListener('click', e => {
      if (e.target.closest('[data-hero-prev]')) { goHero(heroIdx - 1); startHero(); return; }
      if (e.target.closest('[data-hero-next]')) { goHero(heroIdx + 1); startHero(); return; }
      const dot = e.target.closest('[data-hero-dot]');
      if (dot) { goHero(Number(dot.dataset.heroDot)); startHero(); }
    });
    heroCarousel.addEventListener('keydown', e => {
      if (e.key === 'ArrowLeft') { goHero(heroIdx - 1); startHero(); }
      if (e.key === 'ArrowRight') { goHero(heroIdx + 1); startHero(); }
    });
    heroCarousel.addEventListener('mouseenter', stopHero);
    heroCarousel.addEventListener('mouseleave', startHero);
    heroCarousel.addEventListener('focusin', stopHero);
    heroCarousel.addEventListener('focusout', startHero);

    let touchStartX = 0;
    heroCarousel.addEventListener('touchstart', e => { touchStartX = e.changedTouches[0].clientX; }, { passive: true });
    heroCarousel.addEventListener('touchend', e => {
      const dx = e.changedTouches[0].clientX - touchStartX;
      if (Math.abs(dx) > 40) { goHero(dx < 0 ? heroIdx + 1 : heroIdx - 1); startHero(); }
    }, { passive: true });

    startHero();
  }
}

const blogPosts = [
  {
    id: 'extrait-30-percent',
    category: 'Ingredients',
    readTime: '3 min read',
    title: 'Why 30% Oil Extrait de Parfum Outlasts Standard Sprays',
    excerpt: 'Most everyday fragrances stop at 10–15% perfume oil. Here is why Extrait strength clings cleanly for 8 to 12 hours.',
    productId: 'rich-af',
    image: 'Amazon/Rich AF/h.jpeg',
    body: [
      'Concentration shapes everything from opening projection to how a scent settles eight hours later. Eau de Toilette formulas dilute aromatic oils quickly with alcohol, which flashes off fast in humid weather.',
      'Every Scent Games EDP bottle—including Rich AF, Blue Drip, What If, Lush Muse, Vanillicious, and Rouge Fantasy—is compounded at 30% Extrait de Parfum oil concentration so the heart and woody base notes linger comfortably on warm pulse points.'
    ]
  },
  {
    id: 'layering-edp-and-solid',
    category: 'Layering',
    readTime: '4 min read',
    title: 'How to Layer Solid Perfume Balms With Your Signature EDP',
    excerpt: 'Combine pocket-sized solid balms with full bottles to lock moisture onto pulse points and tailor your trail from day to night.',
    productId: 'vanillicious',
    image: 'Amazon/Vanillicious/h.jpeg',
    body: [
      'Because solid perfumes sit in a skin-hugging wax and oil base, applying a dab of Vanillicious or Rich AF Solid Perfume first creates an anchor for your spray fragrance.',
      'Try starting with Vanillicious Solid Perfume on your wrists and collarbones, then misting Lush Muse or Rich AF over top—the creamy vanilla softens sharp spices while extending overall wear.'
    ]
  },
  {
    id: 'finding-your-fragrance-family',
    category: 'Fragrance Guide',
    readTime: '4 min read',
    title: 'Fresh, Floral, Vanilla or Woody: Picking a Mood for Every Hour',
    excerpt: 'Not sure where to start? Match each Scent Games note family to morning routines, workdays, and late-night plans.',
    productId: 'lush-muse',
    image: 'Amazon/Lush Muse/h.png',
    body: [
      'Crisp Citrus & Marine profiles like Blue Drip and Vetiver-Cardamom What If cut through heat effortlessly for mornings and active days.',
      'For softer daytime polish, reach for Lush Muse with Bulgarian Rose and White Freesia; when evening calls for depth, Rich AF (oud and saffron) or Vanillicious (vanilla bean and cacao) bring warmth.'
    ]
  },
  {
    id: 'coastal-citrus-blue-drip',
    category: 'Fragrance Guide',
    readTime: '3 min read',
    title: 'Inside Blue Drip: Bergamot, Sea Salt & Driftwood Freshness',
    excerpt: 'A closer look at how cold-pressed citrus and clean mineral musk create an effortless unisex daily staple.',
    productId: 'blue-drip',
    image: 'Amazon/BL (Unzipped Files)/6.png',
    body: [
      'Blue Drip opens bright with bergamot, crushed mint, and sea salt before drying down into marine lavender and driftwood.',
      'Mist twice on pulse points right after a morning shower to let the mineral musk warm into skin, or pair it with a woody base for evening contrast.'
    ]
  },
  {
    id: 'solid-perfume-travel-ritual',
    category: 'Layering',
    readTime: '3 min read',
    title: 'Pocket-Sized Craft: Why Solid Perfume Belongs in Every Carry-On',
    excerpt: 'TSA-friendly, zero-spill fragrance balms designed for quick touch-ups before meetings, flights, and dinners.',
    productId: 'what-if',
    image: 'Amazon/What IF/h.jpeg',
    body: [
      'Glass atomizers are not always convenient on the move. Solid balms in Rich AF, What If, Vanillicious, and Rouge Fantasy slip straight into a pocket or small clutch.',
      'Swipe lightly behind the ears and on inner wrists whenever you want a focused refresh without overpowering a crowded room.'
    ]
  },
  {
    id: 'rouge-fantasy-notes',
    category: 'Ingredients',
    readTime: '3 min read',
    title: 'Inside Rouge Fantasy: Black Cherry, Saffron & Resinous Cedar',
    excerpt: 'Explore the bold contrast between dark cherry brightness and smoky amberwood in our unisex statement bottle.',
    productId: 'rouge-fantasy',
    image: 'Amazon/Rouge Fantasy/h.jpeg',
    body: [
      'Rouge Fantasy balances juicy black cherry and saffron jasmine at the top with fir resin, peony, spun sugar, and cedar in the dry-down.',
      'Because the Extrait concentration projects strongly, one to two sprays on pulse points create a long-lasting, hypnotic trail well into midnight.'
    ]
  }
];

const blogGrid = document.querySelector('#blog-grid');
const blogModal = document.querySelector('#blog-modal');
if (blogGrid) {
  let activeBlogCategory = 'all';
  const renderBlog = () => {
    const visible = activeBlogCategory === 'all'
      ? blogPosts
      : blogPosts.filter(post => post.category === activeBlogCategory);
    blogGrid.innerHTML = visible.map(post => {
      const linked = products.find(p => p.id === post.productId);
      return `<article class="blog-card">
        <div class="blog-card-media"><img src="${encodeURI(post.image)}" alt="${post.title}" loading="lazy"></div>
        <div class="blog-card-body">
          <div class="blog-meta"><span>${post.category}</span><span>${post.readTime}</span></div>
          <h2>${post.title}</h2>
          <p class="blog-excerpt">${post.excerpt}</p>
          <div class="blog-card-footer">
            <button class="blog-read-btn" type="button" data-blog-open="${post.id}">Read article</button>
            ${linked ? `<a href="product.html?id=${linked.id}">${linked.name} →</a>` : ''}
          </div>
        </div>
      </article>`;
    }).join('');
  };

  document.querySelector('#blog-filters')?.addEventListener('click', e => {
    const btn = e.target.closest('[data-blog-filter]');
    if (!btn) return;
    activeBlogCategory = btn.dataset.blogFilter;
    document.querySelectorAll('[data-blog-filter]').forEach(el => {
      const on = el === btn;
      el.classList.toggle('is-active', on);
      el.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    renderBlog();
  });

  if (blogModal) {
    blogGrid.addEventListener('click', e => {
      const trigger = e.target.closest('[data-blog-open]');
      if (!trigger) return;
      const post = blogPosts.find(item => item.id === trigger.dataset.blogOpen);
      if (!post) return;
      const linked = products.find(p => p.id === post.productId);
      blogModal.innerHTML = `<div class="ugc-modal-inner">
        <div class="ugc-modal-media"><img src="${encodeURI(post.image)}" alt="${post.title}"></div>
        <div class="ugc-modal-copy">
          <button class="ugc-modal-close" type="button" aria-label="Close">×</button>
          <p class="eyebrow">${post.category} · ${post.readTime}</p>
          <h3>${post.title}</h3>
          <div class="blog-modal-paragraphs">${post.body.map(para => `<p>${para}</p>`).join('')}</div>
          <div class="ugc-modal-actions">
            ${linked ? `<a class="btn" href="product.html?id=${linked.id}">Shop ${linked.name}</a>` : ''}
            <a class="btn outline" href="index.html#bundle">Build a Bundle</a>
          </div>
        </div>
      </div>`;
      blogModal.showModal();
    });

    blogModal.addEventListener('click', e => {
      if (e.target === blogModal || e.target.closest('.ugc-modal-close')) blogModal.close();
    });
  }

  renderBlog();
}

const esc = s => String(s ?? '').replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
const AUTH_USER_KEY = 'sg-user';
const AUTH_ACCOUNTS_KEY = 'sg-accounts';
let currentUser = null;
let savedAccounts = {};
try {
  currentUser = JSON.parse(localStorage.getItem(AUTH_USER_KEY) || 'null');
  savedAccounts = JSON.parse(localStorage.getItem(AUTH_ACCOUNTS_KEY) || '{}');
} catch { }

function syncAuthUi() {
  document.querySelectorAll('[data-auth-open]').forEach(btn => {
    if (currentUser && currentUser.name) {
      btn.classList.add('is-signed-in');
      btn.setAttribute('aria-label', `Account (${currentUser.name})`);
      btn.setAttribute('title', `Signed in as ${currentUser.name}`);
    } else {
      btn.classList.remove('is-signed-in');
      btn.setAttribute('aria-label', 'Login or create account');
      btn.setAttribute('title', 'Login');
    }
  });
}

function setAuthUser(user) {
  currentUser = user;
  try {
    if (user) localStorage.setItem(AUTH_USER_KEY, JSON.stringify(user));
    else localStorage.removeItem(AUTH_USER_KEY);
  } catch { }
  syncAuthUi();
}

let authModal = document.querySelector('#auth-modal');
if (!authModal) {
  authModal = document.createElement('dialog');
  authModal.className = 'auth-modal';
  authModal.id = 'auth-modal';
  authModal.setAttribute('aria-label', 'Account sign in');
  document.body.appendChild(authModal);
}

const authState = { tab: 'email', mode: 'signin', phone: '', name: '', generatedOtp: '', otpSent: false, msg: '', isError: false };
const googleSvg = `<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
  <path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.5c-.3 1.5-1.1 2.8-2.4 3.6v3h3.9c2.3-2.1 3.5-5.2 3.5-8.8z"/>
  <path fill="#34A853" d="M12 24c3.2 0 6-1.1 8-2.9l-3.9-3c-1.1.7-2.5 1.2-4.1 1.2-3.1 0-5.8-2.1-6.7-5H1.3v3.1C3.3 21.4 7.3 24 12 24z"/>
  <path fill="#FBBC05" d="M5.3 14.3c-.2-.7-.4-1.5-.4-2.3s.1-1.6.4-2.3V6.6H1.3C.5 8.2 0 10 0 12s.5 3.8 1.3 5.4l4-3.1z"/>
  <path fill="#EA4335" d="M12 4.8c1.8 0 3.3.6 4.6 1.8l3.4-3.4C17.9 1.2 15.2 0 12 0 7.3 0 3.3 2.6 1.3 6.6l4 3.1c.9-2.9 3.6-4.9 6.7-4.9z"/>
</svg>`;

function renderAuthModal() {
  if (!authModal) return;
  if (currentUser) {
    authModal.innerHTML = `<div class="auth-head">
      <div>
        <p class="eyebrow">SCENT GAMES ACCOUNT</p>
        <h2>Welcome, ${esc(currentUser.name)}</h2>
      </div>
      <button class="auth-close" type="button" data-auth-close aria-label="Close">×</button>
    </div>
    <div class="auth-profile">
      <div class="auth-profile-card">
        <span class="auth-profile-method">Signed in via ${esc(currentUser.method)}</span>
        <strong>${esc(currentUser.name)}</strong>
        <span>${esc(currentUser.identifier)}</span>
      </div>
      <div class="auth-profile-actions">
        <a class="btn" href="cart.html">View bag</a>
        <button class="btn outline" type="button" data-auth-logout>Sign out</button>
      </div>
      <p class="auth-demo-note">Demo session stored locally in your browser.</p>
    </div>`;
    return;
  }

  const fb = `<p class="auth-feedback${authState.isError ? ' is-error' : ''}" aria-live="polite">${esc(authState.msg)}</p>`;
  let bodyHtml = '';

  if (authState.tab === 'google') {
    bodyHtml = `<form class="auth-form" id="auth-google-form">
      <div class="auth-field">
        <label for="auth-g-name">Name</label>
        <input id="auth-g-name" name="name" type="text" required placeholder="Your name" value="${esc(authState.name || 'Scent Games Guest')}">
      </div>
      <div class="auth-field">
        <label for="auth-g-email">Google Email</label>
        <input id="auth-g-email" name="email" type="email" required placeholder="you@gmail.com" value="guest@gmail.com">
      </div>
      ${fb}
      <button class="btn auth-submit" type="submit">Continue as Google user</button>
      <button class="btn outline auth-submit" type="button" data-auth-tab="email">Back to Email / Phone</button>
    </form>`;
  } else if (authState.tab === 'phone') {
    bodyHtml = `<form class="auth-form" id="auth-phone-form">
      <div class="auth-field">
        <label for="auth-p-name">Your Name (optional)</label>
        <input id="auth-p-name" name="name" type="text" placeholder="Aditi Sharma" value="${esc(authState.name)}">
      </div>
      <div class="auth-field">
        <label for="auth-p-tel">Mobile Number</label>
        <div class="auth-phone-row">
          <input id="auth-p-tel" name="phone" type="tel" required placeholder="+91 98765 43210" value="${esc(authState.phone)}">
          <button class="btn outline auth-otp-btn" type="button" data-auth-send-otp>${authState.otpSent ? 'Resend' : 'Send OTP'}</button>
        </div>
      </div>
      ${authState.otpSent ? `<div class="auth-field">
        <label for="auth-p-otp">Enter 6-Digit OTP</label>
        <input id="auth-p-otp" name="otp" type="text" inputmode="numeric" maxlength="6" required placeholder="Enter 6-digit OTP">
      </div>` : ''}
      ${fb}
      <button class="btn auth-submit" type="submit">${authState.otpSent ? 'Verify & Sign in' : 'Send OTP'}</button>
    </form>`;
  } else {
    const isSignup = authState.mode === 'signup';
    bodyHtml = `<div class="auth-subtoggle">
      <button class="auth-subbtn${!isSignup ? ' is-active' : ''}" type="button" data-auth-mode="signin">Sign In</button>
      <button class="auth-subbtn${isSignup ? ' is-active' : ''}" type="button" data-auth-mode="signup">Create Account</button>
    </div>
    <form class="auth-form" id="auth-email-form">
      ${isSignup ? `<div class="auth-field">
        <label for="auth-e-name">Full Name</label>
        <input id="auth-e-name" name="name" type="text" required placeholder="Your name">
      </div>` : ''}
      <div class="auth-field">
        <label for="auth-e-email">Email</label>
        <input id="auth-e-email" name="email" type="email" required placeholder="you@example.com">
      </div>
      <div class="auth-field">
        <label for="auth-e-pw">Password</label>
        <div class="auth-password-wrap">
          <input id="auth-e-pw" name="password" type="password" minlength="6" required placeholder="Minimum 6 characters">
          <button class="auth-pw-toggle" type="button" data-auth-pw-toggle>Show</button>
        </div>
      </div>
      ${fb}
      <button class="btn auth-submit" type="submit">${isSignup ? 'Create account' : 'Sign in'}</button>
    </form>`;
  }

  authModal.innerHTML = `<div class="auth-head">
    <div>
      <p class="eyebrow">SCENT GAMES ACCOUNT</p>
      <h2>${authState.tab === 'google' ? 'Continue with Google' : (authState.mode === 'signup' && authState.tab === 'email' ? 'Create account' : 'Sign in')}</h2>
    </div>
    <button class="auth-close" type="button" data-auth-close aria-label="Close">×</button>
  </div>
  ${authState.tab !== 'google' ? `<div class="auth-tabs" role="tablist">
    <button class="auth-tab${authState.tab === 'email' ? ' is-active' : ''}" type="button" role="tab" aria-selected="${authState.tab === 'email'}" data-auth-tab="email">Email</button>
    <button class="auth-tab${authState.tab === 'phone' ? ' is-active' : ''}" type="button" role="tab" aria-selected="${authState.tab === 'phone'}" data-auth-tab="phone">Phone OTP</button>
  </div>` : ''}
  ${bodyHtml}
  ${authState.tab !== 'google' ? `<div class="auth-divider"><span>or</span></div>
  <button class="auth-google-btn" type="button" data-auth-tab="google">${googleSvg}<span>Continue with Google</span></button>` : ''}
  <p class="auth-demo-note">Demo login only — session is saved locally in this browser.</p>`;
}

function openAuthModal() {
  authState.msg = '';
  authState.isError = false;
  if (authState.tab === 'google') authState.tab = 'email';
  renderAuthModal();
  if (typeof authModal.showModal === 'function') authModal.showModal();
  else authModal.setAttribute('open', '');
}

function closeAuthModal() {
  if (typeof authModal.close === 'function') authModal.close();
  else authModal.removeAttribute('open');
}

function triggerDemoOtp() {
  const telInput = authModal.querySelector('#auth-p-tel');
  const nameInput = authModal.querySelector('#auth-p-name');
  if (telInput) authState.phone = telInput.value.trim();
  if (nameInput) authState.name = nameInput.value.trim();
  const digits = authState.phone.replace(/\D/g, '');
  if (digits.length < 10) {
    authState.isError = true;
    authState.msg = 'Enter a valid 10-digit mobile number.';
    renderAuthModal();
    return;
  }
  authState.generatedOtp = String(Math.floor(100000 + Math.random() * 900000));
  authState.otpSent = true;
  authState.isError = false;
  authState.msg = `Demo OTP: ${authState.generatedOtp} — enter it below to sign in.`;
  renderAuthModal();
  authModal.querySelector('#auth-p-otp')?.focus();
}

document.addEventListener('click', e => {
  if (e.target.closest('[data-auth-open]')) { openAuthModal(); return; }
  if (!authModal.contains(e.target) && e.target !== authModal) return;
  if (e.target === authModal || e.target.closest('[data-auth-close]')) { closeAuthModal(); return; }
  if (e.target.closest('[data-auth-logout]')) { setAuthUser(null); renderAuthModal(); return; }
  const tabBtn = e.target.closest('[data-auth-tab]');
  if (tabBtn) {
    authState.tab = tabBtn.dataset.authTab;
    authState.msg = '';
    authState.isError = false;
    renderAuthModal();
    return;
  }
  const modeBtn = e.target.closest('[data-auth-mode]');
  if (modeBtn) {
    authState.mode = modeBtn.dataset.authMode;
    authState.msg = '';
    authState.isError = false;
    renderAuthModal();
    return;
  }
  const pwToggle = e.target.closest('[data-auth-pw-toggle]');
  if (pwToggle) {
    const pw = authModal.querySelector('#auth-e-pw');
    if (pw) {
      const show = pw.type === 'password';
      pw.type = show ? 'text' : 'password';
      pwToggle.textContent = show ? 'Hide' : 'Show';
    }
    return;
  }
  if (e.target.closest('[data-auth-send-otp]')) { triggerDemoOtp(); }
});

authModal.addEventListener('submit', e => {
  e.preventDefault();
  const form = e.target;
  if (form.id === 'auth-email-form') {
    const fd = new FormData(form);
    const email = String(fd.get('email') || '').trim().toLowerCase();
    const password = String(fd.get('password') || '');
    const name = String(fd.get('name') || '').trim();
    if (authState.mode === 'signup') {
      savedAccounts[email] = { name: name || email.split('@')[0], email, password };
      try { localStorage.setItem(AUTH_ACCOUNTS_KEY, JSON.stringify(savedAccounts)); } catch { }
      setAuthUser({ name: savedAccounts[email].name, identifier: email, method: 'Email' });
      renderAuthModal();
      return;
    }
    const acct = savedAccounts[email];
    if (!acct) {
      authState.isError = true;
      authState.msg = 'No account found for this email. Switch to Create Account.';
      renderAuthModal();
      return;
    }
    if (acct.password !== password) {
      authState.isError = true;
      authState.msg = 'Incorrect password. Please try again.';
      renderAuthModal();
      return;
    }
    setAuthUser({ name: acct.name, identifier: acct.email, method: 'Email' });
    renderAuthModal();
    return;
  }
  if (form.id === 'auth-phone-form') {
    if (!authState.otpSent) { triggerDemoOtp(); return; }
    const fd = new FormData(form);
    const otp = String(fd.get('otp') || '').trim();
    const name = String(fd.get('name') || '').trim();
    authState.phone = String(fd.get('phone') || '').trim();
    authState.name = name;
    if (otp !== authState.generatedOtp) {
      authState.isError = true;
      authState.msg = `Invalid OTP. Enter ${authState.generatedOtp} to verify.`;
      renderAuthModal();
      return;
    }
    setAuthUser({ name: name || 'Mobile Guest', identifier: authState.phone, method: 'Phone OTP' });
    authState.otpSent = false;
    authState.generatedOtp = '';
    renderAuthModal();
    return;
  }
  if (form.id === 'auth-google-form') {
    const fd = new FormData(form);
    const name = String(fd.get('name') || '').trim() || 'Scent Games Guest';
    const email = String(fd.get('email') || '').trim() || 'guest@gmail.com';
    setAuthUser({ name, identifier: email, method: 'Google' });
    authState.tab = 'email';
    renderAuthModal();
  }
});

syncAuthUi();
save(); renderBundle(); renderCart();
