import React from 'react';

const HomeLicenseCard = ({ onRedirect, href = '/license-details' }) => {
  const handleRedirect = () => {
    if (typeof onRedirect === 'function') {
      onRedirect();
      return;
    }
    window.location.href = href;
  };

  return (
    <section className="w-full py-10 sm:py-12 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto rounded-2xl border border-slate-200 bg-slate-50/70 p-6 sm:p-8 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-emerald-700 bg-emerald-100 px-3 py-1 rounded-full">
                Primary Pharmacy License
              </span>
              <h2 className="mt-3 text-xl sm:text-2xl font-bold text-slate-900">
                License No. RLF20UP2026007474
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                Ramya Medical Store • Form 20 • Valid until 30 Mar 2031
              </p>
            </div>
          </div>

          <div className="mt-6 pt-5 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <p className="text-xs text-slate-500">
              Form 21 aur poori verification details ke liye neeche button par click karein.
            </p>
            <button
              type="button"
              onClick={handleRedirect}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold shadow-sm transition-colors cursor-pointer"
            >
              View License Details
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HomeLicenseCard;
