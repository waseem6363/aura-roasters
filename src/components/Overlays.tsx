import React, { useState } from 'react';
import {
  X,
  Plus,
  Minus,
  Trash2,
  ArrowRight,
  Check,
  Tag,
  MessageCircle,
  Send,
  ShoppingBag,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { CartItem, PageRoute, ToastMessage } from '../types';
import {
  GrindSize,
  RoastLevel,
  SubscriptionTier,
} from '../data/catalog';
import { ProductVisual } from './ProductArtwork';

interface CartDrawerProps {
  open: boolean;
  onClose: () => void;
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

export const CartDrawer: React.FC<CartDrawerProps> = ({
  open,
  onClose,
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
  const [promoFeedback, setPromoFeedback] = useState<{ ok: boolean; message: string } | null>(null);

  const handlePromoSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const res = onApplyPromo(codeInput);
    setPromoFeedback(res);
  };

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Shopping Bag"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#0F0C0A]/75 backdrop-blur-xs"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-md bg-[#14100D] border-l border-[#F5F0EB]/10 flex flex-col h-full shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-[#F5F0EB]/10">
              <div className="flex items-baseline gap-2.5">
                <h2 className="font-serif text-xl text-[#F5F0EB]">Your Bag</h2>
                <span className="text-xs text-[#B8ADA3] tabular-nums">
                  {items.reduce((sum, item) => sum + item.quantity, 0)} items
                </span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close shopping bag"
                className="p-2 text-[#B8ADA3] hover:text-[#F5F0EB] rounded-md transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Free shipping progress bar */}
            {items.length > 0 && (
              <div className="px-6 py-3 bg-[#181310] border-b border-[#F5F0EB]/[0.06] text-xs text-[#B8ADA3]">
                {subtotal >= 50 ? (
                  <p className="text-[#F5F0EB]">
                    Complimentary climate-neutral shipping unlocked.
                  </p>
                ) : (
                  <p>
                    Add{' '}
                    <span className="text-[#F5F0EB] font-medium tabular-nums">
                      ${(50 - subtotal).toFixed(2)}
                    </span>{' '}
                    more for complimentary US shipping.
                  </p>
                )}
              </div>
            )}

            {/* Items List */}
            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <ShoppingBag className="w-9 h-9 text-[#8E8278] mb-4" strokeWidth={1.3} />
                  <p className="font-serif text-lg text-[#F5F0EB] mb-2">Your bag is empty</p>
                  <p className="text-sm text-[#B8ADA3] max-w-xs mb-6 leading-relaxed">
                    Explore single-origin microlots roasted daily or architectural brewing gear.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onNavigate('shop');
                    }}
                    className="px-6 py-2.5 bg-[#D97706] hover:bg-[#B45309] text-[#0F0C0A] text-sm font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap"
                  >
                    Browse Collection
                  </button>
                </div>
              ) : (
                items.map((item) => (
                  <div
                    key={item.key}
                    className="flex gap-4 pb-5 border-b border-[#F5F0EB]/[0.07] last:border-b-0"
                  >
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onNavigate('product', item.product.id);
                      }}
                      className="w-20 h-20 rounded-md overflow-hidden shrink-0 border border-[#F5F0EB]/10 cursor-pointer group"
                    >
                      <ProductVisual product={item.product} />
                    </button>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            onClose();
                            onNavigate('product', item.product.id);
                          }}
                          className="text-left text-sm font-medium text-[#F5F0EB] hover:text-[#D97706] transition-colors leading-snug cursor-pointer"
                        >
                          {item.product.name}
                        </button>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.key)}
                          aria-label={`Remove ${item.product.name}`}
                          className="p-1 text-[#8E8278] hover:text-[#F5F0EB] transition-colors cursor-pointer shrink-0"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      {item.product.isCoffee ? (
                        <p className="text-xs text-[#B8ADA3] mt-1">
                          {item.roast} Roast · {item.grind} · {item.weight}
                        </p>
                      ) : (
                        <p className="text-xs text-[#B8ADA3] mt-1">{item.product.category}</p>
                      )}

                      <div className="flex items-center justify-between mt-3">
                        <div className="inline-flex items-center border border-[#F5F0EB]/15 rounded-md bg-[#181310]">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.key, -1)}
                            aria-label="Decrease quantity"
                            className="w-8 h-8 flex items-center justify-center text-[#B8ADA3] hover:text-[#F5F0EB] cursor-pointer"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="w-8 text-center text-xs font-medium text-[#F5F0EB] tabular-nums">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.key, 1)}
                            aria-label="Increase quantity"
                            className="w-8 h-8 flex items-center justify-center text-[#B8ADA3] hover:text-[#F5F0EB] cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <span className="text-sm font-medium text-[#F5F0EB] tabular-nums">
                          ${(item.unitPrice * item.quantity).toFixed(2)}
                        </span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer totals & promo */}
            {items.length > 0 && (
              <div className="px-6 py-5 border-t border-[#F5F0EB]/10 bg-[#181310] space-y-4">
                <form onSubmit={handlePromoSubmit} className="space-y-2">
                  <div className="flex gap-2">
                    <div className="relative flex-1">
                      <Tag className="w-3.5 h-3.5 text-[#8E8278] absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        value={codeInput}
                        onChange={(e) => setCodeInput(e.target.value)}
                        placeholder="Promo code (try BREW15)"
                        aria-label="Promo code"
                        className="w-full pl-9 pr-3 py-2 text-xs bg-[#0F0C0A] border border-[#F5F0EB]/15 rounded-md text-[#F5F0EB] placeholder:text-[#8E8278]"
                      />
                    </div>
                    <button
                      type="submit"
                      className="px-4 py-2 text-xs font-medium bg-[#221B17] hover:bg-[#2E251F] border border-[#F5F0EB]/15 text-[#F5F0EB] rounded-md transition-colors cursor-pointer whitespace-nowrap"
                    >
                      Apply
                    </button>
                  </div>
                  {promoApplied && (
                    <div className="flex items-center justify-between text-xs text-[#D97706]">
                      <span>Code BREW15 applied — 15% savings active</span>
                      <button
                        type="button"
                        onClick={() => {
                          onRemovePromo();
                          setCodeInput('');
                          setPromoFeedback(null);
                        }}
                        className="underline hover:text-[#F5F0EB] cursor-pointer"
                      >
                        Remove
                      </button>
                    </div>
                  )}
                  {promoFeedback && !promoFeedback.ok && (
                    <p className="text-xs text-amber-400">{promoFeedback.message}</p>
                  )}
                </form>

                <div className="space-y-1.5 text-sm">
                  <div className="flex justify-between text-[#B8ADA3]">
                    <span>Subtotal</span>
                    <span className="tabular-nums">${subtotal.toFixed(2)}</span>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between text-[#D97706]">
                      <span>Discount (BREW15)</span>
                      <span className="tabular-nums">−${discount.toFixed(2)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-[#B8ADA3]">
                    <span>Shipping</span>
                    <span className="tabular-nums">
                      {shipping === 0 ? 'Complimentary' : `$${shipping.toFixed(2)}`}
                    </span>
                  </div>
                  <div className="flex justify-between text-base font-semibold text-[#F5F0EB] pt-2 border-t border-[#F5F0EB]/10">
                    <span>Total</span>
                    <span className="tabular-nums">${total.toFixed(2)}</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onNavigate('cart');
                    }}
                    className="py-2.5 px-4 text-xs font-medium text-[#F5F0EB] border border-[#F5F0EB]/20 hover:border-[#F5F0EB]/40 rounded-md transition-colors cursor-pointer whitespace-nowrap"
                  >
                    Full Cart View
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onNavigate('checkout');
                    }}
                    className="py-2.5 px-4 text-xs font-semibold text-[#0F0C0A] bg-[#D97706] hover:bg-[#B45309] rounded-md transition-colors inline-flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap"
                  >
                    Checkout <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
};

interface WelcomeModalProps {
  open: boolean;
  onClose: () => void;
  onClaimCode: (email: string) => void;
}

export const WelcomeModal: React.FC<WelcomeModalProps> = ({ open, onClose, onClaimCode }) => {
  const [email, setEmail] = useState('');
  const [claimed, setClaimed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) return;
    setClaimed(true);
    onClaimCode(email.trim());
  };

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="welcome-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#0F0C0A]/80 backdrop-blur-xs"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-md bg-[#181310] border border-[#F5F0EB]/15 rounded-lg p-8 shadow-2xl"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Dismiss offer modal"
              className="absolute top-4 right-4 p-2 text-[#8E8278] hover:text-[#F5F0EB] rounded-md cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <p className="text-xs text-[#D97706] tracking-wide mb-2">First Roast Privilege</p>
            <h2 id="welcome-modal-title" className="font-serif text-2xl sm:text-3xl text-[#F5F0EB] mb-3">
              Get 15% Off Your First Roast
            </h2>
            <p className="text-sm text-[#B8ADA3] leading-relaxed mb-6">
              Join the Aura Dispatch for early micro-lot harvest alerts, brew guides, and an instant 15% courtesy code applied straight to your bag.
            </p>

            {claimed ? (
              <div className="p-5 bg-[#0F0C0A] border border-[#D97706]/40 rounded-md space-y-3">
                <div className="flex items-center gap-2 text-sm font-medium text-[#F5F0EB]">
                  <Check className="w-4 h-4 text-[#D97706]" />
                  <span>Code BREW15 is active in your bag</span>
                </div>
                <p className="text-xs text-[#B8ADA3]">
                  Your 15% discount will automatically apply at checkout.
                </p>
                <button
                  type="button"
                  onClick={onClose}
                  className="w-full py-2.5 px-4 bg-[#D97706] hover:bg-[#B45309] text-[#0F0C0A] text-sm font-semibold rounded-md transition-colors cursor-pointer"
                >
                  Start Exploring
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-3">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@domain.com"
                  aria-label="Email address for 15% discount"
                  className="w-full px-4 py-3 text-sm bg-[#0F0C0A] border border-[#F5F0EB]/15 rounded-md text-[#F5F0EB] placeholder:text-[#8E8278]"
                />
                <button
                  type="submit"
                  className="w-full py-3 px-5 bg-[#D97706] hover:bg-[#B45309] text-[#0F0C0A] text-sm font-semibold rounded-md transition-colors cursor-pointer"
                >
                  Unlock 15% Off (BREW15)
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="w-full py-2 text-xs text-[#8E8278] hover:text-[#B8ADA3] transition-colors cursor-pointer"
                >
                  No thanks, I prefer full price
                </button>
              </form>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

interface SubscribeModalProps {
  tier: SubscriptionTier | null;
  frequency: 'monthly' | 'biweekly';
  onClose: () => void;
  onComplete: (summary: {
    tierName: string;
    frequency: 'monthly' | 'biweekly';
    roast: RoastLevel;
    grind: GrindSize;
    email: string;
    price: number;
  }) => void;
}

export const SubscribeModal: React.FC<SubscribeModalProps> = ({
  tier,
  frequency,
  onClose,
  onComplete,
}) => {
  const [roast, setRoast] = useState<RoastLevel>('Medium');
  const [grind, setGrind] = useState<GrindSize>('Whole Bean');
  const [email, setEmail] = useState('');
  const [fullName, setFullName] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!tier) return null;

  const activePrice = frequency === 'monthly' ? tier.monthlyPrice : tier.biweeklyPrice;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !fullName.trim()) return;
    setSubmitted(true);
    onComplete({
      tierName: tier.name,
      frequency,
      roast,
      grind,
      email: email.trim(),
      price: activePrice,
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="subscribe-modal-title"
    >
      <div
        onClick={onClose}
        className="fixed inset-0 bg-[#0F0C0A]/80 backdrop-blur-xs"
      />
      <div className="relative z-10 w-full max-w-lg bg-[#181310] border border-[#F5F0EB]/15 rounded-lg p-7 sm:p-8 shadow-2xl max-h-[90vh] overflow-y-auto">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close subscription setup"
          className="absolute top-4 right-4 p-2 text-[#8E8278] hover:text-[#F5F0EB] rounded-md cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <p className="text-xs text-[#D97706] mb-1">
          Aura Coffee Club · {frequency === 'monthly' ? 'Monthly Cadence' : 'Every 2 Weeks'}
        </p>
        <h2 id="subscribe-modal-title" className="font-serif text-2xl text-[#F5F0EB]">
          {tier.name} Membership —{' '}
          <span className="tabular-nums">${activePrice}</span>
          <span className="text-sm font-sans text-[#B8ADA3]">
            /{frequency === 'monthly' ? 'mo' : 'box'}
          </span>
        </h2>
        <p className="text-xs text-[#B8ADA3] mt-1 mb-6">{tier.bagsLabel} · Cancel or skip anytime</p>

        {submitted ? (
          <div className="p-5 bg-[#0F0C0A] border border-[#D97706]/40 rounded-md space-y-4">
            <div className="flex items-center gap-2.5 text-[#F5F0EB] font-medium">
              <Check className="w-5 h-5 text-[#D97706]" />
              <span>Welcome to the {tier.name} Club, {fullName}</span>
            </div>
            <p className="text-sm text-[#B8ADA3] leading-relaxed">
              Your first roast ({roast} profile · {grind}) enters our Monday Probat schedule. Confirmation dispatched to{' '}
              <span className="text-[#F5F0EB]">{email}</span>.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="w-full py-2.5 px-4 bg-[#D97706] hover:bg-[#B45309] text-[#0F0C0A] text-sm font-semibold rounded-md transition-colors cursor-pointer"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-xs text-[#B8ADA3] mb-2">Roast Profile</label>
              <div className="grid grid-cols-3 gap-2">
                {(['Light', 'Medium', 'Dark'] as RoastLevel[]).map((level) => (
                  <button
                    key={level}
                    type="button"
                    onClick={() => setRoast(level)}
                    className={`py-2 px-3 text-xs font-medium rounded-md border transition-colors cursor-pointer ${
                      roast === level
                        ? 'bg-[#D97706] text-[#0F0C0A] border-[#D97706]'
                        : 'bg-[#0F0C0A] text-[#F5F0EB] border-[#F5F0EB]/15 hover:border-[#F5F0EB]/35'
                    }`}
                  >
                    {level}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label htmlFor="sub-grind" className="block text-xs text-[#B8ADA3] mb-2">
                Grind Preparation
              </label>
              <select
                id="sub-grind"
                value={grind}
                onChange={(e) => setGrind(e.target.value as GrindSize)}
                className="w-full px-3.5 py-2.5 text-sm bg-[#0F0C0A] border border-[#F5F0EB]/15 rounded-md text-[#F5F0EB]"
              >
                <option value="Whole Bean">Whole Bean</option>
                <option value="Espresso">Espresso</option>
                <option value="Pour-Over">Pour-Over</option>
                <option value="French Press">French Press</option>
              </select>
            </div>

            <div className="grid sm:grid-cols-2 gap-3">
              <div>
                <label htmlFor="sub-name" className="block text-xs text-[#B8ADA3] mb-1.5">
                  Full Name
                </label>
                <input
                  id="sub-name"
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Elena Vance"
                  className="w-full px-3.5 py-2.5 text-sm bg-[#0F0C0A] border border-[#F5F0EB]/15 rounded-md text-[#F5F0EB] placeholder:text-[#8E8278]"
                />
              </div>
              <div>
                <label htmlFor="sub-email" className="block text-xs text-[#B8ADA3] mb-1.5">
                  Email Address
                </label>
                <input
                  id="sub-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="elena@studio.com"
                  className="w-full px-3.5 py-2.5 text-sm bg-[#0F0C0A] border border-[#F5F0EB]/15 rounded-md text-[#F5F0EB] placeholder:text-[#8E8278]"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3 px-5 bg-[#D97706] hover:bg-[#B45309] text-[#0F0C0A] text-sm font-semibold rounded-md transition-colors cursor-pointer"
            >
              Confirm {tier.name} Subscription · ${activePrice}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export const ToastStack: React.FC<{
  toasts: ToastMessage[];
  onDismiss: (id: string) => void;
}> = ({ toasts, onDismiss }) => {
  return (
    <div
      aria-live="polite"
      className="fixed bottom-20 right-4 sm:right-6 z-40 flex flex-col gap-2.5 max-w-sm w-[calc(100vw-2rem)] pointer-events-none"
    >
      <AnimatePresence>
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.18 }}
            className="pointer-events-auto bg-[#181310] border border-[#D97706]/40 rounded-md px-4 py-3 shadow-xl flex items-start justify-between gap-3"
          >
            <div>
              <p className="text-sm font-medium text-[#F5F0EB]">{toast.title}</p>
              {toast.detail && (
                <p className="text-xs text-[#B8ADA3] mt-0.5 leading-relaxed">{toast.detail}</p>
              )}
            </div>
            <button
              type="button"
              onClick={() => onDismiss(toast.id)}
              aria-label="Dismiss notification"
              className="text-[#8E8278] hover:text-[#F5F0EB] p-0.5 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};

export const WhatsAppWidget: React.FC<{ onMessageSent: (msg: string) => void }> = ({
  onMessageSent,
}) => {
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState('');

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draft.trim()) return;
    onMessageSent(draft.trim());
    setDraft('');
    setOpen(false);
  };

  return (
    <div className="fixed bottom-5 right-5 z-40">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.96 }}
            transition={{ duration: 0.18 }}
            className="mb-3 w-80 max-w-[calc(100vw-2.5rem)] bg-[#181310] border border-[#F5F0EB]/15 rounded-lg shadow-2xl overflow-hidden"
          >
            <div className="px-4 py-3.5 bg-[#221B17] border-b border-[#F5F0EB]/10 flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-[#F5F0EB]">Aura WhatsApp Concierge</p>
                <p className="text-xs text-[#B8ADA3]">Roastery desk · Replies in ~5 min</p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close WhatsApp concierge"
                className="p-1 text-[#8E8278] hover:text-[#F5F0EB] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-4 space-y-3">
              <p className="text-xs text-[#B8ADA3] leading-relaxed bg-[#0F0C0A] p-3 rounded-md border border-[#F5F0EB]/[0.06]">
                Need help matching a grind size to your brewer or tracking an international dispatch? Send us a direct note below.
              </p>
              <form onSubmit={handleSend} className="flex gap-2">
                <input
                  type="text"
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  placeholder="Ask our baristas..."
                  aria-label="WhatsApp message"
                  className="flex-1 px-3 py-2 text-xs bg-[#0F0C0A] border border-[#F5F0EB]/15 rounded-md text-[#F5F0EB] placeholder:text-[#8E8278]"
                />
                <button
                  type="submit"
                  aria-label="Send WhatsApp message"
                  className="px-3 py-2 bg-[#D97706] hover:bg-[#B45309] text-[#0F0C0A] rounded-md transition-colors cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label="Chat with Aura Roasters on WhatsApp"
        className="h-12 px-4 rounded-full bg-[#181310] hover:bg-[#221B17] border border-[#D97706]/50 text-[#F5F0EB] shadow-xl inline-flex items-center gap-2 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap"
      >
        <MessageCircle className="w-4 h-4 text-[#D97706]" />
        <span className="hidden sm:inline">WhatsApp Concierge</span>
      </button>
    </div>
  );
};
