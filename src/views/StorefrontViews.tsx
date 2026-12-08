import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  ChevronLeft,
  Minus,
  Plus,
  Search,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import {
  GrindSize,
  HERO_IMAGE,
  Product,
  ProductCategory,
  PRODUCTS,
  RoastLevel,
  SUBSCRIPTION_TIERS,
  TESTIMONIALS,
  WEIGHT_MULTIPLIERS,
  WeightOption,
} from '../data/catalog';
import { PageRoute } from '../types';
import { ProductVisual } from '../components/ProductArtwork';

interface ProductCardProps {
  product: Product;
  onSelect: (productId: string) => void;
  onQuickAdd: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onSelect,
  onQuickAdd,
}) => {
  return (
    <article className="group bg-[#181310] border border-[#F5F0EB]/[0.08] hover:border-[#D97706]/40 rounded-lg overflow-hidden flex flex-col transition-all duration-200 hover:-translate-y-0.5">
      <button
        type="button"
        onClick={() => onSelect(product.id)}
        className="relative aspect-[4/3] w-full overflow-hidden cursor-pointer text-left"
      >
        <ProductVisual product={product} />
      </button>

      <div className="p-5 flex-1 flex flex-col">
        <div className="flex items-center gap-2 text-xs text-[#8E8278] mb-2">
          <span>{product.category}</span>
          <span aria-hidden="true">·</span>
          <span className="text-[#D97706]">{product.availabilityLabel}</span>
        </div>

        <button
          type="button"
          onClick={() => onSelect(product.id)}
          className="text-left font-serif text-lg text-[#F5F0EB] group-hover:text-[#D97706] transition-colors leading-snug mb-2 cursor-pointer"
        >
          {product.name}
        </button>

        <p className="text-xs text-[#B8ADA3] leading-relaxed mb-5">
          {product.notes.join(' · ')}
        </p>

        <div className="mt-auto pt-4 border-t border-[#F5F0EB]/[0.07] flex items-center justify-between gap-3">
          <div>
            <span className="text-base font-semibold text-[#F5F0EB] tabular-nums">
              ${product.price.toFixed(2)}
            </span>
            {product.isCoffee && (
              <span className="text-xs text-[#8E8278] ml-1.5">/ 250g</span>
            )}
          </div>

          <button
            type="button"
            onClick={() => onQuickAdd(product)}
            className="px-3.5 py-2 text-xs font-semibold text-[#F5F0EB] bg-[#221B17] hover:bg-[#D97706] hover:text-[#0F0C0A] border border-[#F5F0EB]/12 hover:border-[#D97706] rounded-md transition-colors cursor-pointer whitespace-nowrap"
          >
            Add to Bag
          </button>
        </div>
      </div>
    </article>
  );
};

interface HomeViewProps {
  onNavigate: (route: PageRoute, productId?: string) => void;
  onQuickAdd: (product: Product) => void;
}

export const HomeView: React.FC<HomeViewProps> = ({ onNavigate, onQuickAdd }) => {
  const featuredProducts = useMemo(
    () => PRODUCTS.filter((p) => p.featured).sort((a, b) => a.featuredRank - b.featuredRank),
    []
  );

  return (
    <div>
      {/* 1. Full-Bleed Luxury Hero Banner */}
      <section className="relative min-h-[78vh] lg:min-h-[84vh] flex items-end lg:items-center overflow-hidden border-b border-[#F5F0EB]/[0.08]">
        <img
          src={HERO_IMAGE}
          alt="Freshly pulled espresso crema pouring into a smoked glass cup beside roasted beans and a matte black gooseneck kettle"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0F0C0A]/92 via-[#0F0C0A]/68 to-[#0F0C0A]/30"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0F0C0A] via-transparent to-[#0F0C0A]/35"
        />

        <div className="relative z-10 max-w-7xl mx-auto w-full px-6 lg:px-10 py-20 lg:py-28">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm text-[#D97706] tracking-wide mb-4">
              Portland Small-Batch Roastery · Harvest 2026
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-[#F5F0EB] leading-[1.08] tracking-tight mb-6">
              Crafted in Small Batches for Unhurried Rituals
            </h1>
            <p className="text-base sm:text-lg text-[#D5CBC1] leading-relaxed max-w-xl mb-9">
              Direct-trade single origins, syrupy espresso blends, and architectural brewing hardware—roasted to order on cast-iron drums and dispatched within 24 hours.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onNavigate('shop')}
                className="px-7 py-3.5 bg-[#D97706] hover:bg-[#B45309] text-[#0F0C0A] text-sm font-semibold rounded-md transition-colors inline-flex items-center gap-2 cursor-pointer whitespace-nowrap"
              >
                Explore the Collection <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('subscriptions')}
                className="px-7 py-3.5 bg-[#181310]/85 hover:bg-[#221B17] text-[#F5F0EB] text-sm font-medium border border-[#F5F0EB]/20 hover:border-[#D97706]/50 rounded-md transition-colors cursor-pointer whitespace-nowrap"
              >
                Join Subscription Club
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Ethical Sourcing & Craft Metrics Strip */}
      <section className="bg-[#181310] border-b border-[#F5F0EB]/[0.08]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-10 grid grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <p className="font-serif text-2xl sm:text-3xl text-[#F5F0EB] tabular-nums">100%</p>
            <p className="text-xs text-[#B8ADA3] mt-1">Direct Farm-Gate Traceability</p>
          </div>
          <div>
            <p className="font-serif text-2xl sm:text-3xl text-[#F5F0EB] tabular-nums">2.8×</p>
            <p className="text-xs text-[#B8ADA3] mt-1">Above Fair-Trade Floor Paid</p>
          </div>
          <div>
            <p className="font-serif text-2xl sm:text-3xl text-[#F5F0EB] tabular-nums">24 hrs</p>
            <p className="text-xs text-[#B8ADA3] mt-1">Cast-Iron Roast to Dispatch</p>
          </div>
          <div>
            <p className="font-serif text-2xl sm:text-3xl text-[#F5F0EB] tabular-nums">15 kg</p>
            <p className="text-xs text-[#B8ADA3] mt-1">Maximum Small-Batch Drum Load</p>
          </div>
        </div>
      </section>

      {/* 3. Featured Roasts & Gear Grid */}
      <section className="max-w-7xl mx-auto px-6 lg:px-10 py-20 lg:py-24">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs text-[#D97706] mb-2">Current Releases</p>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#F5F0EB]">
              Featured Roasts &amp; Precision Gear
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('shop')}
            className="text-sm font-medium text-[#D97706] hover:text-[#F5F0EB] transition-colors inline-flex items-center gap-1.5 cursor-pointer self-start sm:self-auto whitespace-nowrap"
          >
            View All 10 Releases <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onSelect={(id) => onNavigate('product', id)}
              onQuickAdd={onQuickAdd}
            />
          ))}
        </div>
      </section>

      {/* 4. Testimonials — Directly Substantiating Roast & Gear Craft */}
      <section className="bg-[#181310] border-y border-[#F5F0EB]/[0.08]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-20 lg:py-24">
          <div className="max-w-xl mb-12">
            <p className="text-xs text-[#D97706] mb-2">From the Tasting Bar &amp; Home Counters</p>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#F5F0EB]">
              What Dedicated Brewers Say
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TESTIMONIALS.map((item) => (
              <blockquote
                key={item.id}
                className="bg-[#0F0C0A] border border-[#F5F0EB]/[0.08] rounded-lg p-7 flex flex-col justify-between"
              >
                <p className="text-sm text-[#D5CBC1] leading-relaxed mb-6">
                  “{item.quote}”
                </p>
                <footer className="pt-4 border-t border-[#F5F0EB]/[0.07]">
                  <p className="text-sm font-semibold text-[#F5F0EB]">{item.author}</p>
                  <p className="text-xs text-[#B8ADA3] mt-0.5">
                    {item.role} · {item.organization}
                  </p>
                  <p className="text-xs text-[#D97706] mt-2">{item.productRef}</p>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Subscription Club Preview */}
      <section className="max-w-7xl mx-auto px-6 lg:px-10 py-20 lg:py-24">
        <div className="bg-[#181310] border border-[#F5F0EB]/[0.08] rounded-lg p-8 sm:p-12 lg:p-14 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6">
            <p className="text-xs text-[#D97706] mb-3">Aura Coffee Club</p>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#F5F0EB] mb-4">
              Never Run Dry on Peak-Season Coffee
            </h2>
            <p className="text-sm sm:text-base text-[#B8ADA3] leading-relaxed mb-7">
              Choose your roast cadence and grind preference. We reserve fresh micro-lots straight from our Probat cooling tray and ship on your schedule—with flexible pause, skip, and member gear savings.
            </p>
            <button
              type="button"
              onClick={() => onNavigate('subscriptions')}
              className="px-6 py-3 bg-[#D97706] hover:bg-[#B45309] text-[#0F0C0A] text-sm font-semibold rounded-md transition-colors inline-flex items-center gap-2 cursor-pointer whitespace-nowrap"
            >
              Compare Subscription Tiers <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="lg:col-span-6 grid sm:grid-cols-3 gap-4">
            {SUBSCRIPTION_TIERS.map((tier) => (
              <div
                key={tier.id}
                className={`p-5 rounded-md border ${
                  tier.popular
                    ? 'bg-[#0F0C0A] border-[#D97706]/50'
                    : 'bg-[#0F0C0A]/70 border-[#F5F0EB]/[0.08]'
                }`}
              >
                <p className="text-xs text-[#D97706] mb-1">
                  {tier.popular ? 'Most Popular' : tier.bagsLabel.split(' ')[0] + ' Bag'}
                </p>
                <p className="font-serif text-lg text-[#F5F0EB]">{tier.name}</p>
                <p className="text-2xl font-semibold text-[#F5F0EB] tabular-nums mt-2">
                  ${tier.monthlyPrice}
                  <span className="text-xs font-normal text-[#8E8278]">/mo</span>
                </p>
                <p className="text-xs text-[#B8ADA3] mt-2 leading-relaxed">{tier.bagsLabel}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

interface ShopViewProps {
  onNavigate: (route: PageRoute, productId?: string) => void;
  onQuickAdd: (product: Product) => void;
}

const CATEGORIES: ('All' | ProductCategory)[] = [
  'All',
  'Single Origin',
  'Espresso Blends',
  'Brewing Gear',
];

export const ShopView: React.FC<ShopViewProps> = ({ onNavigate, onQuickAdd }) => {
  const [selectedCategory, setSelectedCategory] = useState<'All' | ProductCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc'>('featured');

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const matches = PRODUCTS.filter((p) => {
      const catMatch = selectedCategory === 'All' || p.category === selectedCategory;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.shortSummary.toLowerCase().includes(q) ||
        p.notes.some((n) => n.toLowerCase().includes(q)) ||
        (p.origin && p.origin.toLowerCase().includes(q))
      );
    });

    if (sortBy === 'price-asc') {
      return [...matches].sort((a, b) => a.price - b.price);
    }
    if (sortBy === 'price-desc') {
      return [...matches].sort((a, b) => b.price - a.price);
    }
    return [...matches].sort((a, b) => a.featuredRank - b.featuredRank);
  }, [selectedCategory, searchQuery, sortBy]);

  return (
    <section className="max-w-7xl mx-auto px-6 lg:px-10 py-14 lg:py-20">
      <div className="max-w-2xl mb-10">
        <p className="text-xs text-[#D97706] mb-2">Small-Batch Catalog</p>
        <h1 className="font-serif text-4xl sm:text-5xl text-[#F5F0EB] mb-3">
          Shop Coffee &amp; Brewing Gear
        </h1>
        <p className="text-sm sm:text-base text-[#B8ADA3] leading-relaxed">
          Every coffee lot is roasted to order and stamped with its roast date. Pair with calibrated hardware engineered for thermal stability.
        </p>
      </div>

      {/* Controls Bar: Category Tabs + Live Search + Sort */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-8 mb-8 border-b border-[#F5F0EB]/[0.08]">
        {/* Interactive Category Tabs */}
        <div
          role="tablist"
          aria-label="Product categories"
          className="flex flex-wrap items-center gap-1.5 p-1 bg-[#181310] border border-[#F5F0EB]/[0.08] rounded-md self-start"
        >
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                role="tab"
                aria-selected={active}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 text-xs font-medium rounded-sm transition-colors cursor-pointer whitespace-nowrap ${
                  active
                    ? 'bg-[#D97706] text-[#0F0C0A] font-semibold'
                    : 'text-[#B8ADA3] hover:text-[#F5F0EB]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Search & Sort */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <div className="relative flex-1 sm:w-64">
            <Search className="w-4 h-4 text-[#8E8278] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search roasts, notes, gear..."
              aria-label="Search catalog"
              className="w-full pl-10 pr-8 py-2.5 text-sm bg-[#181310] border border-[#F5F0EB]/12 rounded-md text-[#F5F0EB] placeholder:text-[#8E8278]"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#8E8278] hover:text-[#F5F0EB] cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <div className="relative inline-flex items-center">
            <SlidersHorizontal className="w-3.5 h-3.5 text-[#8E8278] absolute left-3.5 pointer-events-none" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as 'featured' | 'price-asc' | 'price-desc')}
              aria-label="Sort products"
              className="w-full sm:w-auto pl-9 pr-8 py-2.5 text-sm bg-[#181310] border border-[#F5F0EB]/12 rounded-md text-[#F5F0EB] cursor-pointer"
            >
              <option value="featured">Sort: Featured</option>
              <option value="price-asc">Price: Low–High</option>
              <option value="price-desc">Price: High–Low</option>
            </select>
          </div>
        </div>
      </div>

      {/* Results count */}
      <p className="text-xs text-[#8E8278] mb-6 tabular-nums">
        Showing {filteredProducts.length} of {PRODUCTS.length} products
      </p>

      {filteredProducts.length === 0 ? (
        <div className="bg-[#181310] border border-[#F5F0EB]/[0.08] rounded-lg p-12 text-center">
          <p className="font-serif text-xl text-[#F5F0EB] mb-2">No matching products found</p>
          <p className="text-sm text-[#B8ADA3] mb-6">
            Try clearing your search terms or switching back to all categories.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory('All');
              setSearchQuery('');
              setSortBy('featured');
            }}
            className="px-5 py-2.5 bg-[#D97706] hover:bg-[#B45309] text-[#0F0C0A] text-xs font-semibold rounded-md transition-colors cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onSelect={(id) => onNavigate('product', id)}
              onQuickAdd={onQuickAdd}
            />
          ))}
        </div>
      )}
    </section>
  );
};

interface ProductDetailViewProps {
  product: Product;
  onNavigate: (route: PageRoute, productId?: string) => void;
  onAddToCart: (opts: {
    product: Product;
    roast?: RoastLevel;
    grind?: GrindSize;
    weight?: WeightOption;
    quantity: number;
  }) => void;
}

export const ProductDetailView: React.FC<ProductDetailViewProps> = ({
  product,
  onNavigate,
  onAddToCart,
}) => {
  const [roast, setRoast] = useState<RoastLevel>(product.defaultRoast);
  const [grind, setGrind] = useState<GrindSize>(product.defaultGrind);
  const [weight, setWeight] = useState<WeightOption>('250g');
  const [quantity, setQuantity] = useState(1);

  const unitPrice = product.isCoffee
    ? Number((product.price * WEIGHT_MULTIPLIERS[weight]).toFixed(2))
    : product.price;

  const related = useMemo(
    () =>
      PRODUCTS.filter((p) => p.id !== product.id)
        .sort((a, b) => Number(b.category === product.category) - Number(a.category === product.category))
        .slice(0, 3),
    [product]
  );

  const handleAdd = () => {
    onAddToCart({
      product,
      roast: product.isCoffee ? roast : undefined,
      grind: product.isCoffee ? grind : undefined,
      weight: product.isCoffee ? weight : undefined,
      quantity,
    });
  };

  return (
    <section className="max-w-7xl mx-auto px-6 lg:px-10 py-12 lg:py-16">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-[#8E8278] mb-8">
        <button
          type="button"
          onClick={() => onNavigate('shop')}
          className="inline-flex items-center gap-1 hover:text-[#F5F0EB] transition-colors cursor-pointer"
        >
          <ChevronLeft className="w-3.5 h-3.5" /> Back to Shop
        </button>
        <span aria-hidden="true">/</span>
        <span>{product.category}</span>
        <span aria-hidden="true">/</span>
        <span className="text-[#F5F0EB] truncate">{product.name}</span>
      </nav>

      {/* Contiguous 2-Column PDP Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        {/* Left: High-res Visual + Origin / Technical Dossier */}
        <div className="lg:col-span-7 space-y-6 lg:sticky lg:top-24">
          <div className="aspect-[4/3] w-full rounded-lg overflow-hidden border border-[#F5F0EB]/10 bg-[#181310]">
            <ProductVisual product={product} />
          </div>

          <div className="bg-[#181310] border border-[#F5F0EB]/[0.08] rounded-lg p-6">
            <h2 className="font-serif text-lg text-[#F5F0EB] mb-4">
              {product.isCoffee ? 'Origin & Harvest Dossier' : 'Craft & Specifications'}
            </h2>
            {product.isCoffee ? (
              <dl className="grid sm:grid-cols-3 gap-5 text-sm">
                <div>
                  <dt className="text-xs text-[#8E8278] mb-1">Origin</dt>
                  <dd className="text-[#F5F0EB]">{product.origin}</dd>
                </div>
                <div>
                  <dt className="text-xs text-[#8E8278] mb-1">Elevation</dt>
                  <dd className="text-[#F5F0EB] tabular-nums">{product.elevation}</dd>
                </div>
                <div>
                  <dt className="text-xs text-[#8E8278] mb-1">Process</dt>
                  <dd className="text-[#F5F0EB]">{product.process}</dd>
                </div>
              </dl>
            ) : (
              <dl className="grid sm:grid-cols-3 gap-5 text-sm">
                {product.specs?.map((spec) => (
                  <div key={spec.label}>
                    <dt className="text-xs text-[#8E8278] mb-1">{spec.label}</dt>
                    <dd className="text-[#F5F0EB]">{spec.value}</dd>
                  </div>
                ))}
              </dl>
            )}
          </div>
        </div>

        {/* Right: Contiguous Purchase Module */}
        <div className="lg:col-span-5 bg-[#181310] border border-[#F5F0EB]/[0.08] rounded-lg p-6 sm:p-8 space-y-6">
          <div>
            <p className="text-xs text-[#D97706] mb-2">
              {product.category} · {product.availabilityLabel}
            </p>
            <h1 className="font-serif text-3xl sm:text-4xl text-[#F5F0EB] leading-tight mb-3">
              {product.name}
            </h1>
            <p className="text-2xl font-semibold text-[#F5F0EB] tabular-nums">
              ${unitPrice.toFixed(2)}
              {product.isCoffee && (
                <span className="text-xs font-normal text-[#8E8278] ml-2">
                  per {weight} bag
                </span>
              )}
            </p>
          </div>

          <p className="text-sm text-[#B8ADA3] leading-relaxed">{product.description}</p>

          {/* Flavor / Key Notes */}
          <div className="py-4 border-y border-[#F5F0EB]/[0.08]">
            <p className="text-xs text-[#8E8278] mb-1.5">
              {product.isCoffee ? 'Tasting Notes' : 'Key Highlights'}
            </p>
            <p className="text-sm font-medium text-[#F5F0EB]">
              {product.notes.join('  ·  ')}
            </p>
          </div>

          {/* Selectors (Always available for coffee; optional roast/grind/weight shown for coffee items) */}
          {product.isCoffee ? (
            <div className="space-y-5">
              {/* Roast Level Selector */}
              <div>
                <label className="block text-xs text-[#B8ADA3] mb-2">
                  Roast Level — <span className="text-[#F5F0EB]">{roast}</span>
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {(['Light', 'Medium', 'Dark'] as RoastLevel[]).map((level) => (
                    <button
                      key={level}
                      type="button"
                      onClick={() => setRoast(level)}
                      className={`py-2.5 px-3 text-xs font-medium rounded-md border transition-colors cursor-pointer ${
                        roast === level
                          ? 'bg-[#D97706] text-[#0F0C0A] border-[#D97706] font-semibold'
                          : 'bg-[#0F0C0A] text-[#F5F0EB] border-[#F5F0EB]/15 hover:border-[#F5F0EB]/35'
                      }`}
                    >
                      {level}
                    </button>
                  ))}
                </div>
              </div>

              {/* Grind Size Dropdown */}
              <div>
                <label htmlFor="pdp-grind" className="block text-xs text-[#B8ADA3] mb-2">
                  Grind Size
                </label>
                <select
                  id="pdp-grind"
                  value={grind}
                  onChange={(e) => setGrind(e.target.value as GrindSize)}
                  className="w-full px-4 py-2.5 text-sm bg-[#0F0C0A] border border-[#F5F0EB]/15 rounded-md text-[#F5F0EB] cursor-pointer"
                >
                  <option value="Whole Bean">Whole Bean (Recommended)</option>
                  <option value="Espresso">Espresso — Fine</option>
                  <option value="Pour-Over">Pour-Over — Medium-Fine</option>
                  <option value="French Press">French Press — Coarse</option>
                </select>
              </div>

              {/* Weight Selector */}
              <div>
                <label className="block text-xs text-[#B8ADA3] mb-2">Bag Weight</label>
                <div className="grid grid-cols-3 gap-2">
                  {(['250g', '500g', '1kg'] as WeightOption[]).map((w) => {
                    const priceForW = (product.price * WEIGHT_MULTIPLIERS[w]).toFixed(0);
                    return (
                      <button
                        key={w}
                        type="button"
                        onClick={() => setWeight(w)}
                        className={`py-2.5 px-3 text-xs rounded-md border transition-colors cursor-pointer flex flex-col items-center ${
                          weight === w
                            ? 'bg-[#D97706] text-[#0F0C0A] border-[#D97706] font-semibold'
                            : 'bg-[#0F0C0A] text-[#F5F0EB] border-[#F5F0EB]/15 hover:border-[#F5F0EB]/35'
                        }`}
                      >
                        <span>{w}</span>
                        <span
                          className={`text-[11px] tabular-nums ${
                            weight === w ? 'text-[#0F0C0A]/80' : 'text-[#8E8278]'
                          }`}
                        >
                          ${priceForW}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="p-4 rounded-md bg-[#0F0C0A] border border-[#F5F0EB]/[0.08] text-xs text-[#B8ADA3] leading-relaxed">
                Includes our 2-year Aura Hardware Craftsmanship Warranty and complimentary calibration guide.
              </div>
            </div>
          )}

          {/* Quantity Stepper & Add to Cart */}
          <div className="pt-2 space-y-3">
            <div className="flex items-center gap-3">
              <div className="inline-flex items-center border border-[#F5F0EB]/15 rounded-md bg-[#0F0C0A]">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="w-11 h-12 flex items-center justify-center text-[#B8ADA3] hover:text-[#F5F0EB] cursor-pointer"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="w-10 text-center text-sm font-semibold text-[#F5F0EB] tabular-nums">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  aria-label="Increase quantity"
                  className="w-11 h-12 flex items-center justify-center text-[#B8ADA3] hover:text-[#F5F0EB] cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              <button
                type="button"
                onClick={handleAdd}
                className="flex-1 h-12 px-6 bg-[#D97706] hover:bg-[#B45309] text-[#0F0C0A] text-sm font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap tabular-nums"
              >
                Add to Cart · ${(unitPrice * quantity).toFixed(2)}
              </button>
            </div>
            <p className="text-xs text-[#8E8278]">
              Use code <span className="text-[#F5F0EB] font-medium">BREW15</span> at cart or checkout for 15% off.
            </p>
          </div>
        </div>
      </div>

      {/* Related Releases */}
      <div className="mt-20 pt-14 border-t border-[#F5F0EB]/[0.08]">
        <div className="flex items-end justify-between mb-8">
          <h2 className="font-serif text-2xl sm:text-3xl text-[#F5F0EB]">Pair With Your Ritual</h2>
          <button
            type="button"
            onClick={() => onNavigate('shop')}
            className="text-xs font-medium text-[#D97706] hover:text-[#F5F0EB] transition-colors cursor-pointer"
          >
            View All
          </button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {related.map((item) => (
            <ProductCard
              key={item.id}
              product={item}
              onSelect={(id) => onNavigate('product', id)}
              onQuickAdd={(prod) =>
                onAddToCart({
                  product: prod,
                  roast: prod.isCoffee ? prod.defaultRoast : undefined,
                  grind: prod.isCoffee ? prod.defaultGrind : undefined,
                  weight: prod.isCoffee ? '250g' : undefined,
                  quantity: 1,
                })
              }
            />
          ))}
        </div>
      </div>
    </section>
  );
};
