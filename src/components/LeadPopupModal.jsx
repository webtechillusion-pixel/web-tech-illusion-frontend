import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { FiX, FiCheck } from 'react-icons/fi';
import { buildApiUrl } from '../config/api';

const REQUIREMENT_OPTIONS = [
  'Website Design & Development',
  'E-Commerce Store',
  'Mobile App Development',
  'Digital Marketing & SEO',
  'Custom Software / CRM',
  'Other Requirement'
];

const COUNTRY_CODES = [
  { code: '+91', label: 'IN +91' },
  { code: '+1', label: 'US +1' },
  { code: '+44', label: 'UK +44' },
  { code: '+971', label: 'UAE +971' },
  { code: '+966', label: 'SA +966' },
  { code: '+61', label: 'AU +61' },
  { code: '+65', label: 'SG +65' },
  { code: '+49', label: 'DE +49' },
  { code: '+33', label: 'FR +33' },
  { code: '+974', label: 'QA +974' },
  { code: 'other', label: 'Other' }
];

const LeadPopupModal = () => {
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const [countryCode, setCountryCode] = useState('+91');
  const [customCountryCode, setCustomCountryCode] = useState('');

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    whatsapp: '',
    requirement: 'Website Design & Development',
    note: ''
  });

  const [submittedPhone, setSubmittedPhone] = useState('');

  const isAdminRoute = location.pathname.startsWith('/dashboard');

  useEffect(() => {
    if (isAdminRoute) return;
    if (sessionStorage.getItem('lead_popup_submitted')) return;

    const timer = setTimeout(() => {
      setIsOpen(true);
    }, 800);

    return () => clearTimeout(timer);
  }, [isAdminRoute]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) handleClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  const handleClose = () => {
    setIsOpen(false);
    sessionStorage.setItem('lead_popup_closed', 'true');
  };

  const handleOpen = () => {
    setError('');
    setIsOpen(true);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    const rawDigits = formData.whatsapp.replace(/\D/g, '');
    if (!rawDigits || rawDigits.length < 6 || rawDigits.length > 15) {
      setError('Please enter a valid WhatsApp or phone number.');
      return;
    }

    if (countryCode === 'other' && !customCountryCode.trim()) {
      setError('Please enter your country code.');
      return;
    }

    const activeCode =
      countryCode === 'other'
        ? customCountryCode.startsWith('+')
          ? customCountryCode.trim()
          : `+${customCountryCode.trim()}`
        : countryCode;

    const fullPhoneNumber = `${activeCode} ${rawDigits}`;
    setSubmittedPhone(fullPhoneNumber);
    setLoading(true);

    try {
      const response = await fetch(buildApiUrl('api/contact'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name.trim(),
          email: formData.email.trim(),
          phone: fullPhoneNumber,
          whatsapp: fullPhoneNumber,
          requirement: formData.requirement,
          projectType: formData.requirement,
          message: formData.note ? `${formData.requirement} - ${formData.note}` : formData.requirement,
          source: 'Website Popup'
        })
      });

      const data = await response.json();
      if (!response.ok || !data.success) {
        throw new Error(data.message || 'Unable to submit. Please try again.');
      }

      setSubmitted(true);
      sessionStorage.setItem('lead_popup_submitted', 'true');
    } catch (err) {
      setError(err.message || 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (isAdminRoute) return null;

  return (
    <>
      {!isOpen && (
        <button
          onClick={handleOpen}
          aria-label="Quick Inquiry"
          className="fixed bottom-6 left-6 z-40 bg-[#090d16] hover:bg-[#1e293b] text-white px-4 py-2.5 rounded-full shadow-lg border border-white/10 text-xs font-semibold tracking-wide transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
        >
          Quick Inquiry
        </button>
      )}

      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/50 backdrop-blur-xs animate-fadeIn"
          onClick={handleClose}
        >
          <div
            className="relative w-full max-w-md bg-white rounded-2xl shadow-2xl border border-slate-200 p-6 sm:p-7"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={handleClose}
              className="absolute top-4 right-4 w-8 h-8 rounded-full text-slate-400 hover:text-slate-800 hover:bg-slate-100 flex items-center justify-center transition-colors cursor-pointer"
              aria-label="Close"
            >
              <FiX className="w-4 h-4" />
            </button>

            {submitted ? (
              <div className="text-center py-6">
                <div className="w-12 h-12 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto mb-4 border border-emerald-200">
                  <FiCheck className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-1.5">Thank you, {formData.name}</h3>
                <p className="text-sm text-slate-500 mb-6 leading-relaxed">
                  We have received your requirement. Our team will reach out to you on{' '}
                  <span className="font-medium text-slate-800">{submittedPhone}</span> shortly.
                </p>
                <div className="flex items-center justify-center gap-3">
                  <a
                    href={`https://wa.me/917379118083?text=${encodeURIComponent(
                      `Hi WebTech Illusion, I submitted a query for ${formData.requirement}. My name is ${formData.name}.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold transition-colors"
                  >
                    Message on WhatsApp
                  </a>
                  <button
                    onClick={handleClose}
                    className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition-colors cursor-pointer"
                  >
                    Close
                  </button>
                </div>
              </div>
            ) : (
              <>
                <div className="mb-5 pr-6">
                  <h2 className="text-xl font-bold text-slate-900">Get in Touch</h2>
                  <p className="text-xs text-slate-500 mt-1">
                    Share your requirement and we will connect with you shortly.
                  </p>
                </div>

                {error && (
                  <div className="mb-4 px-3 py-2.5 rounded-lg bg-red-50 border border-red-200 text-red-600 text-xs">
                    {error}
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-3.5">
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">
                      Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      placeholder="Your full name"
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-200 rounded-xl focus:outline-none focus:border-slate-900 transition-colors text-slate-900 placeholder:text-slate-400"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">
                      Email <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      placeholder="you@company.com"
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-200 rounded-xl focus:outline-none focus:border-slate-900 transition-colors text-slate-900 placeholder:text-slate-400"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">
                      WhatsApp Number <span className="text-red-500">*</span>
                    </label>
                    <div className="flex rounded-xl border border-slate-200 bg-white focus-within:border-slate-900 transition-colors overflow-hidden">
                      {countryCode !== 'other' ? (
                        <select
                          value={countryCode}
                          onChange={(e) => setCountryCode(e.target.value)}
                          aria-label="Country Code"
                          className="bg-slate-50 border-r border-slate-200 text-slate-700 text-xs font-medium px-2.5 py-2.5 focus:outline-none cursor-pointer shrink-0"
                        >
                          {COUNTRY_CODES.map((c) => (
                            <option key={c.code} value={c.code}>
                              {c.label}
                            </option>
                          ))}
                        </select>
                      ) : (
                        <div className="flex items-center bg-slate-50 border-r border-slate-200 px-2 shrink-0">
                          <span className="text-xs text-slate-500 mr-0.5">+</span>
                          <input
                            type="text"
                            value={customCountryCode}
                            onChange={(e) => setCustomCountryCode(e.target.value.replace(/\D/g, ''))}
                            placeholder="Code"
                            maxLength="4"
                            className="w-11 text-xs font-medium py-2 bg-transparent focus:outline-none text-slate-800"
                            autoFocus
                          />
                          <button
                            type="button"
                            onClick={() => {
                              setCountryCode('+91');
                              setCustomCountryCode('');
                            }}
                            className="text-[11px] text-slate-400 hover:text-slate-700 ml-1 cursor-pointer"
                            title="Back to list"
                          >
                            ×
                          </button>
                        </div>
                      )}

                      <input
                        type="tel"
                        name="whatsapp"
                        value={formData.whatsapp}
                        onChange={(e) => {
                          const val = e.target.value.replace(/[^\d\s-]/g, '');
                          setFormData((prev) => ({ ...prev, whatsapp: val }));
                        }}
                        required
                        placeholder="Phone / WhatsApp number"
                        className="w-full px-3 py-2.5 text-sm bg-transparent focus:outline-none text-slate-900 placeholder:text-slate-400"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">
                      Requirement <span className="text-red-500">*</span>
                    </label>
                    <select
                      name="requirement"
                      value={formData.requirement}
                      onChange={handleChange}
                      required
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-200 rounded-xl focus:outline-none focus:border-slate-900 transition-colors text-slate-900 cursor-pointer"
                    >
                      {REQUIREMENT_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-500 mb-1">
                      Details (Optional)
                    </label>
                    <textarea
                      name="note"
                      rows="2"
                      value={formData.note}
                      onChange={handleChange}
                      placeholder="Brief message about your project..."
                      className="w-full px-3.5 py-2 text-sm bg-white border border-slate-200 rounded-xl focus:outline-none focus:border-slate-900 transition-colors text-slate-900 placeholder:text-slate-400 resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-2.5 px-4 rounded-xl bg-[#090d16] hover:bg-[#1e293b] text-white font-semibold text-sm transition-colors disabled:opacity-60 cursor-pointer mt-1"
                  >
                    {loading ? 'Sending...' : 'Send Inquiry'}
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
};

export default LeadPopupModal;
