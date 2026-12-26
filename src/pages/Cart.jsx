import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';

const WHATSAPP_NUMBER = '919876543210'; // Apna real WhatsApp number (country code ke saath)

const INITIAL_CART_ITEMS = [
  {
    id: 1,
    name: 'Dolo 650 Tablet',
    salt: 'Paracetamol (650mg)',
    brand: 'Micro Labs',
    pack: 'Strip of 15 Tablets',
    mrp: 34,
    price: 30,
    stock: 48,
    qty: 2,
    rxRequired: false,
    autoRefill: false,
  },
  {
    id: 2,
    name: 'Pan-D Capsule PR',
    salt: 'Pantoprazole (40mg) + Domperidone (30mg)',
    brand: 'Alkem Laboratories',
    pack: 'Strip of 15 Capsules',
    mrp: 215,
    price: 192,
    stock: 22,
    qty: 1,
    rxRequired: true,
    autoRefill: true,
  },
  {
    id: 3,
    name: 'Glycomet-GP 1 Tablet',
    salt: 'Glimepiride (1mg) + Metformin (500mg)',
    brand: 'USV Ltd',
    pack: 'Strip of 15 Tablets',
    mrp: 155,
    price: 138,
    stock: 6,
    qty: 1,
    rxRequired: true,
    autoRefill: true,
  },
];

const Cart = () => {
  const [items, setItems] = useState(INITIAL_CART_ITEMS);
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [deliveryMode, setDeliveryMode] = useState('Home Delivery');

  const updateQty = (id, delta) => {
    setItems((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;
        const nextQty = item.qty + delta;
        if (nextQty < 1 || nextQty > item.stock) return item;
        return { ...item, qty: nextQty };
      })
    );
  };

  const toggleAutoRefill = (id) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, autoRefill: !item.autoRefill } : item
      )
    );
  };

  const removeItem = (id) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  const clearCart = () => {
    setItems([]);
  };

  const summary = useMemo(() => {
    const totalUnits = items.reduce((sum, item) => sum + item.qty, 0);
    const mrpTotal = items.reduce((sum, item) => sum + item.mrp * item.qty, 0);
    const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);
    const savings = mrpTotal - subtotal;
    const gstAmount = Math.round(subtotal * 0.12);
    const deliveryFee =
      deliveryMode === 'Store Pickup' || subtotal === 0 || subtotal >= 500
        ? 0
        : 30;
    const grandTotal = subtotal + gstAmount + deliveryFee;
    const hasRxItem = items.some((item) => item.rxRequired);

    return {
      totalUnits,
      mrpTotal,
      subtotal,
      savings,
      gstAmount,
      deliveryFee,
      grandTotal,
      hasRxItem,
    };
  }, [items, deliveryMode]);

  const getWhatsAppOrderUrl = () => {
    const itemLines = items.map(
      (item, idx) =>
        `${idx + 1}. ${item.name} x${item.qty} = ₹${item.price * item.qty}${
          item.autoRefill ? ' [30-Day Auto-Refill]' : ''
        }${item.rxRequired ? ' [Rx]' : ''}`
    );

    const message = [
      'Namaste Ramya Medical Store, mera Cart Order:',
      '',
      ...itemLines,
      '',
      `Subtotal: ₹${summary.subtotal}`,
      `Est. GST (12%): ₹${summary.gstAmount}`,
      `Delivery (${deliveryMode}): ${
        summary.deliveryFee === 0 ? 'FREE' : `₹${summary.deliveryFee}`
      }`,
      `Total Payable: ₹${summary.grandTotal}`,
      summary.savings > 0 ? `(Total MRP Savings: ₹${summary.savings})` : '',
      '',
      customerName ? `Name: ${customerName}` : '',
      phone ? `Phone: ${phone}` : '',
      deliveryMode === 'Home Delivery' && address ? `Address: ${address}` : '',
      '',
      'Kripya stock confirm karein aur GST bill share karein.',
    ]
      .filter(Boolean)
      .join('\n');

    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  };

  return (
    <section id="cart" className="min-h-screen w-full bg-slate-50/70 py-10 sm:py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <nav className="flex items-center gap-2 text-xs font-medium text-slate-500 mb-2">
              <Link to="/" className="hover:text-emerald-600 transition-colors">
                Home
              </Link>
              <span>/</span>
              <Link to="/medicines" className="hover:text-emerald-600 transition-colors">
                Medicines
              </Link>
              <span>/</span>
              <span className="text-emerald-700 font-semibold">Cart</span>
            </nav>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Your Order Cart
            </h1>
            <p className="text-sm text-slate-600 mt-1">
              {items.length > 0
                ? `${summary.totalUnits} unit(s) across ${items.length} medicine(s)`
                : 'Aapka cart abhi khaali hai.'}
            </p>
          </div>

          {items.length > 0 && (
            <button
              type="button"
              onClick={clearCart}
              className="self-start sm:self-auto px-4 py-2 rounded-xl border border-rose-200 bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
            >
              Clear Cart
            </button>
          )}
        </div>

        {/* Empty State */}
        {items.length === 0 ? (
          <div className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-10 sm:p-16 text-center max-w-2xl mx-auto">
            <div className="w-16 h-16 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2 9h14l-2-9m-7 9v-2m4 2v-2" />
              </svg>
            </div>
            <h2 className="text-xl font-bold text-slate-900">Your Cart is Empty</h2>
            <p className="text-sm text-slate-500 mt-2">
              Live stock se apni medicines add karein ya seedha prescription upload karke order
              karein.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <Link
                to="/medicines"
                className="px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold shadow-sm transition-colors"
              >
                Browse Medicines
              </Link>
              <Link
                to="/upload-rx"
                className="px-6 py-2.5 rounded-xl bg-white hover:bg-emerald-50 text-emerald-700 border border-emerald-200 text-sm font-semibold transition-colors"
              >
                Upload Prescription (Rx)
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">

            {/* Left Column: Cart Items */}
            <div className="lg:col-span-8 space-y-4">
              {summary.hasRxItem && (
                <div className="p-4 rounded-2xl bg-blue-50 border border-blue-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="text-xs sm:text-sm text-blue-900">
                    <p className="font-bold">Prescription (Rx) Required</p>
                    <p className="text-blue-700 mt-0.5">
                      Aapke cart mein Rx medicines hain. Delivery ke liye prescription upload
                      karein.
                    </p>
                  </div>
                  <Link
                    to="/upload-rx"
                    className="shrink-0 inline-flex items-center justify-center px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition-colors"
                  >
                    Upload Rx →
                  </Link>
                </div>
              )}

              {items.map((item) => (
                <article
                  key={item.id}
                  className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 mb-1.5">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md">
                        In Stock ({item.stock})
                      </span>
                      {item.rxRequired && (
                        <span className="text-[10px] font-bold uppercase tracking-wider text-blue-700 bg-blue-50 border border-blue-200 px-2 py-0.5 rounded-md">
                          Rx Required
                        </span>
                      )}
                    </div>

                    <h2 className="text-base sm:text-lg font-bold text-slate-900 truncate">
                      {item.name}
                    </h2>
                    <p className="text-xs font-medium text-emerald-700 mt-0.5">{item.salt}</p>
                    <p className="text-xs text-slate-500 mt-1">
                      {item.brand} • {item.pack}
                    </p>

                    <label className="mt-3 inline-flex items-center gap-2 text-xs text-slate-600 cursor-pointer select-none">
                      <input
                        type="checkbox"
                        checked={item.autoRefill}
                        onChange={() => toggleAutoRefill(item.id)}
                        className="rounded border-slate-300 text-emerald-600 focus:ring-emerald-500"
                      />
                      <span>30-Day Auto-Refill Reminder</span>
                    </label>
                  </div>

                  {/* Right Side: Price, Qty, Remove */}
                  <div className="flex sm:flex-col items-center sm:items-end justify-between gap-3 pt-3 sm:pt-0 border-t sm:border-t-0 border-slate-100">
                    <div className="text-left sm:text-right">
                      <p className="text-lg font-extrabold text-slate-900">
                        ₹{item.price * item.qty}
                      </p>
                      <p className="text-xs text-slate-400">
                        <span className="line-through">₹{item.mrp * item.qty}</span>
                        <span className="ml-1.5 text-emerald-700 font-semibold">
                          ₹{item.price}/unit
                        </span>
                      </p>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="inline-flex items-center rounded-xl border border-emerald-200 bg-emerald-50 p-1">
                        <button
                          type="button"
                          onClick={() => updateQty(item.id, -1)}
                          disabled={item.qty <= 1}
                          className="w-7 h-7 rounded-lg bg-white text-emerald-700 font-bold hover:bg-emerald-100 disabled:opacity-40 cursor-pointer"
                        >
                          −
                        </button>
                        <span className="w-7 text-center text-xs font-bold text-emerald-900">
                          {item.qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQty(item.id, 1)}
                          disabled={item.qty >= item.stock}
                          className="w-7 h-7 rounded-lg bg-emerald-600 text-white font-bold hover:bg-emerald-700 disabled:opacity-40 cursor-pointer"
                        >
                          +
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => removeItem(item.id)}
                        aria-label={`Remove ${item.name}`}
                        className="p-2 rounded-lg text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" />
                        </svg>
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {/* Right Column: Bill Summary & Delivery Info */}
            <aside className="lg:col-span-4 space-y-5">
              <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-6 space-y-4">
                <h2 className="text-lg font-bold text-slate-900">Delivery Details</h2>

                <div className="grid grid-cols-2 gap-2 p-1 rounded-xl bg-slate-100">
                  {['Home Delivery', 'Store Pickup'].map((mode) => (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => setDeliveryMode(mode)}
                      className={`py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                        deliveryMode === mode
                          ? 'bg-white text-emerald-700 shadow-sm'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {mode}
                    </button>
                  ))}
                </div>

                <div className="space-y-3">
                  <input
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Full Name (optional)"
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Mobile / WhatsApp (optional)"
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                  {deliveryMode === 'Home Delivery' && (
                    <textarea
                      rows="2"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="Delivery Address & Pincode"
                      className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                  )}
                </div>
              </div>

              {/* Bill Summary Card */}
              <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-6 space-y-4">
                <h2 className="text-lg font-bold text-slate-900">Bill Summary</h2>

                <div className="space-y-2 text-sm">
                  <div className="flex justify-between text-slate-600">
                    <span>MRP Total</span>
                    <span>₹{summary.mrpTotal}</span>
                  </div>
                  <div className="flex justify-between text-slate-600">
                    <span>Item Subtotal</span>
                    <span>₹{summary.subtotal}</span>
                  </div>
                  <div className="flex justify-between text-slate-600">
                    <span>Est. GST (12%)</span>
                    <span>₹{summary.gstAmount}</span>
                  </div>
                  <div className="flex justify-between text-slate-600">
                    <span>Delivery ({deliveryMode})</span>
                    <span className={summary.deliveryFee === 0 ? 'text-emerald-700 font-semibold' : ''}>
                      {summary.deliveryFee === 0 ? 'FREE' : `₹${summary.deliveryFee}`}
                    </span>
                  </div>
                  {summary.savings > 0 && (
                    <div className="flex justify-between text-emerald-700 font-semibold">
                      <span>MRP Savings</span>
                      <span>− ₹{summary.savings}</span>
                    </div>
                  )}
                  <div className="pt-3 border-t border-slate-200 flex justify-between text-base font-extrabold text-slate-900">
                    <span>Total Payable</span>
                    <span>₹{summary.grandTotal}</span>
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

                <Link
                  to="/medicines"
                  className="block w-full text-center py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold transition-colors"
                >
                  + Add More Medicines
                </Link>
              </div>
            </aside>

          </div>
        )}

      </div>
    </section>
  );
};

export default Cart;
