import React, { useState } from 'react';

const LICENSES = [
  {
    id: 'form-20',
    badge: 'Primary Pharmacy License',
    licenseNumber: 'RLF20UP2026007474',
    status: 'Active & Verified',
    validUntil: '30 Mar 2031',
    pharmacyName: 'Ramya Medical Store',
    holderName: 'Siddhi Pandey',
    licenseType: 'Drugs & Cosmetic License (Form 20)',
    issueDate: '31 Mar 2026',
    expiryDate: '30 Mar 2031',
    lastUpdated: '07 Dec 2026',
    issuingAuthority:
      'Government of Uttar Pradesh, Gorakhpur Division, Food Safety And Drug Administration, Office Of Commissioner, Gorakhpur, Uttar Pradesh - 273001, India',
    address:
      'U.G.F. In Campus of Geeta Multispeciality Hospital, In Front of Late Mithila Prasad Shahi Gate Deoran, (Khasra No-66MI Parsia Miskari), Sonda, Deoria, Tehsil-Deoria Sadar, Uttar Pradesh - 274001',
    scope: 'Retail sale of allopathic drugs other than those specified in Schedules C, C(1), and X.',
  },
  {
    id: 'form-21',
    badge: 'Secondary Pharmacy License',
    licenseNumber: 'RLF21UP2026007463',
    status: 'Active & Verified',
    validUntil: '30 Mar 2031',
    pharmacyName: 'Ramya Medical Store',
    holderName: 'Siddhi Pandey',
    licenseType: 'Drugs & Cosmetic License (Form 21)',
    issueDate: '31 Mar 2026',
    expiryDate: '30 Mar 2031',
    lastUpdated: '07 Dec 2026',
    issuingAuthority:
      'Government of Uttar Pradesh, Gorakhpur Division, Food Safety And Drug Administration, Office Of Commissioner, Gorakhpur, Uttar Pradesh - 273001, India',
    address:
      'U.G.F. In Campus of Geeta Multispeciality Hospital, In Front of Late Mithila Prasad Shahi Gate Deoran, (Khasra No-66MI Parsia Miskari), Sonda, Deoria, Tehsil-Deoria Sadar, Uttar Pradesh - 274001',
    scope: 'Retail sale of drugs specified in Schedules C and C(1), excluding those in Schedule X.',
  },
];

const LicenseDetailsPage = ({ onBack }) => {
  const [copiedId, setCopiedId] = useState('');

  const handleCopy = (id, value) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(value);
      setCopiedId(id);
      setTimeout(() => setCopiedId(''), 1800);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <section id="license-details" className="min-h-screen w-full bg-slate-50 py-10 sm:py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Header Bar */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 pb-8 border-b border-slate-200">
          <div>
            <nav className="flex items-center gap-2 text-xs font-medium text-slate-500 mb-2">
              {onBack ? (
                <button
                  type="button"
                  onClick={onBack}
                  className="hover:text-emerald-600 transition-colors cursor-pointer"
                >
                  Home
                </button>
              ) : (
                <a href="/" className="hover:text-emerald-600 transition-colors">
                  Home
                </a>
              )}
              <span>/</span>
              <span className="text-emerald-700 font-semibold">License Details</span>
            </nav>

            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-semibold mb-3">
              <span className="w-2 h-2 rounded-full bg-emerald-600"></span>
              Verified Pharmacy Compliance Records
            </span>

            <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Pharmacy License Details
            </h1>
            <p className="mt-2 text-sm sm:text-base text-slate-600 max-w-2xl">
              Official Drugs & Cosmetics license information maintained by Ramya Medical Store for
              complete transparency and customer verification.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 print:hidden">
            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-slate-300 text-sm font-semibold text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6.72 13.829c-.24.03-.48.062-.72.096m.72-.096a42.415 42.415 0 0110.56 0m-10.56 0L6.34 18m10.94-4.171c.24.03.48.062.72.096m-.72-.096L17.66 18m0 0l.229 2.523a1.125 1.125 0 01-1.12 1.227H7.231c-.662 0-1.18-.568-1.12-1.227L6.34 18m11.318 0h1.091A2.25 2.25 0 0021 15.75V9.456c0-1.081-.768-2.015-1.837-2.175a48.055 48.055 0 00-1.913-.247M6.34 18H5.25A2.25 2.25 0 013 15.75V9.456c0-1.081.768-2.015 1.837-2.175a48.041 48.041 0 011.913-.247m10.5 0a48.536 48.536 0 00-10.5 0m10.5 0V3.375c0-.621-.504-1.125-1.125-1.125h-8.25c-.621 0-1.125.504-1.125 1.125v3.659M18 10.5h.008v.008H18V10.5zm-3 0h.008v.008H15V10.5z" />
              </svg>
              Print / Save PDF
            </button>

            {onBack ? (
              <button
                type="button"
                onClick={onBack}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                ← Back to Home
              </button>
            ) : (
              <a
                href="/"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold transition-colors"
              >
                ← Back to Home
              </a>
            )}
          </div>
        </div>

        {/* Summary Strip */}
        <div className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-4 rounded-2xl bg-white border border-slate-200/80 shadow-sm">
            <p className="text-xs font-medium text-slate-500">Total Active Licenses</p>
            <p className="mt-1 text-xl font-bold text-slate-900">2 (Form 20 & 21)</p>
          </div>
          <div className="p-4 rounded-2xl bg-white border border-slate-200/80 shadow-sm">
            <p className="text-xs font-medium text-slate-500">License Holder</p>
            <p className="mt-1 text-xl font-bold text-slate-900">Siddhi Pandey</p>
          </div>
          <div className="p-4 rounded-2xl bg-white border border-slate-200/80 shadow-sm">
            <p className="text-xs font-medium text-slate-500">Valid Until</p>
            <p className="mt-1 text-xl font-bold text-emerald-700">30 Mar 2031</p>
          </div>
          <div className="p-4 rounded-2xl bg-white border border-slate-200/80 shadow-sm">
            <p className="text-xs font-medium text-slate-500">Last Updated</p>
            <p className="mt-1 text-xl font-bold text-slate-900">07 Dec 2026</p>
          </div>
        </div>

        {/* Full License Cards */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-6">
          {LICENSES.map((lic) => (
            <article
              key={lic.id}
              className="rounded-2xl bg-white border border-slate-200/90 shadow-sm overflow-hidden flex flex-col"
            >
              {/* Card Header */}
              <div className="px-6 py-5 bg-gradient-to-r from-emerald-600 to-emerald-700 text-white">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <span className="text-[11px] font-bold uppercase tracking-wider bg-white/20 px-2.5 py-1 rounded-full">
                    {lic.badge}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold bg-emerald-950/30 px-2.5 py-1 rounded-full">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-300"></span>
                    {lic.status}
                  </span>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 mt-2">
                  <div>
                    <p className="text-xs text-emerald-100">Pharmacy License Number</p>
                    <h2 className="text-xl sm:text-2xl font-extrabold tracking-wide">
                      {lic.licenseNumber}
                    </h2>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleCopy(lic.id, lic.licenseNumber)}
                    className="print:hidden px-3 py-1.5 rounded-lg bg-white text-emerald-700 hover:bg-emerald-50 text-xs font-bold shadow-sm transition-colors cursor-pointer"
                  >
                    {copiedId === lic.id ? 'Copied!' : 'Copy No.'}
                  </button>
                </div>
              </div>

              {/* Card Body Details */}
              <dl className="p-6 divide-y divide-slate-100 text-sm flex-1">
                <div className="py-3 flex flex-col sm:flex-row sm:justify-between gap-1">
                  <dt className="text-slate-500 font-medium">Name of the Pharmacy</dt>
                  <dd className="text-slate-900 font-semibold sm:text-right">{lic.pharmacyName}</dd>
                </div>
                <div className="py-3 flex flex-col sm:flex-row sm:justify-between gap-1">
                  <dt className="text-slate-500 font-medium">License Holder Name</dt>
                  <dd className="text-slate-900 font-semibold sm:text-right">{lic.holderName}</dd>
                </div>
                <div className="py-3 flex flex-col sm:flex-row sm:justify-between gap-1">
                  <dt className="text-slate-500 font-medium">License Type</dt>
                  <dd className="text-slate-900 font-medium sm:text-right">{lic.licenseType}</dd>
                </div>
                <div className="py-3 grid grid-cols-2 gap-4">
                  <div>
                    <dt className="text-slate-500 font-medium text-xs uppercase tracking-wider">
                      Issue Date
                    </dt>
                    <dd className="text-slate-900 font-semibold mt-0.5">{lic.issueDate}</dd>
                  </div>
                  <div className="sm:text-right">
                    <dt className="text-slate-500 font-medium text-xs uppercase tracking-wider">
                      Expiry / Validity
                    </dt>
                    <dd className="text-emerald-700 font-bold mt-0.5">{lic.expiryDate}</dd>
                  </div>
                </div>
                <div className="py-3">
                  <dt className="text-slate-500 font-medium mb-1">Authorized Scope</dt>
                  <dd className="text-slate-700 leading-relaxed">{lic.scope}</dd>
                </div>
                <div className="py-3">
                  <dt className="text-slate-500 font-medium mb-1">Issuing Authority</dt>
                  <dd className="text-slate-800 leading-relaxed">{lic.issuingAuthority}</dd>
                </div>
                <div className="pt-3">
                  <dt className="text-slate-500 font-medium mb-1">Address of Licensed Premises</dt>
                  <dd className="text-slate-800 leading-relaxed">{lic.address}</dd>
                </div>
              </dl>

              {/* Card Footer */}
              <div className="px-6 py-3 bg-slate-50 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                <span>Last Updated: {lic.lastUpdated}</span>
                <span className="font-semibold text-emerald-700">Valid until {lic.validUntil}</span>
              </div>
            </article>
          ))}
        </div>

        {/* Independent Verification Note */}
        <div className="mt-8 rounded-2xl bg-white border border-slate-200 p-6 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
              </svg>
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900">Independent License Verification</h3>
              <p className="text-xs sm:text-sm text-slate-600 mt-0.5 leading-relaxed">
                To verify these licenses independently, you may contact the Food Safety And Drug
                Administration (Gorakhpur Division, UP) or reach out to the pharmacy directly.
              </p>
            </div>
          </div>

          <a
            href="#contact"
            className="print:hidden shrink-0 inline-flex items-center justify-center px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold transition-colors"
          >
            Contact Pharmacy
          </a>
        </div>

      </div>
    </section>
  );
};

export default LicenseDetailsPage;
