export type CategoryFilter = 'All' | 'Men' | 'Women' | 'Couple' | 'Shirts'

export type Product = {
  id: string
  name: string
  subtitle: string
  category: 'Men' | 'Women' | 'Couple'
  isShirt?: boolean
  price: number
  compareAtPrice?: number
  image: string
  altImage: string
  imagePosition?: string
  tag?: string
  fabric: string
  origin: string
  colorway: string
  colorHex: string
  sizes: string[]
  description: string
  craftNote: string
  care: string[]
}

export type HeroSlide = {
  id: string
  indexLabel: string
  eyebrow: string
  titleTop: string
  titleEmphasis: string
  subtitle: string
  image: string
  lookTag: string
  ctaLabel: string
  featuredProductIds: string[]
}

export type CategoryCardItem = {
  id: string
  title: string
  note: string
  filter: CategoryFilter
  image: string
  tall: boolean
  countLabel: string
}

export type LookbookMoment = {
  id: string
  title: string
  subtitle: string
  location: string
  image: string
  story: string
  productIds: string[]
}

export type AtelierChapter = {
  number: string
  title: string
  subtitle: string
  body: string
  detail: string
  image: string
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-courtyard',
    indexLabel: '01 — 03',
    eyebrow: 'THE 2026 HERITAGE EDIT',
    titleTop: 'Style together.',
    titleEmphasis: 'Stand apart.',
    subtitle:
      'Hand-illustrated botanical silks and breathable resort linens crafted for shared moments and effortless individuality.',
    image: '/images/hero-campaign-1.jpg',
    lookTag: 'LOOK 01 · COURTYARD NOIR & IVORY',
    ctaLabel: 'EXPLORE COLLECTION',
    featuredProductIds: ['midnight-garden-shirt', 'wildflower-maxi-dress'],
  },
  {
    id: 'slide-colonnade',
    indexLabel: '02 — 03',
    eyebrow: 'THE MATCHING SILHOUETTES',
    titleTop: 'Crafted in',
    titleEmphasis: 'harmony.',
    subtitle:
      'Coordinated sage-olive and alabaster prints woven from featherweight mulberry silk-linen for sunlit escapes.',
    image: '/images/hero-campaign-2.jpg',
    lookTag: 'LOOK 02 · COLONNADE SAGE SET',
    ctaLabel: 'SHOP COUPLE SETS',
    featuredProductIds: ['verdant-colonnade-set', 'ivory-atelier-shirt'],
  },
  {
    id: 'slide-reflection',
    indexLabel: '03 — 03',
    eyebrow: 'TWILIGHT ATELIER CAPSULE',
    titleTop: 'Quiet luxury,',
    titleEmphasis: 'shared.',
    subtitle:
      'Luminous indigo-charcoal silk accented with antique champagne-gold motifs, tailored for evening terraces.',
    image: '/images/hero-campaign-3.jpg',
    lookTag: 'LOOK 03 · TWILIGHT REFLECTION',
    ctaLabel: 'DISCOVER CAPSULE',
    featuredProductIds: ['twilight-reflection-set', 'together-bloom-set'],
  },
]

export const PRODUCTS: Product[] = [
  {
    id: 'midnight-garden-shirt',
    name: 'Midnight Garden Silk Shirt',
    subtitle: 'Camp-Collar Mulberry Silk',
    category: 'Men',
    isShirt: true,
    price: 3890,
    compareAtPrice: 4490,
    image: '/images/prod-midnight-garden.jpg',
    altImage: '/images/cat-printed-shirts.jpg',
    tag: 'SIGNATURE',
    fabric: '100% Pure Mulberry Silk (19 Momme)',
    origin: 'Small-Batch Atelier, Jaipur & Kochi',
    colorway: 'Obsidian & Champagne Gold',
    colorHex: '#181715',
    sizes: ['S', 'M', 'L', 'XL'],
    description:
      'Cut with a fluid camp collar and tailored straight hem, the Midnight Garden Shirt showcases hand-drawn champagne-gold botanicals resting softly against deep obsidian mulberry silk.',
    craftNote:
      'Finished with genuine mother-of-pearl buttons and French interior seams for whisper-soft comfort against skin.',
    care: ['Dry clean recommended', 'Steam on low reverse heat', 'Store on padded hanger away from direct sun'],
  },
  {
    id: 'wildflower-maxi-dress',
    name: 'Wildflower Silk Maxi Dress',
    subtitle: 'Draped Botanical Chiffon',
    category: 'Women',
    price: 5490,
    compareAtPrice: 6200,
    image: '/images/prod-wildflower-maxi.jpg',
    altImage: '/images/lookbook-rooftop.jpg',
    tag: 'ATELIER FAVORITE',
    fabric: 'Pure Silk-Chiffon with Cotton Voile Lining',
    origin: 'Hand-Illustrated Botanical Edition',
    colorway: 'Warm Ivory & Dusty Rose',
    colorHex: '#e7ddd0',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    description:
      'An airy, floor-grazing silhouette featuring fluttered kimono sleeves, a gently cinched waist, and a painterly wildflower motif that catches every golden-hour breeze.',
    craftNote:
      'Micro-pleated skirt panels create liquid movement without bulk, paired with breathable pure cotton lining.',
    care: ['Gentle cold hand wash or dry clean', 'Dry flat in shade', 'Light steam only'],
  },
  {
    id: 'together-bloom-set',
    name: 'Together in Bloom Set',
    subtitle: 'Matched Shirt & Draped Midi',
    category: 'Couple',
    price: 7890,
    compareAtPrice: 8900,
    image: '/images/prod-together-bloom.jpg',
    altImage: '/images/hero-campaign-1.jpg',
    tag: 'COUPLE EDIT',
    fabric: 'Lustrous Silk-Modal Satin Blend',
    origin: 'Matched Couple Capsule · 01',
    colorway: 'Charcoal Ink & Alabaster',
    colorHex: '#2c2a27',
    sizes: ['S', 'M', 'L', 'XL'],
    description:
      'Designed as a visual dialogue between two silhouettes—a relaxed Cuban-collar men’s shirt paired with an asymmetric cowl-neck women’s midi dress in matching alabaster floral artwork.',
    craftNote:
      'Includes both garments in individually selectable fits (specify partner sizing in checkout or bag note).',
    care: ['Dry clean or gentle silk cycle', 'Steam inside out', 'Complimentary twin garment cover included'],
  },
  {
    id: 'marigold-courtyard-shirt',
    name: 'Marigold Courtyard Shirt',
    subtitle: 'Sunlit Heritage Linen-Silk',
    category: 'Men',
    isShirt: true,
    price: 3490,
    image: '/images/prod-marigold-courtyard.jpg',
    altImage: '/images/cat-printed-shirts.jpg',
    tag: 'NEW ARRIVAL',
    fabric: '65% Belgian Flax Linen · 35% Mulberry Silk',
    origin: 'Sun-Washed Block Print Series',
    colorway: 'Burnished Marigold Ochre',
    colorHex: '#c89b54',
    sizes: ['S', 'M', 'L', 'XL'],
    description:
      'Woven from crisp flax linen softened with lustrous silk, washed in warm marigold-ochre tones with heritage tone-on-tone botanical engravings.',
    craftNote:
      'Single-needle side-gusset tailoring and natural shell buttons give effortless structure whether tucked or worn open.',
    care: ['Cold gentle wash', 'Line dry in shade', 'Press warm while slightly damp'],
  },
  {
    id: 'saffron-wrap-dress',
    name: 'Solstice Saffron Wrap Dress',
    subtitle: 'Hand-Blocked Silk Kimono Wrap',
    category: 'Women',
    price: 4990,
    image: '/images/prod-saffron-wrap.jpg',
    altImage: '/images/lookbook-rooftop.jpg',
    tag: 'LIMITED RUN',
    fabric: '100% Pure Habotai Silk',
    origin: 'Artisan Block-Printed Edition',
    colorway: 'Saffron Amber & Cream',
    colorHex: '#be893c',
    sizes: ['XS', 'S', 'M', 'L'],
    description:
      'Sculpted around a flattering wrap bodice with cascading bell sleeves, finished with antique gold-thread border trim and handcrafted tassel ties.',
    craftNote:
      'Each wrap belt is braided by hand and tipped with subtle burnished metallic tassels.',
    care: ['Dry clean only', 'Keep tassel ties secured before steaming'],
  },
  {
    id: 'ivory-atelier-shirt',
    name: 'Ivory Atelier Linework Shirt',
    subtitle: 'Minimalist Botanical Cotton-Silk',
    category: 'Men',
    isShirt: true,
    price: 3290,
    image: '/images/prod-ivory-atelier.jpg',
    altImage: '/images/cat-printed-shirts.jpg',
    tag: 'QUIET LUXURY',
    fabric: '70% Supima Cotton · 30% Mulberry Silk',
    origin: 'Sketchbook Collection',
    colorway: 'Warm Alabaster & Ink',
    colorHex: '#ece5d8',
    sizes: ['S', 'M', 'L', 'XL'],
    description:
      'Restrained yet expressive—delicate charcoal-ink and subtle gold botanical stem sketches spaced cleanly across warm alabaster cotton-silk.',
    craftNote:
      'Lightweight breathable weave engineered specifically for warm-weather destination weddings and sunlit brunches.',
    care: ['Hand wash cold', 'Dry flat', 'Warm iron with steam'],
  },
  {
    id: 'champagne-loom-coord',
    name: 'Champagne Jacquard Co-ord',
    subtitle: 'Tailored Silk Shirt & Wide Trousers',
    category: 'Women',
    price: 6290,
    image: '/images/prod-champagne-coord.jpg',
    altImage: '/images/story-atelier.jpg',
    tag: 'BESTSELLER',
    fabric: 'Botanical Jacquard Silk-Viscose',
    origin: 'Woven Heritage Looms',
    colorway: 'Champagne Sand',
    colorHex: '#dfd3be',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    description:
      'A tonal jacquard resort two-piece featuring an elongated relaxed button-down and fluid high-waisted palazzo trousers that drape like liquid light.',
    craftNote:
      'Self-patterned botanical foliage emerges subtly as the fabric catches afternoon sun.',
    care: ['Dry clean recommended', 'Steam lightly on hanger'],
  },
  {
    id: 'verdant-colonnade-set',
    name: 'Verdant Colonnade Couple Set',
    subtitle: 'Sage Leaf Linen-Silk Duo',
    category: 'Couple',
    price: 7490,
    compareAtPrice: 8400,
    image: '/images/hero-campaign-2.jpg',
    altImage: '/images/cat-printed-shirts.jpg',
    tag: 'COUPLE EDIT',
    fabric: 'Breathable Linen-Silk Blend',
    origin: 'Resort Capsule · 02',
    colorway: 'Sage Olive & Ivory',
    colorHex: '#a5a58d',
    sizes: ['S', 'M', 'L', 'XL'],
    description:
      'Inspired by sunlit Mediterranean colonnades—a crisp short-sleeve resort shirt paired with a belted flared shirt-dress in matching sage-olive botanical leaf print.',
    craftNote:
      'Includes matching sage-olive linen shirt for him and belted midi dress for her.',
    care: ['Gentle machine wash cold inside bag', 'Hang dry in shade'],
  },
  {
    id: 'twilight-reflection-set',
    name: 'Twilight Reflection Silk Set',
    subtitle: 'Evening Indigo & Gold Duo',
    category: 'Couple',
    price: 8490,
    compareAtPrice: 9500,
    image: '/images/hero-campaign-3.jpg',
    altImage: '/images/prod-midnight-garden.jpg',
    imagePosition: '44% 30%',
    tag: 'ATELIER RESERVE',
    fabric: '100% Pure Mulberry Crepe Silk',
    origin: 'Limited Evening Capsule',
    colorway: 'Indigo Charcoal & Burnished Gold',
    colorHex: '#2f323a',
    sizes: ['S', 'M', 'L', 'XL'],
    description:
      'Our flagship evening pairing: an intricate heritage damask-floral silk shirt alongside a bias-cut cowl slip dress designed to catch candlelight and evening reflections.',
    craftNote:
      'Bias-cut dress drapes effortlessly across every silhouette; delivered in a signature keepsake linen box.',
    care: ['Dry clean only', 'Store wrapped in included acid-free tissue'],
  },
]

export const CATEGORIES: CategoryCardItem[] = [
  {
    id: 'cat-men',
    title: "MEN'S COLLECTION",
    note: 'Prints with a point of view',
    filter: 'Men',
    image: '/images/prod-midnight-garden.jpg',
    tall: false,
    countLabel: '03 PIECES',
  },
  {
    id: 'cat-women',
    title: "WOMEN'S COLLECTION",
    note: 'Fluid romance, every day',
    filter: 'Women',
    image: '/images/prod-wildflower-maxi.jpg',
    tall: true,
    countLabel: '03 PIECES',
  },
  {
    id: 'cat-couple',
    title: 'COUPLE COLLECTION',
    note: 'Made to meet in the middle',
    filter: 'Couple',
    image: '/images/prod-together-bloom.jpg',
    tall: true,
    countLabel: '03 SETS',
  },
  {
    id: 'cat-shirts',
    title: 'PRINTED SHIRTS',
    note: 'Hand-illustrated silk & linen',
    filter: 'Shirts',
    image: '/images/cat-printed-shirts.jpg',
    tall: false,
    countLabel: '03 SHIRTS',
  },
]

export const LOOKBOOK_MOMENTS: LookbookMoment[] = [
  {
    id: 'moment-matching',
    title: 'THE MATCHING MOMENT',
    subtitle: 'Courtyard Gallery · Monochrome Silk',
    location: 'Udaipur Heritage Pavilion',
    image: '/images/prod-together-bloom.jpg',
    story:
      'Worn for an intimate gallery evening—coordinated botanical charcoal prints balance sharp menswear tailoring with liquid bias-drape.',
    productIds: ['together-bloom-set', 'midnight-garden-shirt'],
  },
  {
    id: 'moment-bloom',
    title: 'IN FULL BLOOM',
    subtitle: 'Archway Sun · Silk Chiffon',
    location: 'Jaipur Sandstone Conservatory',
    image: '/images/prod-wildflower-maxi.jpg',
    story:
      'Captured beneath centuries-old limestone arches and cascading bougainvillea, highlighting the weightless movement of pure silk-chiffon.',
    productIds: ['wildflower-maxi-dress', 'champagne-loom-coord'],
  },
  {
    id: 'moment-terrace',
    title: 'THE GOLDEN HOUR EDIT',
    subtitle: 'Rooftop Soirée · Shared Stories',
    location: 'Jaisalmer Sunset Terrace',
    image: '/images/lookbook-rooftop.jpg',
    story:
      'Friends and partners gathered as twilight settles over sandstone domes—expressive botanical prints designed for effortless celebration.',
    productIds: ['marigold-courtyard-shirt', 'saffron-wrap-dress', 'wildflower-maxi-dress'],
  },
]

export const INSTAGRAM_GALLERY: { id: string; image: string; caption: string; productId: string }[] = [
  {
    id: 'ig-1',
    image: '/images/hero-campaign-1.jpg',
    caption: 'Golden hour at the courtyard in Obsidian & Ivory Botanicals.',
    productId: 'midnight-garden-shirt',
  },
  {
    id: 'ig-2',
    image: '/images/prod-saffron-wrap.jpg',
    caption: 'Solstice Saffron silk catching late afternoon terrace light.',
    productId: 'saffron-wrap-dress',
  },
  {
    id: 'ig-3',
    image: '/images/prod-together-bloom.jpg',
    caption: 'Two silhouettes, one botanical language. Together in Bloom.',
    productId: 'together-bloom-set',
  },
  {
    id: 'ig-4',
    image: '/images/cat-printed-shirts.jpg',
    caption: 'Inside the shirt edit: mulberry silk, Belgian flax, Supima cotton.',
    productId: 'marigold-courtyard-shirt',
  },
  {
    id: 'ig-5',
    image: '/images/prod-champagne-coord.jpg',
    caption: 'Quiet luxury woven into tonal Champagne Jacquard.',
    productId: 'champagne-loom-coord',
  },
  {
    id: 'ig-6',
    image: '/images/story-atelier.jpg',
    caption: 'Where every Makkutty print begins—ink, woodblock, and mulberry silk.',
    productId: 'ivory-atelier-shirt',
  },
]

export const ATELIER_CHAPTERS: AtelierChapter[] = [
  {
    number: '01',
    title: 'Hand-Illustrated Botanicals',
    subtitle: 'FROM ARCHIVAL SKETCH TO SILK SCREEN',
    body: 'Every Makkutty motif originates on heavy cotton paper with fine ink nibs and botanical pigment studies before being translated onto bespoke silk and flax textiles.',
    detail: 'Each print run is deliberately capped to preserve rarity and crisp line integrity.',
    image: '/images/story-atelier.jpg',
  },
  {
    number: '02',
    title: 'Loom-Selected Natural Fibers',
    subtitle: 'BREATHABLE LUXURY FOR WARM CLIMATES',
    body: 'We weave exclusively with 19-momme mulberry silk, Belgian flax linen, and extra-long-staple Supima cotton—finished with genuine mother-of-pearl hardware.',
    detail: 'Zero synthetic sheen—only natural drape that softens gracefully with every wear.',
    image: '/images/cat-printed-shirts.jpg',
  },
  {
    number: '03',
    title: 'Designed For Shared Moments',
    subtitle: 'INDIVIDUAL POISE, EFFORTLESS HARMONY',
    body: 'Our couple edits avoid novelty matching. Instead, each piece carries distinct tailoring that stands confidently alone—yet creates unmistakable visual harmony together.',
    detail: 'Individually customizable sizing across every couple pairing.',
    image: '/images/hero-campaign-3.jpg',
  },
]

export const SIZE_GUIDE_DATA = {
  in: [
    { size: 'XS', chest: '34–36"', waist: '26–28"', shoulder: '16.5"', length: '27.5" / 51"' },
    { size: 'S', chest: '36–38"', waist: '28–30"', shoulder: '17.2"', length: '28.5" / 52"' },
    { size: 'M', chest: '38–40"', waist: '31–33"', shoulder: '18.0"', length: '29.2" / 53"' },
    { size: 'L', chest: '41–43"', waist: '34–36"', shoulder: '18.8"', length: '30.0" / 54"' },
    { size: 'XL', chest: '44–46"', waist: '37–39"', shoulder: '19.6"', length: '30.8" / 54.5"' },
  ],
  cm: [
    { size: 'XS', chest: '86–91 cm', waist: '66–71 cm', shoulder: '42 cm', length: '70 / 130 cm' },
    { size: 'S', chest: '91–97 cm', waist: '71–76 cm', shoulder: '44 cm', length: '72 / 132 cm' },
    { size: 'M', chest: '97–102 cm', waist: '79–84 cm', shoulder: '46 cm', length: '74 / 135 cm' },
    { size: 'L', chest: '104–109 cm', waist: '86–91 cm', shoulder: '48 cm', length: '76 / 137 cm' },
    { size: 'XL', chest: '112–117 cm', waist: '94–99 cm', shoulder: '50 cm', length: '78 / 138 cm' },
  ],
}

export const formatRupees = (amount: number) => `₹${amount.toLocaleString('en-IN')}`
