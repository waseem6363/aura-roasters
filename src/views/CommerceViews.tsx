import React, { useState } from 'react';
import {
  ArrowRight,
  Check,
  CreditCard,
  Flame,
  Minus,
  PackageCheck,
  Plus,
  Search,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  Tag,
  Trash2,
  Truck,
} from 'lucide-react';
import { motion } from 'motion/react';
import {
  SUBSCRIPTION_TIERS,
  SubscriptionTier,
  TrackedOrder,
} from '../data/catalog';
import { CartItem, PageRoute } from '../types';
import { ProductVisual } from '../components/ProductArtwork';

interface FullCartViewProps {
  items: CartItem[];
  promoCode: string;
  promoApplied: boolean;
  onApplyPromo: (code: string) => { ok: boolean; message: string };
  onRemovePromo: () => void;
  onUpdateQty: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onNavigate: (route: PageRoute, productId?: string) => void;
  subtotal: number;
  discount: number;
  shipping: number;
  total: number;
}

export const FullCartView: React.FC<FullCartViewProps> = ({
  items,
  promoCode,
  promoApplied,
  onApplyPromo,
  onRemovePromo,
  onUpdateQty,
  onRemoveItem,
  onNavigate,
  subtotal,
  discount,
  shipping,
  total,
}) => {
  const [codeInput, setCodeInput] = useState(promoCode);
  const [promoMsg, setPromoMsg] = useState<{ ok: boolean; message: string } | null>(null);

  const handleApply = (e: React.FormEvent) => {
    e.preventDefault();
    setPromoMsg(onApplyPromo(codeInput));
  };

  return (
    <section className="max-w-7xl mx-auto px-6 lg:px-10 py-14 lg:py-20">
      <div className="mb-10">
        <p className="text-xs text-[#D97706] mb-2">Shopping Bag</p>
        <h1 className="font-serif text-4xl sm:text-5xl text-[#F5F0EB]">Your Cart</h1>
      </div>

      {items.length === 0 ? (
        <div className="bg-[#181310] border border-[#F5F0EB]/[0.08] rounded-lg p-14 text-center max-w-2xl mx-auto">
          <ShoppingBag className="w-10 h-10 text-[#8E8278] mx-auto mb-4" strokeWidth={1.3} />
          <h2 className="font-serif text-2xl text-[#F5F0EB] mb-2">Your bag is currently empty</h2>
          <p className="text-sm text-[#B8ADA3] mb-8 max-w-md mx-auto leading-relaxed">
            Discover single-origin whole beans roasted in small batches or precision brewing hardware.
          </p>
          <button
            type="button"
            onClick={() => onNavigate('shop')}
            className="px-7 py-3 bg-[#D97706] hover:bg-[#B45309] text-[#0F0C0A] text-sm font-semibold rounded-md transition-colors cursor-pointer"
          >
            Explore Shop
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Cart Items Table */}
          <div className="lg:col-span-8 bg-[#181310] border border-[#F5F0EB]/[0.08] rounded-lg divide-y divide-[#F5F0EB]/[0.07]">
            {items.map((item) => (
              <div key={item.key} className="p-6 flex flex-col sm:flex-row gap-5 items-start sm:items-center">
                <button
                  type="button"
                  onClick={() => onNavigate('product', item.product.id)}
                  className="w-24 h-24 rounded-md overflow-hidden border border-[#F5F0EB]/10 shrink-0 cursor-pointer group"
                >
                  <ProductVisual product={item.product} />
                </button>

                <div className="flex-1 min-w-0">
                  <p className="text-xs text-[#8E8278] mb-1">{item.product.category}</p>
                  <button
                    type="button"
                    onClick={() => onNavigate('product', item.product.id)}
                    className="font-serif text-lg text-[#F5F0EB] hover:text-[#D97706] transition-colors text-left cursor-pointer"
                  >
                    {item.product.name}
                  </button>
                  {item.product.isCoffee && (
                    <p className="text-xs text-[#B8ADA3] mt-1">
                      {item.roast} Roast · {item.grind} · {item.weight}
                    </p>
                  )}
                  <p className="text-xs text-[#8E8278] mt-1 tabular-nums">
                    ${item.unitPrice.toFixed(2)} each
                  </p>
                </div>

                <div className="flex items-center justify-between sm:justify-end gap-6 w-full sm:w-auto">
                  <div className="inline-flex items-center border border-[#F5F0EB]/15 rounded-md bg-[#0F0C0A]">
                    <button
                      type="button"
                      onClick={() => onUpdateQty(item.key, -1)}
                      aria-label="Decrease quantity"
                      className="w-9 h-9 flex items-center justify-center text-[#B8ADA3] hover:text-[#F5F0EB] cursor-pointer"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="w-9 text-center text-sm font-medium text-[#F5F0EB] tabular-nums">
                      {item.quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => onUpdateQty(item.key, 1)}
                      aria-label="Increase quantity"
                      className="w-9 h-9 flex items-center justify-center text-[#B8ADA3] hover:text-[#F5F0EB] cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <p className="text-base font-semibold text-[#F5F0EB] tabular-nums min-w-[4.5rem] text-right">
                    ${(item.unitPrice * item.quantity).toFixed(2)}
                  </p>

                  <button
                    type="button"
                    onClick={() => onRemoveItem(item.key)}
                    aria-label={`Remove ${item.product.name}`}
                    className="p-2 text-[#8E8278] hover:text-[#F5F0EB] transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary Sidebar */}
          <aside className="lg:col-span-4 bg-[#181310] border border-[#F5F0EB]/[0.08] rounded-lg p-6 sm:p-7 space-y-6 lg:sticky lg:top-24">
            <h2 className="font-serif text-xl text-[#F5F0EB]">Order Summary</h2>

            <form onSubmit={handleApply} className="space-y-2">
              <label htmlFor="cart-promo" className="block text-xs text-[#B8ADA3]">
                Promo Code
              </label>
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <Tag className="w-3.5 h-3.5 text-[#8E8278] absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    id="cart-promo"
                    type="text"
                    value={codeInput}
                    onChange={(e) => setCodeInput(e.target.value)}
                    placeholder="Enter BREW15"
                    className="w-full pl-9 pr-3 py-2.5 text-sm bg-[#0F0C0A] border border-[#F5F0EB]/15 rounded-md text-[#F5F0EB] placeholder:text-[#8E8278]"
                  />
                </div>
                <button
                  type="submit"
                  className="px-4 py-2.5 text-xs font-semibold bg-[#221B17] hover:bg-[#2E251F] border border-[#F5F0EB]/15 text-[#F5F0EB] rounded-md transition-colors cursor-pointer whitespace-nowrap"
                >
                  Apply
                </button>
              </div>
              {promoApplied && (
                <div className="flex items-center justify-between text-xs text-[#D97706] pt-1">
                  <span>BREW15 applied (15% off)</span>
                  <button
                    type="button"
                    onClick={() => {
                      onRemovePromo();
                      setCodeInput('');
                      setPromoMsg(null);
                    }}
                    className="underline hover:text-[#F5F0EB] cursor-pointer"
                  >
                    Remove
                  </button>
                </div>
              )}
              {promoMsg && !promoMsg.ok && (
                <p className="text-xs text-amber-400">{promoMsg.message}</p>
              )}
            </form>

            <div className="space-y-2.5 text-sm pt-4 border-t border-[#F5F0EB]/[0.08]">
              <div className="flex justify-between text-[#B8ADA3]">
                <span>Subtotal</span>
                <span className="tabular-nums">${subtotal.toFixed(2)}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-[#D97706]">
                  <span>Discount (15%)</span>
                  <span className="tabular-nums">−${discount.toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between text-[#B8ADA3]">
                <span>Shipping</span>
                <span className="tabular-nums">
                  {shipping === 0 ? 'Complimentary' : `$${shipping.toFixed(2)}`}
                </span>
              </div>
              <div className="flex justify-between text-base font-semibold text-[#F5F0EB] pt-3 border-t border-[#F5F0EB]/10">
                <span>Estimated Total</span>
                <span className="tabular-nums">${total.toFixed(2)}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('checkout')}
              className="w-full py-3.5 px-6 bg-[#D97706] hover:bg-[#B45309] text-[#0F0C0A] text-sm font-semibold rounded-md transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              Proceed to Checkout <ArrowRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => onNavigate('shop')}
              className="w-full py-2.5 text-xs text-[#B8ADA3] hover:text-[#F5F0EB] transition-colors cursor-pointer"
            >
              Continue Shopping
            </button>
          </aside>
        </div>
      )}
    </section>
  );
};

interface CheckoutViewProps {
  items: CartItem[];
  promoApplied: boolean;
  onApplyPromo: (code: string) => { ok: boolean; message: string };
  subtotal: number;
  discount: number;
  shipping: number;
  total: number;
  onPlaceOrder: (orderDetails: {
    customerName: string;
    email: string;
    destination: string;
    paymentMethod: string;
  }) => TrackedOrder;
  onTrackOrder: (orderId: string) => void;
  onNavigate: (route: PageRoute) => void;
}

export const CheckoutView: React.FC<CheckoutViewProps> = ({
  items,
  promoApplied,
  onApplyPromo,
  subtotal,
  discount,
  shipping,
  total,
  onPlaceOrder,
  onTrackOrder,
  onNavigate,
}) => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [street, setStreet] = useState('');
  const [city, setCity] = useState('');
  const [region, setRegion] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [country, setCountry] = useState('United States');

  const [paymentMethod, setPaymentMethod] = useState<'stripe' | 'upi'>('stripe');
  const [cardNumber, setCardNumber] = useState('4242 4242 4242 4242');
  const [cardExpiry, setCardExpiry] = useState('09/28');
  const [cardCvc, setCardCvc] = useState('424');
  const [upiId, setUpiId] = useState('barista@okaxis');

  const [promoInput, setPromoInput] = useState('');
  const [promoError, setPromoError] = useState('');
  const [formError, setFormError] = useState('');
  const [confirmedOrder, setConfirmedOrder] = useState<TrackedOrder | null>(null);

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim() || !street.trim() || !city.trim() || !postalCode.trim()) {
      setFormError('Please complete all required shipping fields before placing your order.');
      return;
    }
    if (paymentMethod === 'stripe' && cardNumber.replace(/\s/g, '').length < 12) {
      setFormError('Please enter a valid card number.');
      return;
    }
    if (paymentMethod === 'upi' && !upiId.includes('@')) {
      setFormError('Please enter a valid UPI handle (e.g. name@okaxis).');
      return;
    }
    setFormError('');
    const created = onPlaceOrder({
      customerName: fullName.trim(),
      email: email.trim(),
      destination: `${city.trim()}, ${region.trim() || country}`,
      paymentMethod: paymentMethod === 'stripe' ? 'Stripe Card (Test)' : `Razorpay UPI (${upiId})`,
    });
    setConfirmedOrder(created);
  };

  if (confirmedOrder) {
    return (
      <section className="max-w-3xl mx-auto px-6 lg:px-10 py-16 lg:py-24">
        <div className="bg-[#181310] border border-[#D97706]/40 rounded-lg p-8 sm:p-12 space-y-7">
          <div className="flex items-center gap-3 text-[#D97706]">
            <div className="w-10 h-10 rounded-full bg-[#D97706]/15 border border-[#D97706]/40 flex items-center justify-center shrink-0">
              <Check className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs tracking-wide">Roast Order Confirmed</p>
              <h1 className="font-serif text-2xl sm:text-3xl text-[#F5F0EB]">
                Thank you, {confirmedOrder.customerName}
              </h1>
            </div>
          </div>

          <p className="text-sm text-[#B8ADA3] leading-relaxed">
            Your order has entered our small-batch Probat roasting queue. A confirmation receipt has been dispatched to your inbox.
          </p>

          <dl className="grid sm:grid-cols-2 gap-5 p-6 rounded-md bg-[#0F0C0A] border border-[#F5F0EB]/[0.08] text-sm">
            <div>
              <dt className="text-xs text-[#8E8278] mb-1">Order ID</dt>
              <dd className="font-semibold text-[#D97706] tabular-nums text-base">
                {confirmedOrder.id}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-[#8E8278] mb-1">Total Paid</dt>
              <dd className="font-semibold text-[#F5F0EB] tabular-nums text-base">
                ${confirmedOrder.total.toFixed(2)}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-[#8E8278] mb-1">Roast Batch</dt>
              <dd className="text-[#F5F0EB]">{confirmedOrder.roastBatch}</dd>
            </div>
            <div>
              <dt className="text-xs text-[#8E8278] mb-1">Destination</dt>
              <dd className="text-[#F5F0EB]">{confirmedOrder.destination}</dd>
            </div>
            <div className="sm:col-span-2 pt-3 border-t border-[#F5F0EB]/[0.07]">
              <dt className="text-xs text-[#8E8278] mb-1">Items Reserved</dt>
              <dd className="text-[#F5F0EB]">{confirmedOrder.itemsSummary}</dd>
            </div>
          </dl>

          <div className="flex flex-wrap gap-3 pt-2">
            <button
              type="button"
              onClick={() => onTrackOrder(confirmedOrder.id)}
              className="px-6 py-3 bg-[#D97706] hover:bg-[#B45309] text-[#0F0C0A] text-sm font-semibold rounded-md transition-colors inline-flex items-center gap-2 cursor-pointer"
            >
              Track {confirmedOrder.id} Live <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('shop')}
              className="px-6 py-3 border border-[#F5F0EB]/20 hover:border-[#F5F0EB]/40 text-[#F5F0EB] text-sm font-medium rounded-md transition-colors cursor-pointer"
            >
              Continue Shopping
            </button>
          </div>
        </div>
      </section>
    );
  }

  if (items.length === 0) {
    return (
      <section className="max-w-3xl mx-auto px-6 lg:px-10 py-20 text-center">
        <h1 className="font-serif text-3xl text-[#F5F0EB] mb-3">Your checkout bag is empty</h1>
        <p className="text-sm text-[#B8ADA3] mb-7">
          Add freshly roasted beans or brewing gear to begin checkout.
        </p>
        <button
          type="button"
          onClick={() => onNavigate('shop')}
          className="px-6 py-3 bg-[#D97706] hover:bg-[#B45309] text-[#0F0C0A] text-sm font-semibold rounded-md transition-colors cursor-pointer"
        >
          Return to Shop
        </button>
      </section>
    );
  }

  return (
    <section className="max-w-7xl mx-auto px-6 lg:px-10 py-14 lg:py-20">
      <div className="mb-10">
        <p className="text-xs text-[#D97706] mb-2">Secure Checkout</p>
        <h1 className="font-serif text-4xl sm:text-5xl text-[#F5F0EB]">Complete Your Order</h1>
      </div>

      <form onSubmit={handleCheckoutSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Left Column: Shipping & Payment */}
        <div className="lg:col-span-7 space-y-8">
          {/* Shipping Details */}
          <div className="bg-[#181310] border border-[#F5F0EB]/[0.08] rounded-lg p-6 sm:p-8 space-y-5">
            <h2 className="font-serif text-xl text-[#F5F0EB]">1. Shipping Destination</h2>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="chk-name" className="block text-xs text-[#B8ADA3] mb-1.5">
                  Full Name *
                </label>
                <input
                  id="chk-name"
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Julian Mercer"
                  className="w-full px-3.5 py-2.5 text-sm bg-[#0F0C0A] border border-[#F5F0EB]/15 rounded-md text-[#F5F0EB] placeholder:text-[#8E8278]"
                />
              </div>
              <div>
                <label htmlFor="chk-email" className="block text-xs text-[#B8ADA3] mb-1.5">
                  Email Address *
                </label>
                <input
                  id="chk-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="julian@domain.com"
                  className="w-full px-3.5 py-2.5 text-sm bg-[#0F0C0A] border border-[#F5F0EB]/15 rounded-md text-[#F5F0EB] placeholder:text-[#8E8278]"
                />
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="chk-phone" className="block text-xs text-[#B8ADA3] mb-1.5">
                  Phone Number
                </label>
                <input
                  id="chk-phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+1 (503) 555-0194"
                  className="w-full px-3.5 py-2.5 text-sm bg-[#0F0C0A] border border-[#F5F0EB]/15 rounded-md text-[#F5F0EB] placeholder:text-[#8E8278]"
                />
              </div>
              <div>
                <label htmlFor="chk-country" className="block text-xs text-[#B8ADA3] mb-1.5">
                  Country
                </label>
                <select
                  id="chk-country"
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm bg-[#0F0C0A] border border-[#F5F0EB]/15 rounded-md text-[#F5F0EB]"
                >
                  <option value="United States">United States</option>
                  <option value="Canada">Canada</option>
                  <option value="United Kingdom">United Kingdom</option>
                  <option value="India">India</option>
                  <option value="Singapore">Singapore</option>
                  <option value="Australia">Australia</option>
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="chk-street" className="block text-xs text-[#B8ADA3] mb-1.5">
                Street Address *
              </label>
              <input
                id="chk-street"
                type="text"
                required
                value={street}
                onChange={(e) => setStreet(e.target.value)}
                placeholder="418 Alder Row, Apt 4B"
                className="w-full px-3.5 py-2.5 text-sm bg-[#0F0C0A] border border-[#F5F0EB]/15 rounded-md text-[#F5F0EB] placeholder:text-[#8E8278]"
              />
            </div>

            <div className="grid sm:grid-cols-3 gap-4">
              <div>
                <label htmlFor="chk-city" className="block text-xs text-[#B8ADA3] mb-1.5">
                  City *
                </label>
                <input
                  id="chk-city"
                  type="text"
                  required
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="Portland"
                  className="w-full px-3.5 py-2.5 text-sm bg-[#0F0C0A] border border-[#F5F0EB]/15 rounded-md text-[#F5F0EB] placeholder:text-[#8E8278]"
                />
              </div>
              <div>
                <label htmlFor="chk-region" className="block text-xs text-[#B8ADA3] mb-1.5">
                  State / Region
                </label>
                <input
                  id="chk-region"
                  type="text"
                  value={region}
                  onChange={(e) => setRegion(e.target.value)}
                  placeholder="OR"
                  className="w-full px-3.5 py-2.5 text-sm bg-[#0F0C0A] border border-[#F5F0EB]/15 rounded-md text-[#F5F0EB] placeholder:text-[#8E8278]"
                />
              </div>
              <div>
                <label htmlFor="chk-zip" className="block text-xs text-[#B8ADA3] mb-1.5">
                  Postal Code *
                </label>
                <input
                  id="chk-zip"
                  type="text"
                  required
                  value={postalCode}
                  onChange={(e) => setPostalCode(e.target.value)}
                  placeholder="97209"
                  className="w-full px-3.5 py-2.5 text-sm bg-[#0F0C0A] border border-[#F5F0EB]/15 rounded-md text-[#F5F0EB] placeholder:text-[#8E8278]"
                />
              </div>
            </div>
          </div>

          {/* Payment Method */}
          <div className="bg-[#181310] border border-[#F5F0EB]/[0.08] rounded-lg p-6 sm:p-8 space-y-5">
            <div className="flex items-center justify-between">
              <h2 className="font-serif text-xl text-[#F5F0EB]">2. Payment Method</h2>
              <span className="inline-flex items-center gap-1.5 text-xs text-[#8E8278]">
                <ShieldCheck className="w-3.5 h-3.5 text-[#D97706]" /> Test Sandbox UI
              </span>
            </div>

            <div className="grid sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setPaymentMethod('stripe')}
                className={`p-4 rounded-md border text-left transition-colors cursor-pointer flex items-center gap-3 ${
                  paymentMethod === 'stripe'
                    ? 'bg-[#0F0C0A] border-[#D97706] text-[#F5F0EB]'
                    : 'bg-[#0F0C0A]/60 border-[#F5F0EB]/12 text-[#B8ADA3] hover:border-[#F5F0EB]/30'
                }`}
              >
                <CreditCard className="w-5 h-5 text-[#D97706] shrink-0" />
                <div>
                  <p className="text-sm font-medium text-[#F5F0EB]">Stripe Card</p>
                  <p className="text-xs text-[#8E8278]">Visa, Mastercard, Amex</p>
                </div>
              </button>

              <button
                type="button"
                onClick={() => setPaymentMethod('upi')}
                className={`p-4 rounded-md border text-left transition-colors cursor-pointer flex items-center gap-3 ${
                  paymentMethod === 'upi'
                    ? 'bg-[#0F0C0A] border-[#D97706] text-[#F5F0EB]'
                    : 'bg-[#0F0C0A]/60 border-[#F5F0EB]/12 text-[#B8ADA3] hover:border-[#F5F0EB]/30'
                }`}
              >
                <Smartphone className="w-5 h-5 text-[#D97706] shrink-0" />
                <div>
                  <p className="text-sm font-medium text-[#F5F0EB]">Razorpay UPI</p>
                  <p className="text-xs text-[#8E8278]">Instant VPA / UPI handle</p>
                </div>
              </button>
            </div>

            {paymentMethod === 'stripe' ? (
              <div className="space-y-4 pt-2">
                <div>
                  <label htmlFor="chk-card" className="block text-xs text-[#B8ADA3] mb-1.5">
                    Card Number (Test Mode)
                  </label>
                  <input
                    id="chk-card"
                    type="text"
                    value={cardNumber}
                    onChange={(e) => setCardNumber(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#0F0C0A] border border-[#F5F0EB]/15 rounded-md text-[#F5F0EB] tabular-nums"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="chk-exp" className="block text-xs text-[#B8ADA3] mb-1.5">
                      Expiry (MM/YY)
                    </label>
                    <input
                      id="chk-exp"
                      type="text"
                      value={cardExpiry}
                      onChange={(e) => setCardExpiry(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm bg-[#0F0C0A] border border-[#F5F0EB]/15 rounded-md text-[#F5F0EB] tabular-nums"
                    />
                  </div>
                  <div>
                    <label htmlFor="chk-cvc" className="block text-xs text-[#B8ADA3] mb-1.5">
                      CVC
                    </label>
                    <input
                      id="chk-cvc"
                      type="text"
                      value={cardCvc}
                      onChange={(e) => setCardCvc(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm bg-[#0F0C0A] border border-[#F5F0EB]/15 rounded-md text-[#F5F0EB] tabular-nums"
                    />
                  </div>
                </div>
              </div>
            ) : (
              <div className="space-y-3 pt-2">
                <div>
                  <label htmlFor="chk-upi" className="block text-xs text-[#B8ADA3] mb-1.5">
                    UPI ID / VPA (Test Handle)
                  </label>
                  <input
                    id="chk-upi"
                    type="text"
                    value={upiId}
                    onChange={(e) => setUpiId(e.target.value)}
                    placeholder="name@okaxis"
                    className="w-full px-3.5 py-2.5 text-sm bg-[#0F0C0A] border border-[#F5F0EB]/15 rounded-md text-[#F5F0EB]"
                  />
                </div>
                <p className="text-xs text-[#8E8278]">
                  Razorpay test simulation approves immediately upon clicking Place Order.
                </p>
              </div>
            )}

            {formError && <p className="text-xs text-amber-400 pt-1">{formError}</p>}
          </div>
        </div>

        {/* Right Column: Live Order Summary */}
        <aside className="lg:col-span-5 bg-[#181310] border border-[#F5F0EB]/[0.08] rounded-lg p-6 sm:p-8 space-y-6 lg:sticky lg:top-24">
          <h2 className="font-serif text-xl text-[#F5F0EB]">Order Summary</h2>

          <div className="space-y-4 max-h-72 overflow-y-auto pr-1">
            {items.map((item) => (
              <div key={item.key} className="flex items-center gap-3.5">
                <div className="w-14 h-14 rounded-md overflow-hidden border border-[#F5F0EB]/10 shrink-0">
                  <ProductVisual product={item.product} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-[#F5F0EB] truncate">{item.product.name}</p>
                  <p className="text-xs text-[#8E8278]">
                    Qty {item.quantity}
                    {item.product.isCoffee ? ` · ${item.roast} · ${item.weight}` : ''}
                  </p>
                </div>
                <span className="text-sm font-medium text-[#F5F0EB] tabular-nums">
                  ${(item.unitPrice * item.quantity).toFixed(2)}
                </span>
              </div>
            ))}
          </div>

          {!promoApplied && (
            <div className="pt-4 border-t border-[#F5F0EB]/[0.08]">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={promoInput}
                  onChange={(e) => setPromoInput(e.target.value)}
                  placeholder="Promo code (BREW15)"
                  aria-label="Checkout promo code"
                  className="flex-1 px-3 py-2 text-xs bg-[#0F0C0A] border border-[#F5F0EB]/15 rounded-md text-[#F5F0EB] placeholder:text-[#8E8278]"
                />
                <button
                  type="button"
                  onClick={() => {
                    const res = onApplyPromo(promoInput);
                    setPromoError(res.ok ? '' : res.message);
                  }}
                  className="px-4 py-2 text-xs font-medium bg-[#221B17] hover:bg-[#2E251F] border border-[#F5F0EB]/15 text-[#F5F0EB] rounded-md cursor-pointer"
                >
                  Apply
                </button>
              </div>
              {promoError && <p className="text-xs text-amber-400 mt-1.5">{promoError}</p>}
            </div>
          )}

          <div className="space-y-2 text-sm pt-4 border-t border-[#F5F0EB]/[0.08]">
            <div className="flex justify-between text-[#B8ADA3]">
              <span>Subtotal</span>
              <span className="tabular-nums">${subtotal.toFixed(2)}</span>
            </div>
            {discount > 0 && (
              <div className="flex justify-between text-[#D97706]">
                <span>Promo Code (BREW15)</span>
                <span className="tabular-nums">−${discount.toFixed(2)}</span>
              </div>
            )}
            <div className="flex justify-between text-[#B8ADA3]">
              <span>Climate-Neutral Shipping</span>
              <span className="tabular-nums">
                {shipping === 0 ? 'Complimentary' : `$${shipping.toFixed(2)}`}
              </span>
            </div>
            <div className="flex justify-between text-lg font-semibold text-[#F5F0EB] pt-3 border-t border-[#F5F0EB]/10">
              <span>Total</span>
              <span className="tabular-nums">${total.toFixed(2)}</span>
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3.5 px-6 bg-[#D97706] hover:bg-[#B45309] text-[#0F0C0A] text-sm font-semibold rounded-md transition-colors cursor-pointer tabular-nums"
          >
            Place Order · ${total.toFixed(2)}
          </button>
        </aside>
      </form>
    </section>
  );
};

interface OrderTrackingViewProps {
  orders: Record<string, TrackedOrder>;
  initialOrderId: string;
  onAdvanceStep: (orderId: string) => void;
}

const TIMELINE_STEPS = [
  {
    title: 'Order Confirmed',
    desc: 'Green beans allocated and roast slot locked into our Probat schedule.',
    icon: Check,
  },
  {
    title: 'Freshly Roasted',
    desc: 'Small-batch cast-iron drum roast completed, rested, and valve-sealed.',
    icon: Flame,
  },
  {
    title: 'Shipped',
    desc: 'Dispatched via climate-neutral express carrier from Portland, OR.',
    icon: PackageCheck,
  },
  {
    title: 'Out for Delivery',
    desc: 'Courier is en route to your destination address today.',
    icon: Truck,
  },
];

export const OrderTrackingView: React.FC<OrderTrackingViewProps> = ({
  orders,
  initialOrderId,
  onAdvanceStep,
}) => {
  const [queryId, setQueryId] = useState(initialOrderId || '#AURA-8492');
  const [activeId, setActiveId] = useState(initialOrderId || '#AURA-8492');

  const normalizedKey = activeId.trim().toUpperCase().startsWith('#')
    ? activeId.trim().toUpperCase()
    : `#${activeId.trim().toUpperCase()}`;

  const matchedOrder = orders[normalizedKey];

  const handleLookup = (e: React.FormEvent) => {
    e.preventDefault();
    if (!queryId.trim()) return;
    setActiveId(queryId.trim());
  };

  const availableIds = Object.keys(orders);

  return (
    <section className="max-w-5xl mx-auto px-6 lg:px-10 py-14 lg:py-20">
      <div className="max-w-2xl mb-10">
        <p className="text-xs text-[#D97706] mb-2">Roast-to-Door Transparency</p>
        <h1 className="font-serif text-4xl sm:text-5xl text-[#F5F0EB] mb-3">
          Track Your Order
        </h1>
        <p className="text-sm sm:text-base text-[#B8ADA3] leading-relaxed">
          Enter your Aura Order ID to inspect your cast-iron roast batch and live courier milestones.
        </p>
      </div>

      {/* Lookup Form */}
      <form
        onSubmit={handleLookup}
        className="bg-[#181310] border border-[#F5F0EB]/[0.08] rounded-lg p-5 sm:p-6 mb-8 space-y-3"
      >
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-[#8E8278] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={queryId}
              onChange={(e) => setQueryId(e.target.value)}
              placeholder="#AURA-8492"
              aria-label="Order ID"
              className="w-full pl-10 pr-4 py-3 text-sm bg-[#0F0C0A] border border-[#F5F0EB]/15 rounded-md text-[#F5F0EB] placeholder:text-[#8E8278] tabular-nums"
            />
          </div>
          <button
            type="submit"
            className="px-7 py-3 bg-[#D97706] hover:bg-[#B45309] text-[#0F0C0A] text-sm font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap"
          >
            Track Order
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-3 text-xs text-[#8E8278]">
          <span>Available orders:</span>
          {availableIds.map((id) => (
            <button
              key={id}
              type="button"
              onClick={() => {
                setQueryId(id);
                setActiveId(id);
              }}
              className={`tabular-nums underline-offset-4 hover:underline cursor-pointer ${
                normalizedKey === id ? 'text-[#D97706] font-medium' : 'text-[#B8ADA3]'
              }`}
            >
              {id}
            </button>
          ))}
        </div>
      </form>

      {/* Matched Order Result */}
      {matchedOrder ? (
        <div className="bg-[#181310] border border-[#F5F0EB]/[0.08] rounded-lg p-6 sm:p-10 space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#F5F0EB]/[0.08]">
            <div>
              <p className="text-xs text-[#D97706] tabular-nums mb-1">
                Order {matchedOrder.id} · {matchedOrder.roastBatch}
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl text-[#F5F0EB]">
                {TIMELINE_STEPS[matchedOrder.currentStepIndex].title}
              </h2>
              <p className="text-xs text-[#B8ADA3] mt-1">
                Estimated Delivery: {matchedOrder.estimatedDelivery}
              </p>
            </div>

            {matchedOrder.currentStepIndex < 3 && (
              <button
                type="button"
                onClick={() => onAdvanceStep(matchedOrder.id)}
                className="self-start sm:self-auto px-4 py-2 text-xs font-medium text-[#F5F0EB] bg-[#221B17] hover:bg-[#2E251F] border border-[#F5F0EB]/15 rounded-md transition-colors cursor-pointer whitespace-nowrap"
              >
                Simulate Next Milestone
              </button>
            )}
          </div>

          {/* Animated 4-Step Delivery Timeline */}
          <div className="relative">
            {/* Progress Track Line (Desktop) */}
            <div className="hidden md:block absolute top-5 left-6 right-6 h-0.5 bg-[#F5F0EB]/10">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: matchedOrder.currentStepIndex / 3 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                style={{ transformOrigin: 'left center' }}
                className="h-full bg-[#D97706]"
              />
            </div>

            <ol className="grid grid-cols-1 md:grid-cols-4 gap-6 relative z-10">
              {TIMELINE_STEPS.map((step, index) => {
                const Icon = step.icon;
                const completed = index <= matchedOrder.currentStepIndex;
                const isCurrent = index === matchedOrder.currentStepIndex;
                return (
                  <motion.li
                    key={step.title}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.28, delay: index * 0.06 }}
                    className="flex md:flex-col items-start gap-4 md:gap-3"
                  >
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 border transition-colors ${
                        completed
                          ? 'bg-[#D97706] border-[#D97706] text-[#0F0C0A]'
                          : 'bg-[#0F0C0A] border-[#F5F0EB]/20 text-[#8E8278]'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-xs text-[#8E8278] mb-0.5 tabular-nums">
                        Step 0{index + 1} {isCurrent ? '· Current' : completed ? '· Completed' : ''}
                      </p>
                      <h3
                        className={`font-serif text-base ${
                          completed ? 'text-[#F5F0EB]' : 'text-[#8E8278]'
                        }`}
                      >
                        {step.title}
                      </h3>
                      <p className="text-xs text-[#B8ADA3] leading-relaxed mt-1">
                        {step.desc}
                      </p>
                    </div>
                  </motion.li>
                );
              })}
            </ol>
          </div>

          {/* Shipment Dossier */}
          <dl className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 pt-6 border-t border-[#F5F0EB]/[0.08] text-sm">
            <div>
              <dt className="text-xs text-[#8E8278] mb-1">Recipient</dt>
              <dd className="text-[#F5F0EB]">{matchedOrder.customerName}</dd>
            </div>
            <div>
              <dt className="text-xs text-[#8E8278] mb-1">Destination</dt>
              <dd className="text-[#F5F0EB]">{matchedOrder.destination}</dd>
            </div>
            <div>
              <dt className="text-xs text-[#8E8278] mb-1">Placed On</dt>
              <dd className="text-[#F5F0EB] tabular-nums">{matchedOrder.placedAt}</dd>
            </div>
            <div>
              <dt className="text-xs text-[#8E8278] mb-1">Order Total</dt>
              <dd className="text-[#F5F0EB] tabular-nums font-medium">
                ${matchedOrder.total.toFixed(2)}
              </dd>
            </div>
            <div className="sm:col-span-2 lg:col-span-4 pt-3 border-t border-[#F5F0EB]/[0.06]">
              <dt className="text-xs text-[#8E8278] mb-1">Contents</dt>
              <dd className="text-[#F5F0EB]">{matchedOrder.itemsSummary}</dd>
            </div>
          </dl>
        </div>
      ) : (
        <div className="bg-[#181310] border border-[#F5F0EB]/[0.08] rounded-lg p-10 text-center">
          <p className="font-serif text-xl text-[#F5F0EB] mb-2">
            Order “{activeId}” was not found
          </p>
          <p className="text-sm text-[#B8ADA3] mb-6">
            Check the order ID from your confirmation email, or inspect demo order #AURA-8492.
          </p>
          <button
            type="button"
            onClick={() => {
              setQueryId('#AURA-8492');
              setActiveId('#AURA-8492');
            }}
            className="px-5 py-2.5 bg-[#D97706] hover:bg-[#B45309] text-[#0F0C0A] text-xs font-semibold rounded-md cursor-pointer"
          >
            Load #AURA-8492
          </button>
        </div>
      )}
    </section>
  );
};

interface SubscriptionViewProps {
  onSelectTier: (tier: SubscriptionTier, frequency: 'monthly' | 'biweekly') => void;
}

export const SubscriptionView: React.FC<SubscriptionViewProps> = ({ onSelectTier }) => {
  const [frequency, setFrequency] = useState<'monthly' | 'biweekly'>('monthly');

  return (
    <section className="max-w-7xl mx-auto px-6 lg:px-10 py-14 lg:py-20">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
        <div className="max-w-2xl">
          <p className="text-xs text-[#D97706] mb-2">Aura Subscription Club</p>
          <h1 className="font-serif text-4xl sm:text-5xl text-[#F5F0EB] mb-3">
            Freshly Roasted, On Your Cadence
          </h1>
          <p className="text-sm sm:text-base text-[#B8ADA3] leading-relaxed">
            Reserve priority access to small-batch harvests before public release. Pause, skip, or switch grind preparation anytime with zero commitments.
          </p>
        </div>

        {/* Cadence Toggle inside page toolbar */}
        <div
          role="group"
          aria-label="Delivery cadence"
          className="inline-flex p-1 bg-[#181310] border border-[#F5F0EB]/10 rounded-md self-start"
        >
          <button
            type="button"
            onClick={() => setFrequency('monthly')}
            className={`px-4 py-2 text-xs font-medium rounded-sm transition-colors cursor-pointer whitespace-nowrap ${
              frequency === 'monthly'
                ? 'bg-[#D97706] text-[#0F0C0A] font-semibold'
                : 'text-[#B8ADA3] hover:text-[#F5F0EB]'
            }`}
          >
            Monthly
          </button>
          <button
            type="button"
            onClick={() => setFrequency('biweekly')}
            className={`px-4 py-2 text-xs font-medium rounded-sm transition-colors cursor-pointer whitespace-nowrap ${
              frequency === 'biweekly'
                ? 'bg-[#D97706] text-[#0F0C0A] font-semibold'
                : 'text-[#B8ADA3] hover:text-[#F5F0EB]'
            }`}
          >
            Every 2 Weeks · Save 10%
          </button>
        </div>
      </div>

      {/* 3 Tiered Coffee Box Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-7 mb-20">
        {SUBSCRIPTION_TIERS.map((tier) => {
          const price = frequency === 'monthly' ? tier.monthlyPrice : tier.biweeklyPrice;
          return (
            <div
              key={tier.id}
              className={`rounded-lg p-7 sm:p-8 flex flex-col justify-between border transition-colors ${
                tier.popular
                  ? 'bg-[#181310] border-[#D97706]/70'
                  : 'bg-[#181310] border-[#F5F0EB]/[0.08] hover:border-[#F5F0EB]/20'
              }`}
            >
              <div>
                <div className="flex items-center justify-between text-xs mb-3">
                  <span className="text-[#B8ADA3]">{tier.bagsLabel}</span>
                  {tier.popular && <span className="text-[#D97706] font-semibold">Most Popular</span>}
                </div>

                <h2 className="font-serif text-3xl text-[#F5F0EB] mb-2">{tier.name}</h2>
                <p className="text-sm text-[#B8ADA3] mb-6 leading-relaxed">{tier.tagline}</p>

                <div className="pb-6 mb-6 border-b border-[#F5F0EB]/[0.08] flex items-baseline gap-1.5">
                  <span className="font-serif text-4xl text-[#F5F0EB] tabular-nums">
                    ${price}
                  </span>
                  <span className="text-xs text-[#8E8278]">
                    /{frequency === 'monthly' ? 'month' : 'delivery'}
                  </span>
                </div>

                <ul className="space-y-3 mb-8">
                  {tier.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5 text-sm text-[#D5CBC1]">
                      <Check className="w-4 h-4 text-[#D97706] shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => onSelectTier(tier, frequency)}
                className={`w-full py-3.5 px-5 text-sm font-semibold rounded-md transition-colors cursor-pointer ${
                  tier.popular
                    ? 'bg-[#D97706] hover:bg-[#B45309] text-[#0F0C0A]'
                    : 'bg-[#221B17] hover:bg-[#D97706] text-[#F5F0EB] hover:text-[#0F0C0A] border border-[#F5F0EB]/12 hover:border-[#D97706]'
                }`}
              >
                Subscribe Now
              </button>
            </div>
          );
        })}
      </div>

      {/* How It Works Editorial Strip */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-12 border-t border-[#F5F0EB]/[0.08]">
        <div>
          <p className="text-xs text-[#D97706] mb-2">01. Tailor Your Profile</p>
          <h3 className="font-serif text-xl text-[#F5F0EB] mb-2">Roast &amp; Grind Precision</h3>
          <p className="text-sm text-[#B8ADA3] leading-relaxed">
            Pick Light, Medium, or Dark development and whether you brew espresso, pour-over, or French press.
          </p>
        </div>
        <div>
          <p className="text-xs text-[#D97706] mb-2">02. Cast-Iron Small Batches</p>
          <h3 className="font-serif text-xl text-[#F5F0EB] mb-2">Roasted Within 24 Hours</h3>
          <p className="text-sm text-[#B8ADA3] leading-relaxed">
            Every subscription bag is roasted on Mondays and Wednesdays—never pulled from warehouse shelves.
          </p>
        </div>
        <div>
          <p className="text-xs text-[#D97706] mb-2">03. Effortless Control</p>
          <h3 className="font-serif text-xl text-[#F5F0EB] mb-2">Pause or Skip Anytime</h3>
          <p className="text-sm text-[#B8ADA3] leading-relaxed">
            Traveling next month? Skip a delivery or gift your box to a friend with zero cancellation fees.
          </p>
        </div>
      </div>
    </section>
  );
};
