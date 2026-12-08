import React, { useState } from 'react';
import {
  ArrowRight,
  Check,
  ChevronDown,
  Clock,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import {
  FAQ_ITEMS,
  FaqItem,
  ROASTERY_EDITORIAL_IMAGE,
} from '../data/catalog';
import { PageRoute } from '../types';

interface AboutViewProps {
  onNavigate: (route: PageRoute) => void;
}

export const AboutView: React.FC<AboutViewProps> = ({ onNavigate }) => {
  return (
    <div className="max-w-7xl mx-auto px-6 lg:px-10 py-14 lg:py-20 space-y-20">
      {/* Editorial Origin Split */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
        <div className="lg:col-span-6 flex flex-col justify-center">
          <p className="text-xs text-[#D97706] mb-3">Our Origin · Est. 2018 in Portland</p>
          <h1 className="font-serif text-4xl sm:text-5xl text-[#F5F0EB] leading-[1.1] mb-6">
            Small-Batch Discipline, From Highland Farm to Cup
          </h1>
          <p className="text-base text-[#D5CBC1] leading-relaxed mb-5">
            Aura Roasters began inside a brick carriage house in Portland’s Pearl District with a single restored 1962 cast-iron Probat drum roaster and a conviction that specialty coffee should honor both agricultural origin and architectural craft.
          </p>
          <p className="text-sm text-[#B8ADA3] leading-relaxed mb-8">
            We partner directly with family-owned washing stations in Gedeb, Huila, Antigua, and Tarrazú—paying an average of 2.8× the Fair Trade floor so growers can invest in shaded varietals, raised drying beds, and water stewardship.
          </p>
          <div>
            <button
              type="button"
              onClick={() => onNavigate('shop')}
              className="px-6 py-3 bg-[#D97706] hover:bg-[#B45309] text-[#0F0C0A] text-sm font-semibold rounded-md transition-colors inline-flex items-center gap-2 cursor-pointer"
            >
              Taste the Current Harvest <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="lg:col-span-6 rounded-lg overflow-hidden border border-[#F5F0EB]/10 bg-[#181310] min-h-[340px]">
          <img
            src={ROASTERY_EDITORIAL_IMAGE}
            alt="Aura Roasters cast-iron Probat small-batch drum roaster releasing freshly roasted coffee beans into a brass cooling tray"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
        </div>
      </section>

      {/* Farm-Direct Transparency Metrics */}
      <section className="bg-[#181310] border border-[#F5F0EB]/[0.08] rounded-lg p-8 sm:p-10">
        <div className="mb-8">
          <p className="text-xs text-[#D97706] mb-2">2026 Transparency Report</p>
          <h2 className="font-serif text-2xl sm:text-3xl text-[#F5F0EB]">
            Farm-Direct Purchasing Metrics
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <p className="font-serif text-3xl text-[#F5F0EB] tabular-nums">$4.85 / lb</p>
            <p className="text-xs text-[#B8ADA3] mt-1.5 leading-relaxed">
              Average FOB farm-gate price paid across all 2026 harvests
            </p>
          </div>
          <div>
            <p className="font-serif text-3xl text-[#F5F0EB] tabular-nums">14 Estates</p>
            <p className="text-xs text-[#B8ADA3] mt-1.5 leading-relaxed">
              Multi-year direct harvest relationships across 6 countries
            </p>
          </div>
          <div>
            <p className="font-serif text-3xl text-[#F5F0EB] tabular-nums">88.4 pts</p>
            <p className="text-xs text-[#B8ADA3] mt-1.5 leading-relaxed">
              Mean Q-Grader cupping score across seasonal single origins
            </p>
          </div>
          <div>
            <p className="font-serif text-3xl text-[#F5F0EB] tabular-nums">100%</p>
            <p className="text-xs text-[#B8ADA3] mt-1.5 leading-relaxed">
              Compostable kraft-lined shipping mailers &amp; carbon-offset delivery
            </p>
          </div>
        </div>
      </section>

      {/* Small-Batch Roasting Philosophy */}
      <section className="space-y-8">
        <div>
          <p className="text-xs text-[#D97706] mb-2">Roasting Philosophy</p>
          <h2 className="font-serif text-3xl text-[#F5F0EB]">Three Uncompromising Principles</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          <div className="bg-[#181310] border border-[#F5F0EB]/[0.08] rounded-lg p-7">
            <p className="text-xs text-[#D97706] mb-3">01. Thermal Stability</p>
            <h3 className="font-serif text-xl text-[#F5F0EB] mb-2.5">Cast-Iron Convection</h3>
            <p className="text-sm text-[#B8ADA3] leading-relaxed">
              We cap every roast at 15 kilograms, monitoring bean-probe rate-of-rise every second to caramelize sugars without scorching delicate florals.
            </p>
          </div>
          <div className="bg-[#181310] border border-[#F5F0EB]/[0.08] rounded-lg p-7">
            <p className="text-xs text-[#D97706] mb-3">02. Sensory Cupping</p>
            <h3 className="font-serif text-xl text-[#F5F0EB] mb-2.5">Every Lot Blind-Tasted</h3>
            <p className="text-sm text-[#B8ADA3] leading-relaxed">
              No batch ships until our Q-Graders blind-cup production samples against the master roast curve for sweetness, clarity, and clean finish.
            </p>
          </div>
          <div className="bg-[#181310] border border-[#F5F0EB]/[0.08] rounded-lg p-7">
            <p className="text-xs text-[#D97706] mb-3">03. Peak Freshness</p>
            <h3 className="font-serif text-xl text-[#F5F0EB] mb-2.5">Zero Warehouse Aging</h3>
            <p className="text-sm text-[#B8ADA3] leading-relaxed">
              Green lots rest in climate-controlled GrainPro liners until you order. Once roasted, beans ship within 24 hours with exact roast-date stamps.
            </p>
          </div>
        </div>
      </section>

      {/* Roast Master Showcase */}
      <section className="pt-12 border-t border-[#F5F0EB]/[0.08]">
        <div className="mb-8">
          <p className="text-xs text-[#D97706] mb-2">Behind the Drum</p>
          <h2 className="font-serif text-3xl text-[#F5F0EB]">Roast Master &amp; Sensory Leadership</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {[
            {
              name: 'Nadia Alvarez',
              role: 'Head Roast Master & Co-Founder',
              tenure: '14 Years Roasting · Certified Q-Grader',
              bio: 'Leads green buying in Ethiopia and Colombia and profiles every cast-iron roast curve for floral clarity and balanced sweetness.',
              favorite: 'Ethiopian Yirgacheffe · V60 at 94°C',
            },
            {
              name: 'Kenji Takahashi',
              role: 'Director of Espresso & Hardware Craft',
              tenure: 'Former Industrial Designer · Tokyo & Portland',
              bio: 'Calibrates our Velvet Crema espresso blends and oversees thermal specifications for Aura’s borosilicate glass and kettle hardware.',
              favorite: 'Velvet Crema Espresso · 1:2 Ristretto',
            },
            {
              name: 'Soren Lindholm',
              role: 'Green Coffee Sustainability Lead',
              tenure: 'Agronomy Specialist · Direct Trade Audits',
              bio: 'Coordinates farm-gate contracts, soil health grants, and annual harvest transparency reports across our 14 partner estates.',
              favorite: 'Colombian Supremo · French Press',
            },
          ].map((member) => (
            <article
              key={member.name}
              className="bg-[#181310] border border-[#F5F0EB]/[0.08] rounded-lg p-7 flex flex-col justify-between"
            >
              <div>
                <p className="text-xs text-[#D97706] mb-1.5">{member.role}</p>
                <h3 className="font-serif text-2xl text-[#F5F0EB] mb-1">{member.name}</h3>
                <p className="text-xs text-[#8E8278] mb-4">{member.tenure}</p>
                <p className="text-sm text-[#B8ADA3] leading-relaxed mb-6">{member.bio}</p>
              </div>
              <div className="pt-4 border-t border-[#F5F0EB]/[0.07]">
                <p className="text-xs text-[#8E8278]">Daily Pour</p>
                <p className="text-xs text-[#F5F0EB] mt-0.5">{member.favorite}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
};

interface FaqViewProps {
  onNavigate: (route: PageRoute) => void;
}

export const FaqView: React.FC<FaqViewProps> = ({ onNavigate }) => {
  const [activeCategory, setActiveCategory] = useState<'All' | FaqItem['category']>('All');
  const [openId, setOpenId] = useState<string>(FAQ_ITEMS[0].id);

  const visibleFaqs =
    activeCategory === 'All'
      ? FAQ_ITEMS
      : FAQ_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <section className="max-w-4xl mx-auto px-6 lg:px-10 py-14 lg:py-20">
      <div className="mb-10">
        <p className="text-xs text-[#D97706] mb-2">Brewing &amp; Dispatch Guide</p>
        <h1 className="font-serif text-4xl sm:text-5xl text-[#F5F0EB] mb-3">
          Frequently Asked Questions
        </h1>
        <p className="text-sm sm:text-base text-[#B8ADA3] leading-relaxed">
          Everything you need to know about roast freshness, grind calibration, international shipping, and returns.
        </p>
      </div>

      {/* Category Filter Tabs */}
      <div className="flex flex-wrap items-center gap-1.5 p-1 bg-[#181310] border border-[#F5F0EB]/[0.08] rounded-md mb-8 w-fit">
        {(['All', 'Freshness', 'Grind & Brew', 'Shipping', 'Returns'] as const).map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setActiveCategory(cat)}
            className={`px-3.5 py-2 text-xs font-medium rounded-sm transition-colors cursor-pointer whitespace-nowrap ${
              activeCategory === cat
                ? 'bg-[#D97706] text-[#0F0C0A] font-semibold'
                : 'text-[#B8ADA3] hover:text-[#F5F0EB]'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Interactive Accordion */}
      <div className="space-y-3">
        {visibleFaqs.map((item) => {
          const isOpen = openId === item.id;
          return (
            <div
              key={item.id}
              className="bg-[#181310] border border-[#F5F0EB]/[0.08] rounded-lg overflow-hidden"
            >
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenId(isOpen ? '' : item.id)}
                className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left cursor-pointer hover:bg-[#221B17]/60 transition-colors"
              >
                <div>
                  <span className="block text-xs text-[#D97706] mb-1">{item.category}</span>
                  <span className="font-serif text-lg text-[#F5F0EB]">{item.question}</span>
                </div>
                <ChevronDown
                  className={`w-5 h-5 text-[#B8ADA3] shrink-0 transition-transform duration-200 ${
                    isOpen ? 'rotate-180 text-[#D97706]' : ''
                  }`}
                />
              </button>
              {isOpen && (
                <div className="px-6 pb-6 pt-1 text-sm text-[#B8ADA3] leading-relaxed border-t border-[#F5F0EB]/[0.06]">
                  {item.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Contact Callout */}
      <div className="mt-12 p-7 bg-[#181310] border border-[#F5F0EB]/[0.08] rounded-lg flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-serif text-xl text-[#F5F0EB]">Still dialing in your brew?</h2>
          <p className="text-sm text-[#B8ADA3] mt-1">
            Our Portland baristas and roasters answer equipment and wholesale questions daily.
          </p>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('contact')}
          className="px-6 py-2.5 bg-[#D97706] hover:bg-[#B45309] text-[#0F0C0A] text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap self-start sm:self-auto"
        >
          Contact Roastery
        </button>
      </div>
    </section>
  );
};

interface ContactPolicyViewProps {
  onSubmitContact: (payload: { name: string; email: string; topic: string }) => void;
}

export const ContactPolicyView: React.FC<ContactPolicyViewProps> = ({ onSubmitContact }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Order & Shipping');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const [policyTab, setPolicyTab] = useState<'privacy' | 'refund'>('privacy');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    onSubmitContact({ name: name.trim(), email: email.trim(), topic });
    setSent(true);
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <div className="max-w-7xl mx-auto px-6 lg:px-10 py-14 lg:py-20 space-y-16">
      <div className="max-w-2xl">
        <p className="text-xs text-[#D97706] mb-2">Concierge &amp; Legal</p>
        <h1 className="font-serif text-4xl sm:text-5xl text-[#F5F0EB] mb-3">
          Contact &amp; Policies
        </h1>
        <p className="text-sm sm:text-base text-[#B8ADA3] leading-relaxed">
          Reach our Pearl District roastery for brew advice, wholesale inquiries, or order assistance, and review our privacy and freshness guarantee terms.
        </p>
      </div>

      {/* Contact Form + Flagship Cafe Card */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 bg-[#181310] border border-[#F5F0EB]/[0.08] rounded-lg p-6 sm:p-8">
          <h2 className="font-serif text-2xl text-[#F5F0EB] mb-2">Send Us a Note</h2>
          <p className="text-xs text-[#B8ADA3] mb-6">
            Our roastery concierge responds within one business day.
          </p>

          {sent && (
            <div className="mb-6 p-4 rounded-md bg-[#0F0C0A] border border-[#D97706]/40 flex items-center gap-2.5 text-sm text-[#F5F0EB]">
              <Check className="w-4 h-4 text-[#D97706] shrink-0" />
              <span>Message received. Our Portland roastery team will reply shortly.</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="contact-name" className="block text-xs text-[#B8ADA3] mb-1.5">
                  Your Name *
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Elena Vance"
                  className="w-full px-3.5 py-2.5 text-sm bg-[#0F0C0A] border border-[#F5F0EB]/15 rounded-md text-[#F5F0EB] placeholder:text-[#8E8278]"
                />
              </div>
              <div>
                <label htmlFor="contact-email" className="block text-xs text-[#B8ADA3] mb-1.5">
                  Email Address *
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="elena@domain.com"
                  className="w-full px-3.5 py-2.5 text-sm bg-[#0F0C0A] border border-[#F5F0EB]/15 rounded-md text-[#F5F0EB] placeholder:text-[#8E8278]"
                />
              </div>
            </div>

            <div>
              <label htmlFor="contact-topic" className="block text-xs text-[#B8ADA3] mb-1.5">
                Inquiry Topic
              </label>
              <select
                id="contact-topic"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm bg-[#0F0C0A] border border-[#F5F0EB]/15 rounded-md text-[#F5F0EB]"
              >
                <option value="Order & Shipping">Order &amp; Shipping</option>
                <option value="Brewing & Grind Advice">Brewing &amp; Grind Advice</option>
                <option value="Subscription Support">Subscription Support</option>
                <option value="Wholesale & Hospitality">Wholesale &amp; Hospitality</option>
              </select>
            </div>

            <div>
              <label htmlFor="contact-msg" className="block text-xs text-[#B8ADA3] mb-1.5">
                Message *
              </label>
              <textarea
                id="contact-msg"
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell us about your brewer, order ID, or inquiry..."
                className="w-full px-3.5 py-2.5 text-sm bg-[#0F0C0A] border border-[#F5F0EB]/15 rounded-md text-[#F5F0EB] placeholder:text-[#8E8278] resize-none"
              />
            </div>

            <button
              type="submit"
              className="px-7 py-3 bg-[#D97706] hover:bg-[#B45309] text-[#0F0C0A] text-sm font-semibold rounded-md transition-colors cursor-pointer"
            >
              Send Message
            </button>
          </form>
        </div>

        {/* Flagship Cafe Location Card */}
        <aside className="lg:col-span-5 bg-[#181310] border border-[#F5F0EB]/[0.08] rounded-lg p-6 sm:p-8 space-y-6">
          <div>
            <p className="text-xs text-[#D97706] mb-1.5">Flagship Roastery &amp; Tasting Bar</p>
            <h2 className="font-serif text-2xl text-[#F5F0EB]">Portland Pearl District</h2>
          </div>

          <div className="space-y-4 text-sm text-[#D5CBC1]">
            <div className="flex items-start gap-3">
              <MapPin className="w-4 h-4 text-[#D97706] shrink-0 mt-1" />
              <div>
                <p className="font-medium text-[#F5F0EB]">418 Alder Row, Suite 100</p>
                <p className="text-xs text-[#B8ADA3] mt-0.5">Portland, OR 97209 · United States</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Clock className="w-4 h-4 text-[#D97706] shrink-0 mt-1" />
              <div>
                <p className="font-medium text-[#F5F0EB]">Tasting Bar Hours</p>
                <p className="text-xs text-[#B8ADA3] mt-0.5">
                  Mon–Fri: 7:00 AM – 5:00 PM · Sat–Sun: 8:00 AM – 6:00 PM
                </p>
                <p className="text-xs text-[#8E8278] mt-0.5">
                  Public Cuppings: Fridays at 11:00 AM
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Phone className="w-4 h-4 text-[#D97706] shrink-0 mt-1" />
              <div>
                <p className="font-medium text-[#F5F0EB] tabular-nums">+1 (503) 555-0148</p>
                <p className="text-xs text-[#B8ADA3] mt-0.5">Roastery Desk &amp; Wholesale</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Mail className="w-4 h-4 text-[#D97706] shrink-0 mt-1" />
              <div>
                <p className="font-medium text-[#F5F0EB]">concierge@auraroasters.com</p>
                <p className="text-xs text-[#B8ADA3] mt-0.5">Direct Support &amp; Press</p>
              </div>
            </div>
          </div>

          <div className="pt-5 border-t border-[#F5F0EB]/[0.08] text-xs text-[#B8ADA3] leading-relaxed">
            Prefer instant chat? Use the floating <span className="text-[#F5F0EB]">WhatsApp Concierge</span> button at the bottom-right corner from any page.
          </div>
        </aside>
      </div>

      {/* Tabbed Privacy Policy & Refund Terms */}
      <section className="bg-[#181310] border border-[#F5F0EB]/[0.08] rounded-lg p-6 sm:p-10">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 mb-6 border-b border-[#F5F0EB]/[0.08]">
          <div>
            <p className="text-xs text-[#D97706] mb-1">Storefront Terms</p>
            <h2 className="font-serif text-2xl sm:text-3xl text-[#F5F0EB]">
              Privacy Policy &amp; Refund Terms
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Policy documents"
            className="inline-flex p-1 bg-[#0F0C0A] border border-[#F5F0EB]/10 rounded-md self-start"
          >
            <button
              type="button"
              role="tab"
              aria-selected={policyTab === 'privacy'}
              onClick={() => setPolicyTab('privacy')}
              className={`px-4 py-2 text-xs font-medium rounded-sm transition-colors cursor-pointer whitespace-nowrap ${
                policyTab === 'privacy'
                  ? 'bg-[#D97706] text-[#0F0C0A] font-semibold'
                  : 'text-[#B8ADA3] hover:text-[#F5F0EB]'
              }`}
            >
              Privacy Policy
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={policyTab === 'refund'}
              onClick={() => setPolicyTab('refund')}
              className={`px-4 py-2 text-xs font-medium rounded-sm transition-colors cursor-pointer whitespace-nowrap ${
                policyTab === 'refund'
                  ? 'bg-[#D97706] text-[#0F0C0A] font-semibold'
                  : 'text-[#B8ADA3] hover:text-[#F5F0EB]'
              }`}
            >
              Refund &amp; Shipping Terms
            </button>
          </div>
        </div>

        {policyTab === 'privacy' ? (
          <div className="space-y-4 text-sm text-[#B8ADA3] leading-relaxed max-w-3xl">
            <p className="text-xs text-[#8E8278]">Effective Date: January 1, 2026</p>
            <p>
              Aura Roasters collects only the personal information necessary to roast, dispatch, and support your coffee and hardware orders—including your name, shipping destination, email address, and roast preferences.
            </p>
            <p>
              We never sell, rent, or broker customer contact information to third parties. Payment details entered during checkout are processed through encrypted PCI-DSS compliant payment gateways (Stripe and Razorpay) and are never stored on Aura Roasters servers.
            </p>
            <p>
              Newsletter subscribers may opt out at any time via one-click unsubscribe links or by emailing concierge@auraroasters.com to request complete data export or deletion.
            </p>
          </div>
        ) : (
          <div className="space-y-4 text-sm text-[#B8ADA3] leading-relaxed max-w-3xl">
            <p className="text-xs text-[#8E8278]">Last Updated: January 1, 2026</p>
            <p>
              <strong className="text-[#F5F0EB] font-medium">Freshness Guarantee (Coffee Beans):</strong> Because coffee is a perishable agricultural craft roasted to order, opened bags cannot be physically returned. If any roast arrives damaged or falls short of our tasting notes, contact us within 14 days of delivery for an immediate complimentary replacement or store credit.
            </p>
            <p>
              <strong className="text-[#F5F0EB] font-medium">Brewing Hardware &amp; Gear Returns:</strong> Unused brewing equipment (kettles, drippers, grinders, glassware, and aprons) in original packaging may be returned within 30 days of delivery for a full refund to your original payment method. Electric kettles carry a 2-year craftsmanship warranty.
            </p>
            <p>
              <strong className="text-[#F5F0EB] font-medium">Shipping Cadence:</strong> Orders placed before 11:00 AM PT Monday–Thursday roast and ship within 24 hours. Domestic US orders over $50 qualify for complimentary tracked climate-neutral shipping.
            </p>
          </div>
        )}
      </section>
    </div>
  );
};
