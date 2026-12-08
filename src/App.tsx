import React, { useEffect, useMemo, useState } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';
import {
  DEMO_ORDERS,
  GrindSize,
  Product,
  PRODUCTS,
  RoastLevel,
  SubscriptionTier,
  TrackedOrder,
  WEIGHT_MULTIPLIERS,
  WeightOption,
} from './data/catalog';
import { CartItem, PageRoute, ToastMessage } from './types';
import {
  CartDrawer,
  SubscribeModal,
  ToastStack,
  WelcomeModal,
  WhatsAppWidget,
} from './components/Overlays';
import {
  HomeView,
  ProductDetailView,
  ShopView,
} from './views/StorefrontViews';
import {
  CheckoutView,
  FullCartView,
  OrderTrackingView,
  SubscriptionView,
} from './views/CommerceViews';
import {
  AboutView,
  ContactPolicyView,
  FaqView,
} from './views/EditorialViews';

const PAGE_TITLES: Record<PageRoute, string> = {
  home: 'AURA ROASTERS – Specialty Artisanal Coffee & Brewing Gear',
  shop: 'Shop Coffee & Gear – AURA ROASTERS',
  product: 'Product Details – AURA ROASTERS',
  cart: 'Your Cart – AURA ROASTERS',
  checkout: 'Secure Checkout – AURA ROASTERS',
  tracking: 'Track Your Order – AURA ROASTERS',
  subscriptions: 'Coffee Subscription Club – AURA ROASTERS',
  about: 'About Us – AURA ROASTERS',
  faq: 'FAQ – AURA ROASTERS',
  contact: 'Contact & Policies – AURA ROASTERS',
};

const NAV_LINKS: { route: PageRoute; label: string }[] = [
  { route: 'shop', label: 'Shop' },
  { route: 'subscriptions', label: 'Subscribe' },
  { route: 'tracking', label: 'Track Order' },
  { route: 'about', label: 'About' },
  { route: 'contact', label: 'Contact' },
];

export default function App() {
  const [route, setRoute] = useState<PageRoute>('home');
  const [activeProductId, setActiveProductId] = useState<string>(PRODUCTS[0].id);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartDrawerOpen, setCartDrawerOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [promoCode, setPromoCode] = useState('');
  const [promoApplied, setPromoApplied] = useState(false);

  const [orders, setOrders] = useState<Record<string, TrackedOrder>>(DEMO_ORDERS);
  const [trackingOrderId, setTrackingOrderId] = useState<string>('#AURA-8492');

  const [subscribeSelection, setSubscribeSelection] = useState<{
    tier: SubscriptionTier;
    frequency: 'monthly' | 'biweekly';
  } | null>(null);

  const [welcomeModalOpen, setWelcomeModalOpen] = useState(false);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const pushToast = (title: string, detail?: string) => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setToasts((prev) => [...prev, { id, title, detail }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4200);
  };

  // Sync document title per SPA view
  useEffect(() => {
    if (route === 'product') {
      const prod = PRODUCTS.find((p) => p.id === activeProductId);
      document.title = prod
        ? `${prod.name} – AURA ROASTERS`
        : PAGE_TITLES.product;
    } else {
      document.title = PAGE_TITLES[route];
    }
  }, [route, activeProductId]);

  // Welcome Modal governance: trigger only once per session after >= 12s dwell + user scroll intent
  useEffect(() => {
    if (sessionStorage.getItem('aura_welcome_seen') === 'true') return;
    let scrolled = false;
    let dwellComplete = false;

    const maybeOpen = () => {
      if (scrolled && dwellComplete && sessionStorage.getItem('aura_welcome_seen') !== 'true') {
        sessionStorage.setItem('aura_welcome_seen', 'true');
        setWelcomeModalOpen(true);
      }
    };

    const onScroll = () => {
      if (window.scrollY > 240) {
        scrolled = true;
        maybeOpen();
      }
    };

    const timer = window.setTimeout(() => {
      dwellComplete = true;
      maybeOpen();
    }, 12000);

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  const navigate = (nextRoute: PageRoute, productId?: string) => {
    if (productId) {
      setActiveProductId(productId);
    }
    setRoute(nextRoute);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAddToCart = ({
    product,
    roast,
    grind,
    weight,
    quantity,
  }: {
    product: Product;
    roast?: RoastLevel;
    grind?: GrindSize;
    weight?: WeightOption;
    quantity: number;
  }) => {
    const resolvedWeight: WeightOption | undefined = product.isCoffee
      ? weight || '250g'
      : undefined;
    const resolvedRoast: RoastLevel | undefined = product.isCoffee
      ? roast || product.defaultRoast
      : undefined;
    const resolvedGrind: GrindSize | undefined = product.isCoffee
      ? grind || product.defaultGrind
      : undefined;

    const unitPrice =
      product.isCoffee && resolvedWeight
        ? Number((product.price * WEIGHT_MULTIPLIERS[resolvedWeight]).toFixed(2))
        : product.price;

    const key = product.isCoffee
      ? `${product.id}-${resolvedRoast}-${resolvedGrind}-${resolvedWeight}`
      : product.id;

    setCart((prev) => {
      const existing = prev.find((i) => i.key === key);
      if (existing) {
        return prev.map((i) =>
          i.key === key ? { ...i, quantity: i.quantity + quantity } : i
        );
      }
      return [
        ...prev,
        {
          key,
          product,
          roast: resolvedRoast,
          grind: resolvedGrind,
          weight: resolvedWeight,
          unitPrice,
          quantity,
        },
      ];
    });

    setCartDrawerOpen(true);
    pushToast(
      `Added ${product.name}`,
      product.isCoffee
        ? `${resolvedRoast} · ${resolvedGrind} · ${resolvedWeight}`
        : `Qty ${quantity} added to your bag`
    );
  };

  const handleQuickAdd = (product: Product) => {
    handleAddToCart({
      product,
      roast: product.isCoffee ? product.defaultRoast : undefined,
      grind: product.isCoffee ? product.defaultGrind : undefined,
      weight: product.isCoffee ? '250g' : undefined,
      quantity: 1,
    });
  };

  const handleUpdateQty = (key: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (key: string) => {
    setCart((prev) => prev.filter((item) => item.key !== key));
  };

  const handleApplyPromo = (rawCode: string): { ok: boolean; message: string } => {
    const cleaned = rawCode.trim().toUpperCase();
    if (cleaned === 'BREW15') {
      setPromoCode('BREW15');
      setPromoApplied(true);
      pushToast('Promo code BREW15 applied', '15% discount activated on your order.');
      return { ok: true, message: 'Code BREW15 applied — 15% off.' };
    }
    return {
      ok: false,
      message: 'Unrecognized code. Try BREW15 for 15% off your order.',
    };
  };

  const handleRemovePromo = () => {
    setPromoApplied(false);
    setPromoCode('');
  };

  const totalItemCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const subtotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0),
    [cart]
  );

  const discount = promoApplied ? Number((subtotal * 0.15).toFixed(2)) : 0;
  const discountedSubtotal = Math.max(0, subtotal - discount);
  const shipping = cart.length === 0 ? 0 : subtotal >= 50 ? 0 : 6;
  const total = Number((discountedSubtotal + shipping).toFixed(2));

  const handlePlaceOrder = ({
    customerName,
    destination,
  }: {
    customerName: string;
    email: string;
    destination: string;
    paymentMethod: string;
  }): TrackedOrder => {
    const randomNum = Math.floor(1000 + Math.random() * 9000);
    const orderId = `#AURA-${randomNum}`;
    const itemsSummary = cart
      .map((item) =>
        item.product.isCoffee
          ? `${item.product.name} (${item.weight}, ${item.grind}) ×${item.quantity}`
          : `${item.product.name} ×${item.quantity}`
      )
      .join(' · ');

    const newOrder: TrackedOrder = {
      id: orderId,
      customerName,
      placedAt: 'Dec 07, 2026 · Just now',
      estimatedDelivery: 'Dec 10, 2026 · By 6:00 PM',
      itemsSummary,
      total,
      currentStepIndex: 0,
      roastBatch: `Batch #AR-${randomNum.toString().slice(-3)} · Probat UG15`,
      destination,
    };

    setOrders((prev) => ({ [orderId]: newOrder, ...prev }));
    setTrackingOrderId(orderId);
    setCart([]);
    setPromoApplied(false);
    setPromoCode('');
    pushToast(`Order ${orderId} confirmed`, 'Queued for our next small-batch cast-iron roast.');
    return newOrder;
  };

  const handleAdvanceTrackingStep = (orderId: string) => {
    setOrders((prev) => {
      const existing = prev[orderId];
      if (!existing || existing.currentStepIndex >= 3) return prev;
      return {
        ...prev,
        [orderId]: {
          ...existing,
          currentStepIndex: existing.currentStepIndex + 1,
        },
      };
    });
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim() || !newsletterEmail.includes('@')) return;
    setNewsletterSubscribed(true);
    setNewsletterEmail('');
    pushToast('Subscribed to Aura Dispatch', 'Use code BREW15 anytime for 15% off your first roast.');
  };

  const activeProduct = useMemo(
    () => PRODUCTS.find((p) => p.id === activeProductId) || PRODUCTS[0],
    [activeProductId]
  );

  return (
    <div className="min-h-screen bg-[#0F0C0A] text-[#F5F0EB] flex flex-col">
      {/* Strict 3-Zone Top Bar Contract */}
      <header className="sticky top-0 z-40 glass-bar border-b border-[#F5F0EB]/[0.08]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Wordmark */}
          <button
            type="button"
            onClick={() => navigate('home')}
            className="font-serif text-lg sm:text-xl tracking-[0.14em] text-[#F5F0EB] hover:text-[#D97706] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            AURA ROASTERS
          </button>

          {/* Zone 2: 5 Concise Single-Line Nav Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-[#B8ADA3]"
          >
            {NAV_LINKS.map((link) => {
              const active = route === link.route || (link.route === 'shop' && route === 'product');
              return (
                <button
                  key={link.route}
                  type="button"
                  onClick={() => navigate(link.route)}
                  className={`py-1 border-b transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'text-[#F5F0EB] border-[#D97706]'
                      : 'border-transparent hover:text-[#F5F0EB] hover:border-[#F5F0EB]/30'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: 1 Primary Action (+ Mobile Menu Toggle) */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setCartDrawerOpen(true)}
              aria-label={`Open shopping bag with ${totalItemCount} items`}
              className="px-4 py-2 text-xs font-semibold text-[#0F0C0A] bg-[#D97706] hover:bg-[#B45309] rounded-md transition-colors inline-flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer tabular-nums"
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              <span>Bag ({totalItemCount})</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle mobile menu"
              aria-expanded={mobileMenuOpen}
              className="md:hidden p-2 text-[#F5F0EB] hover:text-[#D97706] rounded-md cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        {mobileMenuOpen && (
          <nav
            aria-label="Mobile navigation"
            className="md:hidden border-t border-[#F5F0EB]/[0.08] bg-[#14100D] px-6 py-5"
          >
            <div className="grid grid-cols-2 gap-3 text-sm">
              {(
                [
                  ['home', 'Home'],
                  ['shop', 'Shop Collection'],
                  ['subscriptions', 'Subscription Club'],
                  ['tracking', 'Track Order'],
                  ['cart', `Full Cart (${totalItemCount})`],
                  ['checkout', 'Checkout'],
                  ['about', 'About Us'],
                  ['faq', 'FAQ'],
                  ['contact', 'Contact & Policies'],
                ] as [PageRoute, string][]
              ).map(([target, label]) => (
                <button
                  key={target}
                  type="button"
                  onClick={() => navigate(target)}
                  className={`py-2.5 px-3 text-left rounded-md transition-colors cursor-pointer ${
                    route === target
                      ? 'bg-[#221B17] text-[#D97706] font-medium'
                      : 'text-[#D5CBC1] hover:bg-[#181310]'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </nav>
        )}
      </header>

      {/* Main View Router */}
      <main className="flex-1">
        {route === 'home' && (
          <HomeView onNavigate={navigate} onQuickAdd={handleQuickAdd} />
        )}
        {route === 'shop' && (
          <ShopView onNavigate={navigate} onQuickAdd={handleQuickAdd} />
        )}
        {route === 'product' && (
          <ProductDetailView
            key={activeProduct.id}
            product={activeProduct}
            onNavigate={navigate}
            onAddToCart={handleAddToCart}
          />
        )}
        {route === 'cart' && (
          <FullCartView
            items={cart}
            promoCode={promoCode}
            promoApplied={promoApplied}
            onApplyPromo={handleApplyPromo}
            onRemovePromo={handleRemovePromo}
            onUpdateQty={handleUpdateQty}
            onRemoveItem={handleRemoveItem}
            onNavigate={navigate}
            subtotal={subtotal}
            discount={discount}
            shipping={shipping}
            total={total}
          />
        )}
        {route === 'checkout' && (
          <CheckoutView
            items={cart}
            promoApplied={promoApplied}
            onApplyPromo={handleApplyPromo}
            subtotal={subtotal}
            discount={discount}
            shipping={shipping}
            total={total}
            onPlaceOrder={handlePlaceOrder}
            onTrackOrder={(id) => {
              setTrackingOrderId(id);
              navigate('tracking');
            }}
            onNavigate={navigate}
          />
        )}
        {route === 'tracking' && (
          <OrderTrackingView
            key={trackingOrderId}
            orders={orders}
            initialOrderId={trackingOrderId}
            onAdvanceStep={handleAdvanceTrackingStep}
          />
        )}
        {route === 'subscriptions' && (
          <SubscriptionView
            onSelectTier={(tier, frequency) =>
              setSubscribeSelection({ tier, frequency })
            }
          />
        )}
        {route === 'about' && <AboutView onNavigate={navigate} />}
        {route === 'faq' && <FaqView onNavigate={navigate} />}
        {route === 'contact' && (
          <ContactPolicyView
            onSubmitContact={({ name, topic }) =>
              pushToast(
                `Thank you, ${name}`,
                `Your ${topic.toLowerCase()} note has been received by our roastery.`
              )
            }
          />
        )}
      </main>

      {/* Editorial Footer with Newsletter Opt-In & Full 10-View Directory */}
      <footer className="bg-[#181310] border-t border-[#F5F0EB]/[0.08] mt-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16 grid grid-cols-1 md:grid-cols-12 gap-10">
          {/* Brand Column */}
          <div className="md:col-span-4 space-y-4">
            <button
              type="button"
              onClick={() => navigate('home')}
              className="font-serif text-xl tracking-[0.14em] text-[#F5F0EB] cursor-pointer"
            >
              AURA ROASTERS
            </button>
            <p className="text-sm text-[#B8ADA3] leading-relaxed max-w-xs">
              Specialty artisanal coffee roasted in 15 kg cast-iron batches in Portland, Oregon, paired with calibrated brewing hardware.
            </p>
            <button
              type="button"
              onClick={() => setWelcomeModalOpen(true)}
              className="text-xs text-[#D97706] hover:text-[#F5F0EB] underline underline-offset-4 transition-colors cursor-pointer"
            >
              Claim 15% Off Your First Roast (BREW15)
            </button>
          </div>

          {/* Storefront Links */}
          <div className="md:col-span-2 space-y-3">
            <p className="text-xs font-semibold text-[#F5F0EB]">Storefront</p>
            <ul className="space-y-2 text-sm text-[#B8ADA3]">
              <li>
                <button type="button" onClick={() => navigate('home')} className="hover:text-[#F5F0EB] cursor-pointer">
                  Home
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigate('shop')} className="hover:text-[#F5F0EB] cursor-pointer">
                  Shop All
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigate('subscriptions')} className="hover:text-[#F5F0EB] cursor-pointer">
                  Subscription Club
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigate('cart')} className="hover:text-[#F5F0EB] cursor-pointer">
                  Shopping Cart
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigate('checkout')} className="hover:text-[#F5F0EB] cursor-pointer">
                  Checkout
                </button>
              </li>
            </ul>
          </div>

          {/* Roastery & Support */}
          <div className="md:col-span-2 space-y-3">
            <p className="text-xs font-semibold text-[#F5F0EB]">Roastery</p>
            <ul className="space-y-2 text-sm text-[#B8ADA3]">
              <li>
                <button type="button" onClick={() => navigate('about')} className="hover:text-[#F5F0EB] cursor-pointer">
                  About Us
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigate('tracking')} className="hover:text-[#F5F0EB] cursor-pointer">
                  Order Tracking
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigate('faq')} className="hover:text-[#F5F0EB] cursor-pointer">
                  FAQ &amp; Brew Guide
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigate('contact')} className="hover:text-[#F5F0EB] cursor-pointer">
                  Contact &amp; Policies
                </button>
              </li>
            </ul>
          </div>

          {/* Newsletter Opt-In */}
          <div className="md:col-span-4 space-y-3">
            <p className="text-xs font-semibold text-[#F5F0EB]">The Harvest Dispatch</p>
            <p className="text-sm text-[#B8ADA3] leading-relaxed">
              Receive micro-lot release alerts, extraction notes, and 15% off your first roast.
            </p>
            {newsletterSubscribed ? (
              <p className="text-xs text-[#D97706] py-2">
                You are on the list. Use code BREW15 at checkout for 15% off.
              </p>
            ) : (
              <form onSubmit={handleNewsletterSubmit} className="flex gap-2 pt-1">
                <input
                  type="email"
                  required
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="Email address"
                  aria-label="Newsletter email address"
                  className="flex-1 min-w-0 px-3.5 py-2.5 text-sm bg-[#0F0C0A] border border-[#F5F0EB]/15 rounded-md text-[#F5F0EB] placeholder:text-[#8E8278]"
                />
                <button
                  type="submit"
                  className="px-4 py-2.5 bg-[#D97706] hover:bg-[#B45309] text-[#0F0C0A] text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap"
                >
                  Join
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="border-t border-[#F5F0EB]/[0.07]">
          <div className="max-w-7xl mx-auto px-6 lg:px-10 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#8E8278]">
            <p>© 2026 AURA ROASTERS. All rights reserved. Roasted in Portland, Oregon.</p>
            <div className="flex items-center gap-5">
              <button type="button" onClick={() => navigate('contact')} className="hover:text-[#F5F0EB] cursor-pointer">
                Privacy Policy
              </button>
              <button type="button" onClick={() => navigate('contact')} className="hover:text-[#F5F0EB] cursor-pointer">
                Refund Terms
              </button>
              <button type="button" onClick={() => navigate('faq')} className="hover:text-[#F5F0EB] cursor-pointer">
                Shipping FAQ
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* Overlays & Global Widgets */}
      <CartDrawer
        open={cartDrawerOpen}
        onClose={() => setCartDrawerOpen(false)}
        items={cart}
        promoCode={promoCode}
        promoApplied={promoApplied}
        onApplyPromo={handleApplyPromo}
        onRemovePromo={handleRemovePromo}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onNavigate={navigate}
        subtotal={subtotal}
        discount={discount}
        shipping={shipping}
        total={total}
      />

      <WelcomeModal
        open={welcomeModalOpen}
        onClose={() => {
          sessionStorage.setItem('aura_welcome_seen', 'true');
          setWelcomeModalOpen(false);
        }}
        onClaimCode={() => {
          setPromoCode('BREW15');
          setPromoApplied(true);
          pushToast('15% Offer Unlocked', 'Promo code BREW15 is automatically applied to your bag.');
        }}
      />

      <SubscribeModal
        tier={subscribeSelection?.tier || null}
        frequency={subscribeSelection?.frequency || 'monthly'}
        onClose={() => setSubscribeSelection(null)}
        onComplete={(summary) => {
          pushToast(
            `${summary.tierName} Club Activated`,
            `${summary.roast} roast · ${summary.grind} · $${summary.price}/${
              summary.frequency === 'monthly' ? 'mo' : 'box'
            }`
          );
        }}
      />

      <ToastStack
        toasts={toasts}
        onDismiss={(id) => setToasts((prev) => prev.filter((t) => t.id !== id))}
      />

      <WhatsAppWidget
        onMessageSent={() =>
          pushToast(
            'WhatsApp note dispatched',
            'Our roastery concierge received your inquiry and will reply within 5 minutes.'
          )
        }
      />
    </div>
  );
}
