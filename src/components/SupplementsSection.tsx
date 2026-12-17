import React, { useState, useEffect } from 'react';
import {
  ShoppingBag,
  Plus,
  Minus,
  Trash2,
  Check,
  X,
  Phone,
  MessageSquare,
  Package,
  ShieldCheck,
  ArrowUpRight
} from 'lucide-react';
import {
  SupplementBrand,
  SupplementCategory,
  SupplementProduct
} from '../types';
import { SUPPLEMENTS_DATA } from '../data/supplementsData';

interface CartItem {
  product: SupplementProduct;
  quantity: number;
}

interface SupplementsSectionProps {
  onNavigatePath: (path: string) => void;
}

const ProductImage: React.FC<{
  src: string;
  alt: string;
  brand: string;
  name: string;
  className?: string;
}> = ({ src, alt, brand, name, className = '' }) => {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`w-full h-full bg-gradient-to-br from-[#1A1E1C] via-[#121514] to-[#0B0D0C] flex flex-col items-center justify-center p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <div className="p-3.5 rounded-xl bg-[#151817] border border-[#2B302D] mb-3">
          <Package className="w-7 h-7 text-[#C8FF35]" />
        </div>
        <span className="text-xs font-mono text-[#87908A] uppercase tracking-wider">
          {brand}
        </span>
        <span className="text-sm font-heading font-semibold text-[#E9E5DC] mt-1 line-clamp-2 max-w-xs">
          {name}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      width={720}
      height={540}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
      loading="lazy"
    />
  );
};

export const SupplementsSection: React.FC<SupplementsSectionProps> = ({ onNavigatePath }) => {
  const [activeCategory, setActiveCategory] = useState<SupplementCategory>('ALL');
  const [activeBrand, setActiveBrand] = useState<SupplementBrand>('ALL');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [recentlyAddedId, setRecentlyAddedId] = useState<string | null>(null);
  const [inspectedProduct, setInspectedProduct] = useState<SupplementProduct | null>(null);
  const [isBagOpen, setIsBagOpen] = useState(false);

  // Bag checkout state
  const [fulfillment, setFulfillment] = useState<'pickup' | 'cod'>('pickup');
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerAddress, setCustomerAddress] = useState('');
  const [checkoutError, setCheckoutError] = useState('');
  const [confirmedOrderId, setConfirmedOrderId] = useState<string | null>(null);

  const categories: { key: SupplementCategory; label: string }[] = [
    { key: 'ALL', label: 'All Products' },
    { key: 'CREATINE', label: 'Creatine' },
    { key: 'WHEY PROTEIN', label: 'Whey Protein' },
    { key: 'PRE-WORKOUT', label: 'Pre-Workouts' }
  ];

  const brands: { key: SupplementBrand; label: string }[] = [
    { key: 'ALL', label: 'All Brands' },
    { key: 'Wellcore', label: 'Wellcore' },
    { key: 'MuscleBlaze', label: 'MuscleBlaze' },
    { key: 'Nakpro', label: 'Nakpro' }
  ];

  const filteredProducts = SUPPLEMENTS_DATA.filter((item) => {
    const matchCategory = activeCategory === 'ALL' || item.category === activeCategory;
    const matchBrand = activeBrand === 'ALL' || item.brand === activeBrand;
    return matchCategory && matchBrand;
  });

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const subtotalInr = cart.reduce(
    (sum, item) => sum + item.product.priceInr * item.quantity,
    0
  );

  useEffect(() => {
    if (!isBagOpen && !inspectedProduct) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsBagOpen(false);
        setInspectedProduct(null);
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isBagOpen, inspectedProduct]);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    onNavigatePath(path);
  };

  const handleAddToBag = (product: SupplementProduct) => {
    setConfirmedOrderId(null);
    setCart((prev) => {
      const existing = prev.find((entry) => entry.product.id === product.id);
      if (existing) {
        return prev.map((entry) =>
          entry.product.id === product.id
            ? { ...entry, quantity: entry.quantity + 1 }
            : entry
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
    setRecentlyAddedId(product.id);
    window.setTimeout(() => {
      setRecentlyAddedId((curr) => (curr === product.id ? null : curr));
    }, 1200);
  };

  const handleUpdateQuantity = (productId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((entry) =>
          entry.product.id === productId
            ? { ...entry, quantity: entry.quantity + delta }
            : entry
        )
        .filter((entry) => entry.quantity > 0)
    );
  };

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setCheckoutError('');
    if (!customerName.trim()) {
      setCheckoutError('Please enter your full name.');
      return;
    }
    const digitsOnly = customerPhone.replace(/\D/g, '');
    if (digitsOnly.length < 10) {
      setCheckoutError('Please enter a valid 10-digit mobile number.');
      return;
    }
    if (fulfillment === 'cod' && customerAddress.trim().length < 8) {
      setCheckoutError('Please enter a complete Mumbai delivery address and pincode.');
      return;
    }
    const orderNumber = `FRG-${Math.floor(1000 + Math.random() * 9000)}`;
    setConfirmedOrderId(orderNumber);
  };

  const buildWhatsAppOrderText = () => {
    const lines = cart.map(
      (item) =>
        `${item.quantity}x ${item.product.name} (${item.product.packSize}) - Rs.${item.product.priceInr * item.quantity}`
    );
    return encodeURIComponent(
      `Hi FORGE Supplements Desk, I want to buy:\n${lines.join('\n')}\nTotal: Rs.${subtotalInr}`
    );
  };

  return (
    <section
      data-section="supplements"
      className="py-24 bg-[#151817] border-y border-[#232725] relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 border-b border-[#232725] pb-8">
          <div className="max-w-2xl">
            <span className="text-xs font-mono font-semibold tracking-[0.2em] text-[#C8FF35] block">
              The Forge Fuel Bar
            </span>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-heading font-extrabold text-[#E9E5DC] mt-2 text-balance">
              Which creatine, whey protein & pre-workouts are under ₹1,000?
            </h2>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            <p className="text-sm text-[#87908A] max-w-xs leading-relaxed">
              Every supplement below is priced ₹499–₹899 strictly from Wellcore, MuscleBlaze, and Nakpro for instant Lower Parel pickup. Read our{' '}
              <a
                href="/journal/protein-intake"
                onClick={(e) => handleLinkClick(e, '/journal/protein-intake')}
                className="text-[#C8FF35] hover:underline"
              >
                protein intake guide
              </a>
              .
            </p>
            <button
              type="button"
              onClick={() => setIsBagOpen(true)}
              className="inline-flex items-center justify-center gap-2.5 px-5 py-3 rounded-full bg-[#C8FF35] hover:bg-[#b8f020] text-[#0B0D0C] font-heading font-extrabold text-xs tracking-wider transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8FF35]"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Order Bag</span>
              <span className="font-mono tabular-nums bg-[#0B0D0C] text-[#C8FF35] px-2 py-0.5 rounded-full text-[11px]">
                {totalItems}
              </span>
            </button>
          </div>
        </div>

        {/* Category & Brand Filter Bar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10">
          <div
            className="inline-flex items-center gap-1.5 p-1.5 bg-[#0B0D0C] border border-[#232725] rounded-xl overflow-x-auto max-w-full"
            role="tablist"
            aria-label="Filter supplements by category"
          >
            {categories.map((cat) => {
              const isActive = activeCategory === cat.key;
              return (
                <button
                  key={cat.key}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(cat.key)}
                  className={`px-4 py-2 rounded-lg text-xs font-heading font-bold tracking-wide transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8FF35] ${
                    isActive
                      ? 'bg-[#C8FF35] text-[#0B0D0C]'
                      : 'text-[#87908A] hover:text-[#E9E5DC]'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          <div
            className="inline-flex items-center gap-1.5 p-1.5 bg-[#0B0D0C] border border-[#232725] rounded-xl overflow-x-auto max-w-full"
            role="tablist"
            aria-label="Filter supplements by brand"
          >
            {brands.map((brand) => {
              const isActive = activeBrand === brand.key;
              return (
                <button
                  key={brand.key}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveBrand(brand.key)}
                  className={`px-3.5 py-2 rounded-lg text-xs font-mono font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8FF35] ${
                    isActive
                      ? 'bg-[#232725] text-[#C8FF35] border border-[#3A403C]'
                      : 'text-[#87908A] hover:text-[#E9E5DC]'
                  }`}
                >
                  {brand.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((product) => {
            const isJustAdded = recentlyAddedId === product.id;
            return (
              <article
                key={product.id}
                className="group bg-[#0B0D0C] border border-[#232725] hover:border-[#3A403C] rounded-2xl overflow-hidden flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5"
              >
                <div>
                  {/* 4:3 Studio Product Photography + Descriptive Caption Directly Underneath */}
                  <figure className="m-0 bg-[#121514]">
                    <button
                      type="button"
                      onClick={() => setInspectedProduct(product)}
                      className="relative aspect-[4/3] w-full overflow-hidden block text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8FF35]"
                      aria-label={`View details for ${product.name}`}
                    >
                      <ProductImage
                        src={product.imageUrl}
                        alt={product.imageAlt}
                        brand={product.brand}
                        name={product.name}
                        className="w-full h-full object-cover object-center group-hover:scale-[1.03] transition-transform duration-300"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0B0D0C] via-transparent to-transparent opacity-70" />
                      <span className="absolute bottom-3 left-5 text-xs font-mono text-[#E9E5DC]">
                        {product.availability}
                      </span>
                    </button>
                    <figcaption className="px-6 py-2.5 bg-[#101312] border-y border-[#1C201E] text-[11px] font-mono text-[#87908A] leading-snug">
                      {product.imageCaption}
                    </figcaption>
                  </figure>

                  {/* Card Metadata & Title */}
                  <div className="p-6">
                    <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-[#87908A] mb-2">
                      <span className="text-[#C8FF35] font-semibold uppercase tracking-wide">
                        {product.brand}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{product.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{product.packSize}</span>
                    </div>

                    <h3 className="font-heading text-lg font-bold text-[#E9E5DC] group-hover:text-white leading-snug mb-1.5 text-balance">
                      <button
                        type="button"
                        onClick={() => setInspectedProduct(product)}
                        className="text-left hover:text-[#C8FF35] transition-colors"
                      >
                        {product.name}
                      </button>
                    </h3>

                    <p className="text-xs font-mono text-[#87908A] mb-3">
                      {product.keyMetric} · {product.flavor}
                    </p>

                    <p className="text-sm text-[#87908A] leading-relaxed line-clamp-2">
                      {product.description}
                    </p>
                  </div>
                </div>

                {/* Price & Add to Bag Footer */}
                <div className="px-6 pb-6 pt-4 border-t border-[#1C201E] flex items-center justify-between gap-4">
                  <div className="flex items-baseline gap-2">
                    <span className="font-heading text-xl font-extrabold text-[#E9E5DC] tabular-nums">
                      ₹{product.priceInr}
                    </span>
                    <span className="text-xs font-mono text-[#87908A] line-through tabular-nums">
                      ₹{product.mrpInr}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleAddToBag(product)}
                    className={`px-4 py-2.5 rounded-full text-xs font-heading font-extrabold tracking-wide transition-colors duration-150 inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8FF35] ${
                      isJustAdded
                        ? 'bg-[#E9E5DC] text-[#0B0D0C]'
                        : 'bg-[#232725] hover:bg-[#C8FF35] text-[#E9E5DC] hover:text-[#0B0D0C]'
                    }`}
                  >
                    {isJustAdded ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        <span>Added</span>
                      </>
                    ) : (
                      <>
                        <Plus className="w-3.5 h-3.5" />
                        <span>Add to Bag</span>
                      </>
                    )}
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {/* Bottom Direct Counter, Internal Links & Outbound Scientific Citation */}
        <div className="mt-10 bg-[#0B0D0C] border border-[#232725] rounded-2xl p-6 sm:p-7 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="flex items-start sm:items-center gap-4">
            <div className="p-3 rounded-xl bg-[#151817] border border-[#2B302D] text-[#C8FF35] shrink-0">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-heading text-base sm:text-lg font-bold text-[#E9E5DC]">
                100% Authorized Club Stock · Every Item Under ₹1,000
              </h3>
              <p className="text-xs sm:text-sm text-[#87908A] mt-0.5">
                Pick up at our{' '}
                <a
                  href="/location"
                  onClick={(e) => handleLinkClick(e, '/location')}
                  className="text-[#C8FF35] hover:underline"
                >
                  Lower Parel club desk
                </a>
                , read our{' '}
                <a
                  href="/journal/strength-training"
                  onClick={(e) => handleLinkClick(e, '/journal/strength-training')}
                  className="text-[#C8FF35] hover:underline"
                >
                  strength training guide
                </a>
                , or review{' '}
                <a
                  href="https://jissn.biomedcentral.com/articles/10.1186/s12970-017-0177-8"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#E9E5DC] hover:text-[#C8FF35] underline inline-flex items-center gap-0.5"
                >
                  <span>ISSN protein & creatine evidence</span>
                  <ArrowUpRight className="w-3 h-3" />
                </a>
                .
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href="tel:+919987684057"
              className="px-5 py-2.5 rounded-full bg-[#151817] hover:bg-[#232725] border border-[#2B302D] text-xs font-mono font-bold text-[#E9E5DC] inline-flex items-center gap-2 whitespace-nowrap shrink-0"
            >
              <Phone className="w-3.5 h-3.5 text-[#C8FF35]" />
              <span>Call 9987684057</span>
            </a>
            <button
              type="button"
              onClick={() => setIsBagOpen(true)}
              className="px-5 py-2.5 rounded-full bg-[#C8FF35] hover:bg-[#b8f020] text-[#0B0D0C] text-xs font-heading font-extrabold tracking-wide inline-flex items-center gap-2 whitespace-nowrap shrink-0"
            >
              <span>View Bag ({totalItems})</span>
            </button>
          </div>
        </div>
      </div>

      {/* Product Detail Modal */}
      {inspectedProduct && (
        <div
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) setInspectedProduct(null);
          }}
          role="dialog"
          aria-modal="true"
          aria-label={inspectedProduct.name}
        >
          <div className="bg-[#151817] border border-[#2B302D] rounded-2xl max-w-3xl w-full overflow-hidden grid grid-cols-1 md:grid-cols-12 shadow-2xl">
            <figure className="md:col-span-6 flex flex-col bg-[#0B0D0C] m-0">
              <div className="relative flex-1 min-h-[240px]">
                <ProductImage
                  src={inspectedProduct.imageUrl}
                  alt={inspectedProduct.imageAlt}
                  brand={inspectedProduct.brand}
                  name={inspectedProduct.name}
                  className="w-full h-full object-cover object-center"
                />
              </div>
              <figcaption className="px-5 py-3 bg-[#101312] border-t border-[#232725] text-xs font-mono text-[#87908A]">
                {inspectedProduct.imageCaption}
              </figcaption>
            </figure>

            <div className="md:col-span-6 p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-start justify-between gap-4 mb-3">
                  <div className="text-xs font-mono text-[#87908A]">
                    <span className="text-[#C8FF35] font-semibold">
                      {inspectedProduct.brand}
                    </span>{' '}
                    · {inspectedProduct.category}
                  </div>
                  <button
                    type="button"
                    onClick={() => setInspectedProduct(null)}
                    className="p-1.5 rounded-full bg-[#0B0D0C] text-[#87908A] hover:text-white border border-[#2B302D]"
                    aria-label="Close product details"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <h3 className="font-heading text-2xl font-extrabold text-[#E9E5DC] leading-tight mb-2">
                  {inspectedProduct.name}
                </h3>

                <div className="flex items-baseline gap-2.5 mb-4">
                  <span className="font-heading text-2xl font-extrabold text-[#C8FF35] tabular-nums">
                    ₹{inspectedProduct.priceInr}
                  </span>
                  <span className="text-xs font-mono text-[#87908A] line-through tabular-nums">
                    ₹{inspectedProduct.mrpInr}
                  </span>
                  <span className="text-xs font-mono text-[#87908A]">
                    · {inspectedProduct.packSize} · {inspectedProduct.servings} servings
                  </span>
                </div>

                <p className="text-sm text-[#87908A] leading-relaxed mb-5">
                  {inspectedProduct.description}
                </p>

                <div className="space-y-2 pt-4 border-t border-[#232725] mb-6">
                  {inspectedProduct.highlights.map((bullet) => (
                    <div
                      key={bullet}
                      className="flex items-start gap-2.5 text-xs text-[#E9E5DC]"
                    >
                      <Check className="w-3.5 h-3.5 text-[#C8FF35] shrink-0 mt-0.5" />
                      <span>{bullet}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-3 pt-4 border-t border-[#232725]">
                <button
                  type="button"
                  onClick={() => {
                    const item = inspectedProduct;
                    handleAddToBag(item);
                    setInspectedProduct(null);
                    setIsBagOpen(true);
                  }}
                  className="flex-1 py-3 rounded-full bg-[#C8FF35] hover:bg-[#b8f020] text-[#0B0D0C] font-heading font-extrabold text-xs tracking-wider"
                >
                  Add to Bag — ₹{inspectedProduct.priceInr}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Slide-Over Shopping Bag & Quick Checkout Drawer */}
      {isBagOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex justify-end"
          onClick={(e) => {
            if (e.target === e.currentTarget) setIsBagOpen(false);
          }}
          role="dialog"
          aria-modal="true"
          aria-label="Supplement Order Bag"
        >
          <div className="w-full max-w-md h-full bg-[#101312] border-l border-[#232725] flex flex-col shadow-2xl">
            <div className="px-6 py-5 border-b border-[#232725] flex items-center justify-between bg-[#0B0D0C]">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="w-5 h-5 text-[#C8FF35]" />
                <h3 className="font-heading text-lg font-extrabold text-[#E9E5DC]">
                  Supplement Bag ({totalItems})
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setIsBagOpen(false)}
                className="p-2 rounded-full bg-[#151817] border border-[#2B302D] text-[#87908A] hover:text-white"
                aria-label="Close bag drawer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {confirmedOrderId ? (
                <div className="bg-[#151817] border border-[#2B302D] rounded-2xl p-6 text-center space-y-4">
                  <div className="w-12 h-12 rounded-full bg-[#C8FF35]/15 text-[#C8FF35] flex items-center justify-center mx-auto">
                    <Check className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-xs font-mono text-[#C8FF35] block mb-1">
                      Order {confirmedOrderId} Confirmed
                    </span>
                    <h4 className="font-heading text-xl font-extrabold text-[#E9E5DC]">
                      Your supplement order is locked in.
                    </h4>
                    <p className="text-xs text-[#87908A] mt-2 leading-relaxed">
                      {fulfillment === 'pickup'
                        ? 'Your items are reserved at the FORGE Lower Parel front desk. Pay on collection.'
                        : 'Cash on Delivery confirmed for Mumbai dispatch. Our desk will confirm via SMS/WhatsApp.'}
                    </p>
                  </div>

                  <div className="border-t border-[#232725] pt-4 text-left space-y-1.5 text-xs font-mono">
                    <div className="flex justify-between text-[#87908A]">
                      <span>Customer</span>
                      <span className="text-[#E9E5DC]">{customerName}</span>
                    </div>
                    <div className="flex justify-between text-[#87908A]">
                      <span>Total Payable</span>
                      <span className="text-[#C8FF35] font-bold tabular-nums">
                        ₹{subtotalInr}
                      </span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setCart([]);
                      setConfirmedOrderId(null);
                      setIsBagOpen(false);
                    }}
                    className="w-full py-3 rounded-full bg-[#C8FF35] text-[#0B0D0C] font-heading font-extrabold text-xs tracking-wider"
                  >
                    Done
                  </button>
                </div>
              ) : cart.length === 0 ? (
                <div className="text-center py-16 space-y-4">
                  <div className="w-12 h-12 rounded-full bg-[#151817] border border-[#232725] flex items-center justify-center mx-auto text-[#87908A]">
                    <ShoppingBag className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="font-heading text-base font-bold text-[#E9E5DC]">
                      Your supplement bag is empty
                    </p>
                    <p className="text-xs text-[#87908A] mt-1">
                      Add Creatine, Whey Protein, or Pre-Workouts under ₹1,000 to get started.
                    </p>
                  </div>
                </div>
              ) : (
                <>
                  <div className="space-y-4">
                    {cart.map(({ product, quantity }) => (
                      <div
                        key={product.id}
                        className="p-4 rounded-xl bg-[#151817] border border-[#232725] flex items-start justify-between gap-3"
                      >
                        <div className="min-w-0">
                          <span className="text-[11px] font-mono text-[#C8FF35] block">
                            {product.brand} · {product.packSize}
                          </span>
                          <h4 className="text-sm font-heading font-bold text-[#E9E5DC] leading-snug mt-0.5">
                            {product.name}
                          </h4>
                          <span className="text-xs font-mono text-[#87908A] tabular-nums block mt-1">
                            ₹{product.priceInr} each
                          </span>
                        </div>

                        <div className="flex flex-col items-end gap-2 shrink-0">
                          <span className="font-heading font-bold text-sm text-[#E9E5DC] tabular-nums">
                            ₹{product.priceInr * quantity}
                          </span>

                          <div className="flex items-center gap-1.5 bg-[#0B0D0C] border border-[#2B302D] rounded-lg p-1">
                            <button
                              type="button"
                              onClick={() => handleUpdateQuantity(product.id, -1)}
                              className="p-1 text-[#87908A] hover:text-white"
                              aria-label={`Decrease quantity of ${product.name}`}
                            >
                              {quantity === 1 ? (
                                <Trash2 className="w-3.5 h-3.5" />
                              ) : (
                                <Minus className="w-3.5 h-3.5" />
                              )}
                            </button>
                            <span className="text-xs font-mono font-bold text-[#E9E5DC] w-5 text-center tabular-nums">
                              {quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => handleUpdateQuantity(product.id, 1)}
                              className="p-1 text-[#87908A] hover:text-white"
                              aria-label={`Increase quantity of ${product.name}`}
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="p-4 rounded-xl bg-[#151817] border border-[#232725] space-y-2 text-xs font-mono">
                    <div className="flex justify-between text-[#87908A]">
                      <span>Delivery / Club Pickup</span>
                      <span className="text-[#C8FF35]">FREE</span>
                    </div>
                    <div className="flex justify-between text-sm font-heading font-extrabold text-[#E9E5DC] pt-2 border-t border-[#232725]">
                      <span>Total Amount</span>
                      <span className="tabular-nums text-[#C8FF35]">₹{subtotalInr}</span>
                    </div>
                  </div>

                  <form onSubmit={handlePlaceOrder} className="space-y-4">
                    <div className="grid grid-cols-2 gap-2 p-1 bg-[#151817] border border-[#232725] rounded-xl">
                      <button
                        type="button"
                        onClick={() => setFulfillment('pickup')}
                        className={`py-2 px-3 rounded-lg text-xs font-heading font-bold transition-colors ${
                          fulfillment === 'pickup'
                            ? 'bg-[#C8FF35] text-[#0B0D0C]'
                            : 'text-[#87908A] hover:text-[#E9E5DC]'
                        }`}
                      >
                        Club Pickup
                      </button>
                      <button
                        type="button"
                        onClick={() => setFulfillment('cod')}
                        className={`py-2 px-3 rounded-lg text-xs font-heading font-bold transition-colors ${
                          fulfillment === 'cod'
                            ? 'bg-[#C8FF35] text-[#0B0D0C]'
                            : 'text-[#87908A] hover:text-[#E9E5DC]'
                        }`}
                      >
                        Cash on Delivery
                      </button>
                    </div>

                    <div className="space-y-3">
                      <input
                        type="text"
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        placeholder="Full Name"
                        className="w-full px-4 py-3 bg-[#151817] border border-[#2B302D] focus:border-[#C8FF35] rounded-xl text-xs text-[#E9E5DC] placeholder-[#6B736E] focus:outline-none"
                      />
                      <input
                        type="tel"
                        value={customerPhone}
                        onChange={(e) => setCustomerPhone(e.target.value)}
                        placeholder="10-Digit Mobile Number"
                        className="w-full px-4 py-3 bg-[#151817] border border-[#2B302D] focus:border-[#C8FF35] rounded-xl text-xs text-[#E9E5DC] placeholder-[#6B736E] focus:outline-none font-mono"
                      />
                      {fulfillment === 'cod' && (
                        <textarea
                          rows={2}
                          value={customerAddress}
                          onChange={(e) => setCustomerAddress(e.target.value)}
                          placeholder="Mumbai Delivery Address & Pincode"
                          className="w-full px-4 py-3 bg-[#151817] border border-[#2B302D] focus:border-[#C8FF35] rounded-xl text-xs text-[#E9E5DC] placeholder-[#6B736E] focus:outline-none resize-none"
                        />
                      )}
                    </div>

                    {checkoutError && (
                      <p className="text-xs text-[#FF5A30] font-mono">{checkoutError}</p>
                    )}

                    <button
                      type="submit"
                      className="w-full py-3.5 rounded-full bg-[#C8FF35] hover:bg-[#b8f020] text-[#0B0D0C] font-heading font-extrabold text-xs tracking-wider"
                    >
                      Confirm Order · ₹{subtotalInr}
                    </button>

                    <a
                      href={`https://wa.me/919987684057?text=${buildWhatsAppOrderText()}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full py-3 rounded-full bg-[#151817] hover:bg-[#232725] border border-[#2B302D] text-[#E9E5DC] font-mono text-xs font-semibold flex items-center justify-center gap-2"
                    >
                      <MessageSquare className="w-3.5 h-3.5 text-[#C8FF35]" />
                      <span>Or Order via WhatsApp (9987684057)</span>
                    </a>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
