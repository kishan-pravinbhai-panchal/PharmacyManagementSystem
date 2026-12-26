import React, { useState, useMemo } from 'react';

const WHATSAPP_NUMBER = '919876543210'; // Apna real WhatsApp number (country code ke saath)

const CATEGORIES = [
  { id: 'all', label: 'All Medicines' },
  { id: 'fever-pain', label: 'Fever & Pain' },
  { id: 'stomach-care', label: 'Stomach & Digestion' },
  { id: 'diabetes-care', label: 'Diabetes Care' },
  { id: 'cardiac-care', label: 'Cardiac & BP' },
  { id: 'vitamins', label: 'Vitamins & Immunity' },
  { id: 'skin-baby', label: 'Skin & Baby Care' },
];

const INITIAL_MEDICINES = [
  {
    id: 1,
    name: 'Dolo 650 Tablet',
    salt: 'Paracetamol (650mg)',
    category: 'fever-pain',
    brand: 'Micro Labs',
    pack: 'Strip of 15 Tablets',
    mrp: 34,
    price: 30,
    stock: 48,
    rxRequired: false,
  },
  {
    id: 2,
    name: 'Pan-D Capsule PR',
    salt: 'Pantoprazole (40mg) + Domperidone (30mg)',
    category: 'stomach-care',
    brand: 'Alkem Laboratories',
    pack: 'Strip of 15 Capsules',
    mrp: 215,
    price: 192,
    stock: 22,
    rxRequired: true,
  },
  {
    id: 3,
    name: 'Glycomet-GP 1 Tablet',
    salt: 'Glimepiride (1mg) + Metformin (500mg)',
    category: 'diabetes-care',
    brand: 'USV Ltd',
    pack: 'Strip of 15 Tablets',
    mrp: 155,
    price: 138,
    stock: 6,
    rxRequired: true,
  },
  {
    id: 4,
    name: 'Telma 40 Tablet',
    salt: 'Telmisartan (40mg)',
    category: 'cardiac-care',
    brand: 'Glenmark',
    pack: 'Strip of 15 Tablets',
    mrp: 248,
    price: 220,
    stock: 15,
    rxRequired: true,
  },
  {
    id: 5,
    name: 'Limcee Chewable Tablet',
    salt: 'Vitamin C / Ascorbic Acid (500mg)',
    category: 'vitamins',
    brand: 'Abbott',
    pack: 'Strip of 15 Tablets',
    mrp: 26,
    price: 24,
    stock: 64,
    rxRequired: false,
  },
  {
    id: 6,
    name: 'Shelcal 500 Tablet',
    salt: 'Calcium (500mg) + Vitamin D3 (250IU)',
    category: 'vitamins',
    brand: 'Torrent Pharma',
    pack: 'Strip of 15 Tablets',
    mrp: 145,
    price: 130,
    stock: 0,
    rxRequired: false,
  },
  {
    id: 7,
    name: 'Digene Acidity Gel Mint',
    salt: 'Aluminium Hydroxide + Magnesium Hydroxide',
    category: 'stomach-care',
    brand: 'Abbott',
    pack: 'Bottle of 200ml',
    mrp: 168,
    price: 150,
    stock: 11,
    rxRequired: false,
  },
  {
    id: 8,
    name: 'Cetaphil Gentle Cleanser',
    salt: 'Mild Soap-Free Skin Cleanser',
    category: 'skin-baby',
    brand: 'Galderma',
    pack: 'Bottle of 125ml',
    mrp: 399,
    price: 355,
    stock: 4,
    rxRequired: false,
  },
  {
    id: 9,
    name: 'Combiflam Tablet',
    salt: 'Ibuprofen (400mg) + Paracetamol (325mg)',
    category: 'fever-pain',
    brand: 'Sanofi',
    pack: 'Strip of 20 Tablets',
    mrp: 49,
    price: 44,
    stock: 32,
    rxRequired: false,
  },
];

const Medicine = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');
  const [cart, setCart] = useState({});
  const [autoRefillIds, setAutoRefillIds] = useState({});
  const [restockNotified, setRestockNotified] = useState({});
  const [isCartOpen, setIsCartOpen] = useState(false);

  const filteredMedicines = useMemo(() => {
    return INITIAL_MEDICINES.filter((med) => {
      const matchesCategory = activeCategory === 'all' || med.category === activeCategory;
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        med.name.toLowerCase().includes(q) ||
        med.salt.toLowerCase().includes(q) ||
        med.brand.toLowerCase().includes(q);
      return matchesCategory && matchesSearch;
    });
  }, [searchQuery, activeCategory]);

  const addToCart = (med) => {
    if (med.stock === 0) return;
    setCart((prev) => {
      const currentQty = prev[med.id] || 0;
      if (currentQty >= med.stock) return prev;
      return { ...prev, [med.id]: currentQty + 1 };
    });
  };

  const decreaseQty = (id) => {
    setCart((prev) => {
      const currentQty = prev[id] || 0;
      if (currentQty <= 1) {
        const next = { ...prev };
        delete next[id];
        return next;
      }
      return { ...prev, [id]: currentQty - 1 };
    });
  };

  const toggleAutoRefill = (id) => {
    setAutoRefillIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleNotify = (id) => {
    setRestockNotified((prev) => ({ ...prev, [id]: true }));
  };

  const cartItems = useMemo(() => {
    return Object.entries(cart)
      .map(([id, qty]) => {
        const med = INITIAL_MEDICINES.find((m) => m.id === Number(id));
        return med ? { ...med, qty, refill: !!autoRefillIds[med.id] } : null;
      })
      .filter(Boolean);
  }, [cart, autoRefillIds]);

  const totalUnits = cartItems.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.qty, 0);
  const mrpTotal = cartItems.reduce((sum, item) => sum + item.mrp * item.qty, 0);
  const savings = mrpTotal - subtotal;
  const gstAmount = Math.round(subtotal * 0.12);
  const grandTotal = subtotal + gstAmount;

  const getStockBadge = (stock) => {
    if (stock === 0) {
      return {
        label: 'Out of Stock',
        className: 'bg-rose-50 text-rose-700 border-rose-200',
        dot: 'bg-rose-500',
      };
    }
    if (stock <= 8) {
      return {
        label: `Low Stock (${stock} left)`,
        className: 'bg-amber-50 text-amber-700 border-amber-200',
        dot: 'bg-amber-500',
      };
    }
    return {
      label: `In Stock (${stock} units)`,
      className: 'bg-emerald-50 text-emerald-700 border-emerald-200',
      dot: 'bg-emerald-500',
    };
  };

  const getWhatsAppOrderUrl = () => {
    if (cartItems.length === 0) {
      return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
        'Namaste Ramya Medical Store, mujhe medicine stock aur order ki jaankari chahiye.'
      )}`;
    }
    const lines = cartItems.map(
      (item, idx) =>
        `${idx + 1}. ${item.name} x${item.qty} = ₹${item.price * item.qty}${
          item.refill ? ' [30-Day Auto-Refill]' : ''
        }`
    );
    const message = [
      'Namaste Ramya Medical Store, mera order:',
      '',
      ...lines,
      '',
      `Subtotal: ₹${subtotal}`,
      `GST (12%): ₹${gstAmount}`,
      `Total Payable: ₹${grandTotal}`,
      savings > 0 ? `(Total Savings: ₹${savings})` : '',
      '',
      'Kripya stock confirm karein aur GST bill share karein.',
    ]
      .filter(Boolean)
      .join('\n');

    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  };

  return (
    <section id="medicines" className="min-h-screen w-full bg-slate-50/70 py-10 sm:py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Page Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-emerald-600 mb-1">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              Live Inventory Catalog
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Medicines &amp; Live Stock
            </h1>
            <p className="text-sm text-slate-600 mt-1">
              Real-time stock count, salt details, MRP aur direct WhatsApp GST billing.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setIsCartOpen(true)}
            className="inline-flex items-center justify-center gap-2.5 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold shadow-sm transition-colors cursor-pointer"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2 9h14l-2-9m-7 9v-2m4 2v-2" />
            </svg>
            <span>Order Cart</span>
            <span className="px-2 py-0.5 text-xs font-bold rounded-full bg-white text-emerald-700">
              {totalUnits}
            </span>
          </button>
        </div>

        {/* Search & Category Filters */}
        <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200/80 shadow-sm mb-8 space-y-4">
          <div className="relative">
            <svg
              className="w-5 h-5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
            </svg>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by medicine name, salt, or brand (e.g. Dolo, Paracetamol, Alkem)..."
              className="w-full pl-11 pr-4 py-2.5 rounded-xl border border-slate-300 bg-slate-50/50 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
            />
          </div>

          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`shrink-0 px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                  activeCategory === cat.id
                    ? 'bg-emerald-600 text-white shadow-sm'
                    : 'bg-slate-100 text-slate-700 hover:bg-emerald-50 hover:text-emerald-700'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Medicines Grid */}
        {filteredMedicines.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-2xl border border-slate-200">
            <p className="text-base font-semibold text-slate-900">No medicines found</p>
            <p className="text-sm text-slate-500 mt-1">
              Try searching with a different name or salt, or order directly on WhatsApp.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredMedicines.map((med) => {
              const badge = getStockBadge(med.stock);
              const qtyInCart = cart[med.id] || 0;
              const isRefill = !!autoRefillIds[med.id];

              return (
                <article
                  key={med.id}
                  className="bg-white rounded-2xl border border-slate-200/90 shadow-sm hover:shadow-md hover:border-emerald-200 transition-all p-5 flex flex-col justify-between"
                >
                  <div>
                    {/* Top Row: Stock & Rx Badge */}
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                      <span
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold border ${badge.className}`}
                      >
                        <span className={`w-1.5 h-1.5 rounded-full ${badge.dot}`}></span>
                        {badge.label}
                      </span>
                      {med.rxRequired && (
                        <span className="px-2 py-0.5 rounded-md bg-blue-50 text-blue-700 text-[10px] font-bold uppercase tracking-wider border border-blue-200">
                          Rx Required
                        </span>
                      )}
                    </div>

                    {/* Medicine Info */}
                    <h2 className="text-lg font-bold text-slate-900">{med.name}</h2>
                    <p className="text-xs font-medium text-emerald-700 mt-0.5">{med.salt}</p>
                    <p className="text-xs text-slate-500 mt-2">
                      {med.brand} • {med.pack}
                    </p>
                  </div>

                  {/* Pricing & Controls */}
                  <div className="mt-5 pt-4 border-t border-slate-100">
                    <div className="flex items-end justify-between gap-3 mb-3">
                      <div>
                        <span className="text-xl font-extrabold text-slate-900">₹{med.price}</span>
                        <span className="ml-2 text-xs text-slate-400 line-through">₹{med.mrp}</span>
                      </div>
                      <span className="text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md">
                        Save ₹{med.mrp - med.price}
                      </span>
                    </div>

                    {med.stock > 0 && (
                      <label className="flex items-center gap-2 text-xs text-slate-600 mb-3 cursor-pointer select-none">
                        <input
                          type="checkbox"
                          checked={isRefill}
                          onChange={() => toggleAutoRefill(med.id)}
                          className="rounded border-slate-300 text-emerald-600 focus:ring-emerald-500"
                        />
                        <span>30-Day Auto-Refill Reminder</span>
                      </label>
                    )}

                    {/* Action Button */}
                    {med.stock === 0 ? (
                      <button
                        type="button"
                        onClick={() => handleNotify(med.id)}
                        disabled={restockNotified[med.id]}
                        className={`w-full py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                          restockNotified[med.id]
                            ? 'bg-slate-100 text-slate-500 cursor-default'
                            : 'bg-slate-900 hover:bg-slate-800 text-white cursor-pointer'
                        }`}
                      >
                        {restockNotified[med.id]
                          ? 'Restock Alert Enabled ✓'
                          : 'Notify When Back in Stock'}
                      </button>
                    ) : qtyInCart === 0 ? (
                      <button
                        type="button"
                        onClick={() => addToCart(med)}
                        className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold shadow-sm transition-colors cursor-pointer"
                      >
                        + Add to Cart
                      </button>
                    ) : (
                      <div className="flex items-center justify-between rounded-xl border border-emerald-200 bg-emerald-50 p-1">
                        <button
                          type="button"
                          onClick={() => decreaseQty(med.id)}
                          className="w-9 h-8 rounded-lg bg-white text-emerald-700 font-bold hover:bg-emerald-100 transition-colors cursor-pointer"
                        >
                          −
                        </button>
                        <span className="text-sm font-bold text-emerald-900">
                          {qtyInCart} in Cart
                        </span>
                        <button
                          type="button"
                          onClick={() => addToCart(med)}
                          disabled={qtyInCart >= med.stock}
                          className="w-9 h-8 rounded-lg bg-emerald-600 text-white font-bold hover:bg-emerald-700 disabled:opacity-40 transition-colors cursor-pointer"
                        >
                          +
                        </button>
                      </div>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>

      {/* Slide-Over Cart Drawer */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-slate-900/50 backdrop-blur-xs">
          <div className="w-full max-w-md bg-white h-full shadow-2xl flex flex-col">
            {/* Drawer Header */}
            <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
              <div>
                <h3 className="text-lg font-bold text-slate-900">Your Order Cart</h3>
                <p className="text-xs text-slate-500">{totalUnits} unit(s) selected</p>
              </div>
              <button
                type="button"
                onClick={() => setIsCartOpen(false)}
                className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 cursor-pointer"
                aria-label="Close Cart"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Cart Items */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {cartItems.length === 0 ? (
                <div className="text-center py-12 text-sm text-slate-500">
                  Aapka cart abhi khaali hai. Stock se medicines add karein.
                </div>
              ) : (
                cartItems.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-start justify-between gap-3 p-3.5 rounded-xl bg-slate-50 border border-slate-200/80"
                  >
                    <div>
                      <h4 className="text-sm font-bold text-slate-900">{item.name}</h4>
                      <p className="text-xs text-slate-500">
                        ₹{item.price} × {item.qty} = ₹{item.price * item.qty}
                      </p>
                      {item.refill && (
                        <span className="inline-block mt-1 px-2 py-0.5 rounded bg-blue-100 text-blue-700 text-[10px] font-bold">
                          30-Day Auto-Refill
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => decreaseQty(item.id)}
                        className="w-7 h-7 rounded-md bg-white border border-slate-300 text-sm font-bold text-slate-700 hover:bg-slate-100 cursor-pointer"
                      >
                        −
                      </button>
                      <span className="w-5 text-center text-xs font-bold">{item.qty}</span>
                      <button
                        type="button"
                        onClick={() => addToCart(item)}
                        disabled={item.qty >= item.stock}
                        className="w-7 h-7 rounded-md bg-emerald-600 text-sm font-bold text-white hover:bg-emerald-700 disabled:opacity-40 cursor-pointer"
                      >
                        +
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Bill Summary & WhatsApp Checkout */}
            <div className="p-6 border-t border-slate-200 bg-slate-50/80 space-y-3">
              <div className="space-y-1.5 text-sm">
                <div className="flex justify-between text-slate-600">
                  <span>Subtotal</span>
                  <span>₹{subtotal}</span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>Est. GST (12%)</span>
                  <span>₹{gstAmount}</span>
                </div>
                {savings > 0 && (
                  <div className="flex justify-between text-emerald-700 font-medium">
                    <span>MRP Savings</span>
                    <span>− ₹{savings}</span>
                  </div>
                )}
                <div className="flex justify-between text-base font-extrabold text-slate-900 pt-2 border-t border-slate-200">
                  <span>Total Payable</span>
                  <span>₹{grandTotal}</span>
                </div>
              </div>

              <a
                href={getWhatsAppOrderUrl()}
                target="_blank"
                rel="noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl bg-[#25D366] hover:bg-[#1ebe5d] text-white text-sm font-bold shadow-sm transition-colors"
              >
                Order on WhatsApp (GST Bill)
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Medicine;
