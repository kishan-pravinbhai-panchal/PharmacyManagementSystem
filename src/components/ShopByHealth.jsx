import React from 'react';

const WHATSAPP_NUMBER = '919876543210'; // Apna real WhatsApp number (country code ke saath)

const healthCategories = [
  {
    id: 'fever-pain',
    name: 'Fever & Pain',
    items: '45+ Items',
    sampleQuery: 'Fever & Pain medicines',
    bg: 'bg-rose-50',
    text: 'text-rose-600',
    border: 'hover:border-rose-300',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
      </svg>
    ),
  },
  {
    id: 'diabetes-care',
    name: 'Diabetes Care',
    items: '60+ Items',
    sampleQuery: 'Diabetes Care medicines',
    bg: 'bg-blue-50',
    text: 'text-blue-600',
    border: 'hover:border-blue-300',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z" />
      </svg>
    ),
  },
  {
    id: 'cardiac-care',
    name: 'Cardiac & BP',
    items: '38+ Items',
    sampleQuery: 'Cardiac & BP medicines',
    bg: 'bg-red-50',
    text: 'text-red-600',
    border: 'hover:border-red-300',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
      </svg>
    ),
  },
  {
    id: 'vitamins',
    name: 'Vitamins & Immunity',
    items: '80+ Items',
    sampleQuery: 'Vitamins & Immunity supplements',
    bg: 'bg-amber-50',
    text: 'text-amber-600',
    border: 'hover:border-amber-300',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z" />
      </svg>
    ),
  },
  {
    id: 'stomach-care',
    name: 'Stomach & Digestion',
    items: '50+ Items',
    sampleQuery: 'Stomach & Digestion medicines',
    bg: 'bg-emerald-50',
    text: 'text-emerald-600',
    border: 'hover:border-emerald-300',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
      </svg>
    ),
  },
  {
    id: 'skin-baby',
    name: 'Skin & Baby Care',
    items: '72+ Items',
    sampleQuery: 'Skin & Baby Care essentials',
    bg: 'bg-purple-50',
    text: 'text-purple-600',
    border: 'hover:border-purple-300',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.182 15.182a4.5 4.5 0 01-6.364 0M21 12a9 9 0 11-18 0 9 9 0 0118 0zM9.75 9.75c0 .414-.168.75-.375.75S9 10.164 9 9.75 9.168 9 9.375 9s.375.336.375.75zm-.375 0h.008v.015h-.008V9.75zm5.625 0c0 .414-.168.75-.375.75s-.375-.336-.375-.75.168-.75.375-.75.375.336.375.75zm-.375 0h.008v.015h-.008V9.75z" />
      </svg>
    ),
  },
];

const getWhatsAppUrl = (categoryName) => {
  const msg = `Namaste AarogyaPlus Pharmacy, mujhe ${categoryName} ki live stock list aur MRP chahiye.`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
};

const ShopByHealthNeed = ({ onSelectCategory }) => {
  const handleCardClick = (categoryId) => {
    if (typeof onSelectCategory === 'function') {
      onSelectCategory(categoryId);
    }
  };

  return (
    <section className="w-full py-12 sm:py-16 bg-slate-50/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <span className="inline-block text-xs font-semibold uppercase tracking-wider text-emerald-600 mb-1">
              Quick Browse
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
              Shop by Health Need
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Select a category to view live in-stock medicines or order directly on WhatsApp.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={getWhatsAppUrl('All Health Categories')}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#25D366] hover:bg-[#1ebe5d] text-white text-xs sm:text-sm font-semibold transition-colors"
            >
              WhatsApp Stock List
            </a>
            <a
              href="#medicines"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-600 hover:text-emerald-700 transition-colors"
            >
              View All Stock
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
              </svg>
            </a>
          </div>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {healthCategories.map((category) => (
            <div
              key={category.id}
              className={`group flex flex-col justify-between p-5 rounded-2xl bg-white border border-slate-200/80 shadow-sm hover:shadow-md ${category.border} transition-all duration-200`}
            >
              <a
                href={`#medicines?category=${category.id}`}
                onClick={() => handleCardClick(category.id)}
                className="flex flex-col items-center text-center"
              >
                <div
                  className={`w-12 h-12 rounded-xl ${category.bg} ${category.text} flex items-center justify-center mb-3 group-hover:scale-110 transition-transform duration-200`}
                >
                  {category.icon}
                </div>
                <h3 className="text-sm font-semibold text-slate-900 group-hover:text-emerald-700 transition-colors">
                  {category.name}
                </h3>
                <span className="text-xs text-slate-500 mt-1">
                  {category.items}
                </span>
              </a>

              <a
                href={getWhatsAppUrl(category.sampleQuery)}
                target="_blank"
                rel="noreferrer"
                className="mt-4 w-full text-center py-1.5 px-2 rounded-lg text-[11px] font-semibold text-[#15803d] bg-emerald-50 hover:bg-[#25D366] hover:text-white transition-colors"
              >
                Order on WhatsApp
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ShopByHealthNeed;
