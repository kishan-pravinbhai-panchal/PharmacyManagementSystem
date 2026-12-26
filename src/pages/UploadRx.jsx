import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const WHATSAPP_NUMBER = '919876543210'; // Apna real WhatsApp number (country code ke saath)
const MAX_FILE_SIZE_MB = 5;

const UploadRx = () => {
  const [file, setFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState('');
  const [error, setError] = useState('');
  const [submittedOrder, setSubmittedOrder] = useState(null);

  const [formData, setFormData] = useState({
    patientName: '',
    phone: '',
    age: '',
    doctorName: '',
    deliveryMode: 'Home Delivery',
    deliverySlot: 'Express (2–4 Hours)',
    houseAddress: '',
    landmark: '',
    city: '',
    state: 'Uttar Pradesh',
    pincode: '',
    autoRefill: false,
    notes: '',
  });

  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  const handleFileChange = (e) => {
    const selected = e.target.files?.[0];
    setError('');

    if (!selected) return;

    const allowedTypes = ['image/jpeg', 'image/png', 'image/webp', 'application/pdf'];
    if (!allowedTypes.includes(selected.type)) {
      setError('Sirf JPG, PNG, WEBP ya PDF file upload karein.');
      return;
    }

    if (selected.size > MAX_FILE_SIZE_MB * 1024 * 1024) {
      setError(`File size ${MAX_FILE_SIZE_MB}MB se kam hona chahiye.`);
      return;
    }

    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setFile(selected);
    setPreviewUrl(selected.type.startsWith('image/') ? URL.createObjectURL(selected) : '');
  };

  const handleRemoveFile = () => {
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setFile(null);
    setPreviewUrl('');
    setError('');
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const buildWhatsAppMessage = (rxId) => {
    const lines = [
      `Namaste Ramya Medical Store, naya Rx Delivery Request:`,
      `Rx ID: ${rxId}`,
      `Patient: ${formData.patientName} (${formData.age ? `${formData.age} yrs, ` : ''}${formData.phone})`,
      formData.doctorName ? `Doctor: ${formData.doctorName}` : '',
      `Mode: ${formData.deliveryMode} | Slot: ${formData.deliverySlot}`,
      formData.deliveryMode === 'Home Delivery'
        ? `Address: ${formData.houseAddress}, ${formData.landmark ? `${formData.landmark}, ` : ''}${formData.city}, ${formData.state} - ${formData.pincode}`
        : 'Pickup: Pharmacy Counter (Geeta Multispeciality Hospital Campus)',
      `Prescription File: ${file ? file.name : 'Not attached'}`,
      formData.autoRefill ? 'Auto-Refill: Enabled (30 Days)' : '',
      formData.notes ? `Notes: ${formData.notes}` : '',
      '',
      'Kripya Rx verify karke stock aur GST bill share karein. (Prescription image is chat mein attach kar raha/rahi hoon.)',
    ]
      .filter(Boolean)
      .join('\n');

    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines)}`;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!file) {
      setError('Please prescription ki photo ya PDF upload karein.');
      return;
    }

    const rxId = `RX-${Math.floor(100000 + Math.random() * 900000)}`;
    setSubmittedOrder({
      rxId,
      fileName: file.name,
      waUrl: buildWhatsAppMessage(rxId),
    });
  };

  return (
    <section id="upload-rx" className="min-h-screen w-full bg-slate-50/70 py-10 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="max-w-3xl mb-10">
          <nav className="flex items-center gap-2 text-xs font-medium text-slate-500 mb-2">
            <Link to="/" className="hover:text-emerald-600 transition-colors">
              Home
            </Link>
            <span>/</span>
            <span className="text-emerald-700 font-semibold">Upload Rx</span>
          </nav>
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-semibold mb-3">
            <span className="w-2 h-2 rounded-full bg-emerald-600"></span>
            Pharmacist Verified Prescription Delivery
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Upload Prescription &amp; Delivery Details
          </h1>
          <p className="mt-2 text-sm sm:text-base text-slate-600 leading-relaxed">
            Apni prescription upload karein aur delivery address fill karein. Hamari registered
            pharmacist team stock verify karke GST bill ke saath dispatch confirm karegi.
          </p>
        </div>

        {submittedOrder && (
          <div className="mb-8 p-6 rounded-2xl bg-emerald-50 border border-emerald-200 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">
                Request Ready for Dispatch
              </span>
              <h2 className="text-xl font-extrabold text-slate-900 mt-0.5">
                Rx Token: {submittedOrder.rxId}
              </h2>
              <p className="text-sm text-slate-700 mt-1">
                File: <span className="font-semibold">{submittedOrder.fileName}</span> • Final
                confirmation ke liye WhatsApp par summary bhejein aur Rx photo attach karein.
              </p>
            </div>
            <a
              href={submittedOrder.waUrl}
              target="_blank"
              rel="noreferrer"
              className="shrink-0 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#25D366] hover:bg-[#1ebe5d] text-white text-sm font-bold shadow-sm transition-colors"
            >
              Confirm on WhatsApp
            </a>
          </div>
        )}

        <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Column: Prescription Upload */}
          <div className="lg:col-span-5 space-y-5">
            <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-6">
              <h2 className="text-lg font-bold text-slate-900">1. Upload Prescription</h2>
              <p className="text-xs text-slate-500 mt-1">
                Clear photo ya PDF (JPG, PNG, WEBP, PDF • Max {MAX_FILE_SIZE_MB}MB).
              </p>

              <label
                htmlFor="rx-file-input"
                className="mt-4 flex flex-col items-center justify-center border-2 border-dashed border-emerald-200 hover:border-emerald-400 bg-emerald-50/40 rounded-2xl p-6 text-center cursor-pointer transition-colors"
              >
                <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center mb-3">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5" />
                  </svg>
                </div>
                <span className="text-sm font-semibold text-slate-900">
                  Click to choose prescription file
                </span>
                <span className="text-xs text-slate-500 mt-1">
                  Doctor stamp, date aur patient name visible hona chahiye
                </span>
                <input
                  id="rx-file-input"
                  type="file"
                  accept=".jpg,.jpeg,.png,.webp,.pdf"
                  onChange={handleFileChange}
                  className="hidden"
                />
              </label>

              {error && (
                <p className="mt-3 text-xs font-semibold text-rose-600 bg-rose-50 border border-rose-200 rounded-xl px-3.5 py-2.5">
                  {error}
                </p>
              )}

              {file && (
                <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-3.5">
                  {previewUrl ? (
                    <img
                      src={previewUrl}
                      alt="Uploaded prescription preview"
                      className="w-full h-52 object-contain rounded-lg bg-white border border-slate-200 mb-3"
                    />
                  ) : (
                    <div className="p-4 rounded-lg bg-white border border-slate-200 mb-3 text-xs font-semibold text-slate-700">
                      PDF Attached: {file.name}
                    </div>
                  )}
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <div className="truncate">
                      <p className="font-bold text-slate-900 truncate">{file.name}</p>
                      <p className="text-slate-500">
                        {(file.size / (1024 * 1024)).toFixed(2)} MB
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={handleRemoveFile}
                      className="px-3 py-1.5 rounded-lg bg-rose-50 text-rose-700 font-semibold hover:bg-rose-100 cursor-pointer shrink-0"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Rx Checklist */}
            <div className="bg-slate-900 text-white rounded-2xl p-6 shadow-sm">
              <h3 className="text-sm font-bold uppercase tracking-wider text-emerald-400">
                Verification Checklist
              </h3>
              <ul className="mt-3 space-y-2 text-xs sm:text-sm text-slate-300">
                <li>• Doctor ka naam aur signature / stamp saaf dikhe</li>
                <li>• Patient ka naam aur prescription date valid ho</li>
                <li>• Cold-chain medicines ke liye delivery slot confirm karein</li>
              </ul>
            </div>
          </div>

          {/* Right Column: Patient & Delivery Address */}
          <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200/90 shadow-sm p-6 sm:p-8 space-y-6">
            <div>
              <h2 className="text-lg font-bold text-slate-900">2. Patient &amp; Delivery Details</h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Sahi address aur phone number dein taaki delivery partner easily reach kar sake.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Patient Full Name *
                </label>
                <input
                  type="text"
                  required
                  name="patientName"
                  value={formData.patientName}
                  onChange={handleChange}
                  placeholder="e.g. Sunita Devi"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Age
                </label>
                <input
                  type="number"
                  min="1"
                  max="120"
                  name="age"
                  value={formData.age}
                  onChange={handleChange}
                  placeholder="45"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Mobile / WhatsApp Number *
                </label>
                <input
                  type="tel"
                  required
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+91 98765 43210"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Prescribing Doctor (Optional)
                </label>
                <input
                  type="text"
                  name="doctorName"
                  value={formData.doctorName}
                  onChange={handleChange}
                  placeholder="Dr. Sharma"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Fulfillment Mode
                </label>
                <select
                  name="deliveryMode"
                  value={formData.deliveryMode}
                  onChange={handleChange}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                >
                  <option value="Home Delivery">Home Delivery</option>
                  <option value="Store Pickup">Store Pickup (Hospital Campus)</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Preferred Delivery Slot
                </label>
                <select
                  name="deliverySlot"
                  value={formData.deliverySlot}
                  onChange={handleChange}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                >
                  <option value="Express (2–4 Hours)">Express (2–4 Hours)</option>
                  <option value="Same Day Evening">Same Day Evening</option>
                  <option value="Next Morning (8 AM – 11 AM)">Next Morning (8 AM – 11 AM)</option>
                </select>
              </div>
            </div>

            {formData.deliveryMode === 'Home Delivery' && (
              <div className="space-y-4 pt-1">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    House / Flat / Street Address *
                  </label>
                  <input
                    type="text"
                    required
                    name="houseAddress"
                    value={formData.houseAddress}
                    onChange={handleChange}
                    placeholder="House No., Colony, Road Name"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Landmark
                    </label>
                    <input
                      type="text"
                      name="landmark"
                      value={formData.landmark}
                      onChange={handleChange}
                      placeholder="Near Gate / Mandir"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      City / District *
                    </label>
                    <input
                      type="text"
                      required
                      name="city"
                      value={formData.city}
                      onChange={handleChange}
                      placeholder="Deoria"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Pincode *
                    </label>
                    <input
                      type="text"
                      required
                      pattern="[0-9]{6}"
                      name="pincode"
                      value={formData.pincode}
                      onChange={handleChange}
                      placeholder="274001"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>
                </div>
              </div>
            )}

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Special Instructions / Generic Substitute Preference
              </label>
              <textarea
                rows="3"
                name="notes"
                value={formData.notes}
                onChange={handleChange}
                placeholder="e.g. Sirf exact brand chahiye ya call karke delivery karein..."
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <label className="flex items-center gap-2.5 text-sm text-slate-700 cursor-pointer select-none">
              <input
                type="checkbox"
                name="autoRefill"
                checked={formData.autoRefill}
                onChange={handleChange}
                className="rounded border-slate-300 text-emerald-600 focus:ring-emerald-500"
              />
              <span>Enable 30-Day Auto-Refill Reminder for chronic medicines</span>
            </label>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <button
                type="submit"
                className="px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold shadow-sm transition-colors cursor-pointer"
              >
                Submit Rx &amp; Generate Token
              </button>
              <Link
                to="/medicines"
                className="px-5 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-sm font-semibold transition-colors"
              >
                Browse Stock Instead
              </Link>
            </div>
          </div>
        </form>

      </div>
    </section>
  );
};

export default UploadRx;
