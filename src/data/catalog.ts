export type ProductCategory = 'Single Origin' | 'Espresso Blends' | 'Brewing Gear';

export type RoastLevel = 'Light' | 'Medium' | 'Dark';
export type GrindSize = 'Whole Bean' | 'Espresso' | 'Pour-Over' | 'French Press';
export type WeightOption = '250g' | '500g' | '1kg';

export interface Product {
  id: string;
  slug: string;
  name: string;
  price: number;
  category: ProductCategory;
  notes: string[];
  shortSummary: string;
  description: string;
  isCoffee: boolean;
  defaultRoast: RoastLevel;
  defaultGrind: GrindSize;
  origin?: string;
  elevation?: string;
  process?: string;
  specs?: { label: string; value: string }[];
  imageUrl?: string;
  artworkKey:
    | 'yirgacheffe'
    | 'colombian'
    | 'velvet-espresso'
    | 'cold-brew'
    | 'pourover-set'
    | 'gooseneck-kettle'
    | 'burr-grinder'
    | 'espresso-glasses'
    | 'matcha-bundle'
    | 'barista-apron';
  featured?: boolean;
  featuredRank: number;
  availabilityLabel: string;
}

export const HERO_IMAGE = '/src/assets/images/hero_aura_roastery_1796632406550.jpg';
export const ROASTERY_EDITORIAL_IMAGE = '/src/assets/images/editorial_small_batch_roaster_1796632411072.jpg';

export const WEIGHT_MULTIPLIERS: Record<WeightOption, number> = {
  '250g': 1,
  '500g': 1.85,
  '1kg': 3.4,
};

export const PRODUCTS: Product[] = [
  {
    id: 'prod-1',
    slug: 'ethiopian-yirgacheffe-whole-bean',
    name: 'Ethiopian Yirgacheffe Whole Bean',
    price: 22,
    category: 'Single Origin',
    notes: ['Jasmine', 'Bergamot', 'Peach'],
    shortSummary: 'Washed heirloom varietals from Gedeb, Ethiopia with crystalline floral clarity.',
    description:
      'Harvested at 2,100 meters in the Gedeb highlands, our flagship Ethiopian Yirgacheffe is sun-dried on raised bamboo beds for 18 days. Roasted gently on cast-iron drums to preserve intoxicating jasmine aromatics, brisk bergamot acidity, and a juicy white-peach finish.',
    isCoffee: true,
    defaultRoast: 'Light',
    defaultGrind: 'Whole Bean',
    origin: 'Gedeb, Yirgacheffe, Ethiopia',
    elevation: '2,050–2,180 masl',
    process: 'Washed · Raised Bed Dried',
    imageUrl: '/src/assets/images/product_yirgacheffe_bag_1796632407084.jpg',
    artworkKey: 'yirgacheffe',
    featured: true,
    featuredRank: 1,
    availabilityLabel: 'Roasted Daily',
  },
  {
    id: 'prod-2',
    slug: 'colombian-supremo-dark-roast',
    name: 'Colombian Supremo Dark Roast',
    price: 20,
    category: 'Single Origin',
    notes: ['Dark Chocolate', 'Toasted Walnut', 'Caramel'],
    shortSummary: 'Full-bodied Huila microlot developed slowly for bittersweet depth and velvety sweetness.',
    description:
      'Sourced directly from partner smallholders in San Agustín, Huila, these dense Screen-18 Supremo beans take extended caramelization gracefully. Expect lush 70% dark chocolate body, warm toasted walnut aroma, and a lingering salted caramel sweetness without bitterness.',
    isCoffee: true,
    defaultRoast: 'Dark',
    defaultGrind: 'Whole Bean',
    origin: 'San Agustín, Huila, Colombia',
    elevation: '1,750–1,900 masl',
    process: 'Fully Washed · Patio Sun-Dried',
    artworkKey: 'colombian',
    featured: false,
    featuredRank: 5,
    availabilityLabel: 'Direct Trade',
  },
  {
    id: 'prod-3',
    slug: 'velvet-crema-espresso-blend',
    name: 'Velvet Crema Espresso Blend',
    price: 24,
    category: 'Espresso Blends',
    notes: ['Hazelnut', 'Molasses', 'Rich Crema'],
    shortSummary: 'Our house flagship espresso engineered for syrupy extraction and tiger-striped crema.',
    description:
      'A meticulously balanced marriage of natural-processed Brazilian Mogiana, washed Guatemalan Antigua, and a touch of honey-processed Sumatra. Pulls like liquid satin as a straight ristretto and cuts effortlessly through textured oat or whole milk with roasted hazelnut and dark molasses notes.',
    isCoffee: true,
    defaultRoast: 'Medium',
    defaultGrind: 'Espresso',
    origin: 'Brazil · Guatemala · Sumatra',
    elevation: '1,300–1,800 masl',
    process: 'Natural & Washed Post-Roast Blend',
    imageUrl: '/src/assets/images/product_velvet_espresso_1796632408337.jpg',
    artworkKey: 'velvet-espresso',
    featured: true,
    featuredRank: 2,
    availabilityLabel: 'House Signature',
  },
  {
    id: 'prod-4',
    slug: 'cold-brew-concentrate-reserve',
    name: 'Cold Brew Concentrate Reserve',
    price: 18,
    category: 'Espresso Blends',
    notes: ['Cacao Nib', 'Vanilla Bean', 'Smooth Finish'],
    shortSummary: '20-hour Kyoto-inspired cold immersion concentrate with zero bitterness and silky body.',
    description:
      'Steeped slowly in remineralized chilled water for 20 hours using a coarse-ground Peruvian and Costa Rican blend, then micro-filtered for crystal clarity. Dilute 1:1 over clear ice with water or milk for effortless café-caliber cacao nib and Madagascar vanilla sweetness.',
    isCoffee: true,
    defaultRoast: 'Medium',
    defaultGrind: 'French Press',
    origin: 'Cajamarca, Peru · Tarrazú, Costa Rica',
    elevation: '1,650 masl',
    process: '20-Hour Cold Immersion · Small Batch',
    artworkKey: 'cold-brew',
    featured: false,
    featuredRank: 6,
    availabilityLabel: 'Small Batch',
  },
  {
    id: 'prod-5',
    slug: 'pour-over-glass-dripper-set',
    name: 'Pour-Over Glass Dripper Set',
    price: 45,
    category: 'Brewing Gear',
    notes: ['Borosilicate Glass', '60° Ribbed Cone', '600ml Server'],
    shortSummary: 'Hand-blown borosilicate glass server and spiral-fluted dripper for crisp extraction.',
    description:
      'Engineered to showcase the clarity of single-origin coffees, this matched hand-blown borosilicate glass carafe and dripper features deep internal spiral ribs that regulate airflow and extraction speed. Heat-retaining glass walls preserve aromatics from first bloom to final pour.',
    isCoffee: false,
    defaultRoast: 'Light',
    defaultGrind: 'Pour-Over',
    specs: [
      { label: 'Material', value: '3.3 Lab-Grade Borosilicate Glass' },
      { label: 'Server Capacity', value: '600 ml (2–4 Cups)' },
      { label: 'Filter Fit', value: 'Standard 02 Conical Paper Filters' },
    ],
    imageUrl: '/src/assets/images/product_pourover_set_1796632408587.jpg',
    artworkKey: 'pourover-set',
    featured: true,
    featuredRank: 3,
    availabilityLabel: 'In Stock',
  },
  {
    id: 'prod-6',
    slug: 'precision-gooseneck-electric-kettle',
    name: 'Precision Gooseneck Electric Kettle',
    price: 89,
    category: 'Brewing Gear',
    notes: ['1°C PID Control', 'Matte Black', 'Counterbalanced Spout'],
    shortSummary: 'Variable-temperature matte black electric kettle with 1°C PID precision and hold mode.',
    description:
      'Dial in your exact brew water between 40°C and 100°C with a responsive PID thermal controller and 60-minute hold function. Crafted from 304 stainless steel finished in matte obsidian powder-coat with a sculpted walnut handle and laminar-flow gooseneck spout.',
    isCoffee: false,
    defaultRoast: 'Medium',
    defaultGrind: 'Pour-Over',
    specs: [
      { label: 'Temperature Control', value: '1°C Increments (40°C–100°C)' },
      { label: 'Capacity & Power', value: '0.9 L · 1200W Quick-Heat Base' },
      { label: 'Finish', value: 'Matte Black Steel · Walnut & Copper Accent' },
    ],
    imageUrl: '/src/assets/images/product_gooseneck_kettle_1796632409394.jpg',
    artworkKey: 'gooseneck-kettle',
    featured: true,
    featuredRank: 4,
    availabilityLabel: 'Flagship Hardware',
  },
  {
    id: 'prod-7',
    slug: 'manual-ceramic-burr-grinder',
    name: 'Manual Ceramic Burr Grinder',
    price: 55,
    category: 'Brewing Gear',
    notes: ['24-Click Adjustment', 'Conical Ceramic Burrs', 'Dual Bearing'],
    shortSummary: 'Tactile anodized hand grinder with 24-click stepped dial for espresso to cold brew.',
    description:
      'Consistent particle distribution is the single greatest upgrade to any brew ritual. Our dual-bearing central shaft locks high-density conical ceramic burrs in dead-center alignment, delivering uniform grounds across 24 tactile click settings without heat transfer.',
    isCoffee: false,
    defaultRoast: 'Medium',
    defaultGrind: 'Whole Bean',
    specs: [
      { label: 'Grind Settings', value: '24 Stepped Micro-Clicks' },
      { label: 'Burr Core', value: '38mm High-Density Conical Ceramic' },
      { label: 'Hopper Capacity', value: '30g Whole Beans' },
    ],
    artworkKey: 'burr-grinder',
    featured: false,
    featuredRank: 7,
    availabilityLabel: 'In Stock',
  },
  {
    id: 'prod-8',
    slug: 'double-walled-espresso-glasses',
    name: 'Double-Walled Espresso Glasses (Set of 2)',
    price: 28,
    category: 'Brewing Gear',
    notes: ['Thermal Insulated', 'Borosilicate Glass', '90ml Demitasse'],
    shortSummary: 'Mouth-blown suspended-wall espresso vessels that keep shots hot and fingers cool.',
    description:
      'Designed specifically to frame the layered amber crema of a freshly pulled shot. Each mouth-blown 90ml vessel suspends espresso inside a vacuum-insulated double borosilicate wall, maintaining optimal drinking temperature while remaining condensation-free.',
    isCoffee: false,
    defaultRoast: 'Medium',
    defaultGrind: 'Espresso',
    specs: [
      { label: 'Set Contents', value: '2 × 90ml (3 oz) Espresso Vessels' },
      { label: 'Material', value: 'Mouth-Blown Double-Walled Borosilicate' },
      { label: 'Care', value: 'Dishwasher & Thermal-Shock Safe' },
    ],
    artworkKey: 'espresso-glasses',
    featured: false,
    featuredRank: 8,
    availabilityLabel: 'In Stock',
  },
  {
    id: 'prod-9',
    slug: 'matcha-and-espresso-tasting-bundle',
    name: 'Matcha & Espresso Tasting Bundle',
    price: 49,
    category: 'Espresso Blends',
    notes: ['Ceremonial Uji Matcha', 'House Espresso', 'Tasting Guide'],
    shortSummary: 'First-harvest ceremonial Uji matcha paired with our Velvet Crema house espresso.',
    description:
      'Crafted for elevated morning rituals and layered dirty-matcha lattes. Pairs a 40g airtight tin of stone-milled first-harvest ceremonial matcha from Uji, Kyoto with a 250g bag of freshly roasted Velvet Crema Espresso and our illustrated brew ratio card.',
    isCoffee: true,
    defaultRoast: 'Medium',
    defaultGrind: 'Espresso',
    origin: 'Uji, Kyoto · Brazil & Guatemala',
    elevation: 'Shade-Grown & High Altitude',
    process: 'Stone-Milled Tencha + Small-Batch Roast',
    artworkKey: 'matcha-bundle',
    featured: false,
    featuredRank: 9,
    availabilityLabel: 'Curated Pairing',
  },
  {
    id: 'prod-10',
    slug: 'barista-waxed-canvas-leather-apron',
    name: 'Barista Waxed Canvas & Leather Apron',
    price: 65,
    category: 'Brewing Gear',
    notes: ['14oz Waxed Canvas', 'Full-Grain Leather', 'Solid Brass Hardware'],
    shortSummary: 'Water-resistant dark charcoal waxed canvas apron with cross-back leather straps.',
    description:
      'Built for daily craft behind the espresso bar or kitchen counter. Cut from heavy 14oz dry-waxed cotton duck canvas that resists coffee splashes and develops a rich patina over years of use, suspended on vegetable-tanned full-grain leather cross-back straps with solid brass grommets.',
    isCoffee: false,
    defaultRoast: 'Dark',
    defaultGrind: 'Whole Bean',
    specs: [
      { label: 'Body Textile', value: '14oz Water-Resistant Waxed Canvas' },
      { label: 'Straps & Hardware', value: 'Full-Grain Bridle Leather · Solid Brass' },
      { label: 'Pockets', value: 'Chest Thermometer Slot + Towel Loop + 2 Hip Pockets' },
    ],
    artworkKey: 'barista-apron',
    featured: false,
    featuredRank: 10,
    availabilityLabel: 'Artisan Made',
  },
];

export interface SubscriptionTier {
  id: string;
  name: string;
  monthlyPrice: number;
  biweeklyPrice: number;
  bagsLabel: string;
  tagline: string;
  popular?: boolean;
  features: string[];
}

export const SUBSCRIPTION_TIERS: SubscriptionTier[] = [
  {
    id: 'starter',
    name: 'Starter',
    monthlyPrice: 29,
    biweeklyPrice: 26,
    bagsLabel: '1 × 340g Specialty Bag',
    tagline: 'Ideal for daily morning pour-over rituals.',
    features: [
      'One freshly roasted seasonal single-origin or blend',
      'Roast date stamped within 24 hours of dispatch',
      'Detailed origin dossier & brew recipe card',
      'Pause, skip, or change grind preference anytime',
    ],
  },
  {
    id: 'barista',
    name: 'Barista',
    monthlyPrice: 49,
    biweeklyPrice: 44,
    bagsLabel: '2 × 340g Curated Bags',
    tagline: 'Balanced rotation of espresso and filter expressions.',
    popular: true,
    features: [
      'Two curated bags tailored to your roast profile',
      'Complimentary express climate-neutral shipping',
      'Early access to rare micro-lot drops & seasonal blends',
      '10% member privilege across all brewing hardware',
    ],
  },
  {
    id: 'master-roaster',
    name: 'Master Roaster',
    monthlyPrice: 79,
    biweeklyPrice: 71,
    bagsLabel: '3 × 340g Reserve Bags',
    tagline: 'Collector-grade micro-lots chosen by our Head Roaster.',
    features: [
      'Includes exclusive Cup of Excellence & experimental lots',
      'Complimentary priority shipping & tasting journal',
      'Quarterly private virtual cupping with our Roast Master',
      '15% member privilege across all hardware & gifts',
    ],
  },
];

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  organization: string;
  productRef: string;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    quote:
      'Before switching to Aura’s Ethiopian Yirgacheffe, my morning V60 always leaned muted. Within one week of dialing in their Gedeb harvest, the jasmine aroma and crisp peach finish transformed my daily routine.',
    author: 'Elena Vance',
    role: 'Principal Architect',
    organization: 'Vance & Co. Studio, Seattle',
    productRef: 'Ethiopian Yirgacheffe Whole Bean',
  },
  {
    id: 't2',
    quote:
      'We standardized our home espresso setup around the Velvet Crema Blend and Precision Gooseneck Kettle. Extraction consistency jumped immediately—thick tiger-striped crema every morning without bitter astringency.',
    author: 'Marcus Thorne',
    role: 'Creative Director',
    organization: 'Northbound Editorial, Portland',
    productRef: 'Velvet Crema Espresso Blend',
  },
  {
    id: 't3',
    quote:
      'Every bag arrives two days off roast with complete farm-gate pricing printed on the card. The Barista Subscription completely replaced our neighborhood café runs while elevating every cup we serve guests.',
    author: 'Priya Deshmukh',
    role: 'Culinary Producer',
    organization: 'Hearth & Table Media, San Francisco',
    productRef: 'Barista Subscription Club',
  },
];

export interface FaqItem {
  id: string;
  category: 'Freshness' | 'Grind & Brew' | 'Shipping' | 'Returns';
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    category: 'Freshness',
    question: 'How fresh are Aura Roasters beans when they arrive?',
    answer:
      'We roast to order Monday through Thursday in small 15kg cast-iron drum batches. Your coffee is sealed in one-way degassing valve bags within two hours of cooling and dispatched within 24 hours, with the exact roast date stamped on every pouch. For peak flavor clarity, we recommend resting filter roasts 5 days and espresso blends 7–10 days post-roast.',
  },
  {
    id: 'faq-2',
    category: 'Freshness',
    question: 'How should I store my coffee to preserve aromatics?',
    answer:
      'Keep beans in our matte light-blocking valve pouch with excess air pressed out, or transfer to an opaque airtight canister stored in a cool, dry cabinet away from heat sources. Avoid refrigerating or freezing opened bags, as condensation dulls delicate volatile aromatics.',
  },
  {
    id: 'faq-3',
    category: 'Grind & Brew',
    question: 'Which grind size should I select if I do not own a grinder?',
    answer:
      'Select Espresso for pressurized or home portafilter machines (fine, powdered-sugar feel), Pour-Over for V60, Chemex, and drip brewers (medium-fine like table salt), and French Press for immersion or cold brew steepers (coarse sea-salt texture). If you own a burr grinder like our Manual Ceramic Burr Grinder, always choose Whole Bean for maximum aroma retention.',
  },
  {
    id: 'faq-4',
    category: 'Grind & Brew',
    question: 'What roast level works best for milk drinks vs. black filter coffee?',
    answer:
      'Light roasts accentuate floral jasmine, citrus, and stone-fruit nuance—ideal for pour-over and black filter brewing. Medium roasts balance vibrant sweetness with caramelized hazelnut body for versatile espresso or drip. Dark roasts deliver syrupy bittersweet chocolate depth that shines alongside steamed whole or oat milk.',
  },
  {
    id: 'faq-5',
    category: 'Shipping',
    question: 'Do you ship internationally and how long does delivery take?',
    answer:
      'Yes. Domestic US orders ship via 2–3 day tracked courier (free over $50). International orders to Canada, the UK, EU, UAE, Singapore, Japan, and Australia ship via DHL Express Air in 4–7 business days with full customs documentation and live milestone tracking.',
  },
  {
    id: 'faq-6',
    category: 'Shipping',
    question: 'How can I track my roast and delivery progress?',
    answer:
      'As soon as you place an order, you receive a unique Order ID (such as #AURA-8492). Enter your Order ID on our Order Tracking page at any time to follow live milestones from Order Confirmed and Freshly Roasted to Shipped and Out for Delivery.',
  },
  {
    id: 'faq-7',
    category: 'Returns',
    question: 'What is your return and freshness guarantee policy?',
    answer:
      'Brewing gear and accessories may be returned unused in original packaging within 30 days for a full refund or exchange. Because specialty coffee is roasted fresh to order, opened beans cannot be restocked—however, if any roast misses the mark or arrives damaged, contact our Portland roastery within 14 days and we will replace it or credit your account immediately.',
  },
];

export interface TrackedOrder {
  id: string;
  customerName: string;
  placedAt: string;
  estimatedDelivery: string;
  itemsSummary: string;
  total: number;
  currentStepIndex: number; // 0..3
  roastBatch: string;
  destination: string;
}

export const DEMO_ORDERS: Record<string, TrackedOrder> = {
  '#AURA-8492': {
    id: '#AURA-8492',
    customerName: 'Julian Mercer',
    placedAt: 'Dec 05, 2026 · 09:14 AM',
    estimatedDelivery: 'Dec 07, 2026 · By 6:00 PM',
    itemsSummary: 'Ethiopian Yirgacheffe (250g, Whole Bean) & Pour-Over Glass Dripper Set',
    total: 67.0,
    currentStepIndex: 2,
    roastBatch: 'Batch #GD-114 · Probat UG15',
    destination: 'San Francisco, CA',
  },
  '#AURA-7310': {
    id: '#AURA-7310',
    customerName: 'Clara Lindqvist',
    placedAt: 'Dec 03, 2026 · 02:40 PM',
    estimatedDelivery: 'Delivered · Dec 06, 2026',
    itemsSummary: 'Velvet Crema Espresso Blend (500g) & Precision Gooseneck Kettle',
    total: 133.4,
    currentStepIndex: 3,
    roastBatch: 'Batch #VC-089 · Probat UG15',
    destination: 'Seattle, WA',
  },
};
