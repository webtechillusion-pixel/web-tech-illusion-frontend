import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import {
  FiX,
  FiUser,
  FiMail,
  FiCheckCircle,
  FiArrowRight,
  FiShield,
  FiClock,
  FiZap,
  FiStar
} from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';
import { buildApiUrl } from '../config/api';

const REQUIREMENT_OPTIONS = [
  'Website Design & Development',
  'E-Commerce Online Store',
  'Mobile App Development (Android / iOS)',
  'Digital Marketing & Google Ads / SEO',
  'Custom Web Application / CRM',
  'UI/UX Design & Branding',
  'Other Tech Requirement'
];

const QUICK_TAGS = ['Website', 'E-Commerce', 'Mobile App', 'SEO / Ads'];

const COUNTRY_CODES = [
  { code: '+91', flag: '🇮🇳', name: 'India' },
  { code: '+1', flag: '🇺🇸', name: 'USA / Canada' },
  { code: '+44', flag: '🇬🇧', name: 'UK' },
  { code: '+971', flag: '🇦🇪', name: 'UAE' },
  { code: '+966', flag: '🇸🇦', name: 'Saudi Arabia' },
  { code: '+61', flag: '🇦🇺', name: 'Australia' },
  { code: '+65', flag: '🇸🇬', name: 'Singapore' },
  { code: '+49', flag: '🇩🇪', name: 'Germany' },
  { code: '+33', flag: '🇫🇷', name: 'France' },
  { code: '+974', flag: '🇶🇦', name: 'Qatar' },
  { code: '+968', flag: '🇴🇲', name: 'Oman' },
  { code: '+965', flag: '🇰🇼', name: 'Kuwait' },
  { code: '+60', flag: '🇲🇾', name: 'Malaysia' },
  { code: '+27', flag: '🇿🇦', name: 'South Africa' },
  { code: '+64', flag: '🇳🇿', name: 'New Zealand' },
  { code: '+31', flag: '🇳🇱', name: 'Netherlands' },
  { code: '+41', flag: '🇨🇭', name: 'Switzerland' },
  { code: '+39', flag: '🇮🇹', name: 'Italy' },
  { code: '+34', flag: '🇪🇸', name: 'Spain' },
  { code: '+81', flag: '🇯🇵', name: 'Japan' },
  { code: '+880', flag: '🇧🇩', name: 'Bangladesh' },
  { code: '+977', flag: '🇳🇵', name: 'Nepal' },
  { code: '+94', flag: '🇱🇰', name: 'Sri Lanka' },
  { code: 'other', flag: '🌐', name: 'Other (+)' }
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

  // Do not show on admin panel
  const isAdminRoute = location.pathname.startsWith('/dashboard');

  useEffect(() => {
    if (isAdminRoute) return;

    // Check if already submitted in this session
    const hasSubmitted = sessionStorage.getItem('lead_popup_submitted');
    if (hasSubmitted) return;

    // Open automatically when website loads after a gentle 700ms delay
    const timer = setTimeout(() => {
      setIsOpen(true);
    }, 700);

    return () => clearTimeout(timer);
  }, [isAdminRoute]);

  // Handle ESC key press
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        handleClose();
      }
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

    // Clean phone number digits
    const rawDigits = formData.whatsapp.replace(/\D/g, '');
    if (!rawDigits || rawDigits.length < 6 || rawDigits.length > 15) {
      setError('Please provide a valid phone/WhatsApp number (6 to 15 digits)');
      return;
    }

    if (countryCode === 'other' && !customCountryCode.trim()) {
      setError('Please enter your country code (e.g. 1, 44, 971)');
      return;
    }

    const activeCode = countryCode === 'other'
      ? (customCountryCode.startsWith('+') ? customCountryCode.trim() : `+${customCountryCode.trim()}`)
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
          source: 'Google Ads / Popup Form'
        })
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || 'Unable to submit your inquiry. Please try again.');
      }

      setSubmitted(true);
      sessionStorage.setItem('lead_popup_submitted', 'true');
    } catch (err) {
      console.error('Lead submission error:', err);
      setError(err.message || 'Failed to submit. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (isAdminRoute) return null;

  return (
    <>
      {/* Sleek Floating Trigger Badge */}
      {!isOpen && (
        <button
          onClick={handleOpen}
          aria-label="Request a Quote"
          className="group fixed bottom-6 left-6 z-40 bg-gradient-to-r from-slate-900 to-blue-950 hover:from-blue-600 hover:to-indigo-600 text-white pl-3.5 pr-4 py-2.5 rounded-full shadow-2xl flex items-center gap-2.5 text-xs font-semibold tracking-wide border border-white/15 backdrop-blur-md transition-all duration-300 transform hover:scale-105 active:scale-95 cursor-pointer"
        >
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400"></span>
          </span>
          <FaWhatsapp className="text-emerald-400 text-sm group-hover:rotate-12 transition-transform" />
          <span className="text-slate-100">Request a Free Quote</span>
        </button>
      )}

      {/* Popup Modal Backdrop */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 overflow-y-auto bg-slate-950/70 backdrop-blur-md transition-all">
          {/* Modal Container */}
          <div
            className="relative w-full max-w-4xl bg-white rounded-2xl sm:rounded-3xl shadow-2xl border border-slate-200/80 overflow-hidden transform transition-all duration-300 my-auto grid grid-cols-1 md:grid-cols-12"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={handleClose}
              className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-slate-100/90 hover:bg-slate-200 text-slate-500 hover:text-slate-900 flex items-center justify-center transition-all duration-200 hover:rotate-90 cursor-pointer shadow-sm"
              aria-label="Close modal"
            >
              <FiX className="text-lg" />
            </button>

            {/* LEFT COLUMN: Corporate Value Proposition (Visible on md+) */}
            <div className="hidden md:flex md:col-span-5 bg-gradient-to-br from-[#0a0f1d] via-[#0f172a] to-[#1e293b] text-white p-8 flex-col justify-between relative overflow-hidden">
              {/* Subtle Ambient Glows */}
              <div className="absolute -top-24 -left-24 w-60 h-60 bg-blue-600/20 rounded-full blur-3xl pointer-events-none"></div>
              <div className="absolute -bottom-24 -right-24 w-60 h-60 bg-indigo-500/20 rounded-full blur-3xl pointer-events-none"></div>

              {/* Top Branding Section */}
              <div className="relative z-10">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-semibold tracking-wider uppercase bg-white/10 text-blue-300 border border-white/10 mb-6 backdrop-blur-sm">
                  <FiZap className="text-amber-400" />
                  <span>WebTech Illusion Agency</span>
                </div>

                <h2 className="text-2xl lg:text-3xl font-extrabold text-white tracking-tight leading-snug">
                  Scale Your Business With Custom Tech
                </h2>
                <p className="text-sm text-slate-300 mt-3 leading-relaxed">
                  Partner with Lucknow’s premier development team for high-performance websites, custom apps, and growth marketing.
                </p>

                {/* Key Pillars */}
                <div className="space-y-4 mt-8">
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-blue-500/15 border border-blue-400/25 flex items-center justify-center text-blue-400 shrink-0 mt-0.5">
                      <FiClock className="text-base" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-white uppercase tracking-wider">Fast Turnaround</h4>
                      <p className="text-xs text-slate-400 mt-0.5">Agile delivery within 7 to 14 days with milestone updates.</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-emerald-500/15 border border-emerald-400/25 flex items-center justify-center text-emerald-400 shrink-0 mt-0.5">
                      <FiShield className="text-base" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-white uppercase tracking-wider">Transparent &amp; Secure</h4>
                      <p className="text-xs text-slate-400 mt-0.5">Zero hidden costs, fixed quotes, and 100% code ownership.</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-indigo-500/15 border border-indigo-400/25 flex items-center justify-center text-indigo-400 shrink-0 mt-0.5">
                      <FaWhatsapp className="text-base" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-white uppercase tracking-wider">Direct WhatsApp Connect</h4>
                      <p className="text-xs text-slate-400 mt-0.5">Direct chat with our technical architects without delay.</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom Social Proof */}
              <div className="relative z-10 pt-6 mt-6 border-t border-white/10 flex items-center justify-between">
                <div>
                  <div className="flex items-center gap-1 text-amber-400 text-xs">
                    {[...Array(5)].map((_, i) => (
                      <FiStar key={i} className="fill-amber-400" />
                    ))}
                    <span className="font-bold text-white text-xs ml-1">4.9 / 5</span>
                  </div>
                  <p className="text-[11px] text-slate-400 mt-0.5">150+ Happy Clients Worldwide</p>
                </div>
                <div className="text-right">
                  <span className="inline-block px-2 py-0.5 rounded text-[10px] font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-400/30">
                    Online Now
                  </span>
                </div>
              </div>
            </div>

            {/* RIGHT COLUMN: The Professional Form */}
            <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-center bg-white">
              {/* Mobile Header (Hidden on md+) */}
              <div className="md:hidden mb-5">
                <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wider bg-blue-50 text-blue-700 border border-blue-200 mb-2">
                  <FiZap className="text-amber-500" />
                  <span>WebTech Illusion Agency</span>
                </div>
                <h3 className="text-xl font-bold text-slate-900 tracking-tight">
                  Get a Free Project Proposal
                </h3>
                <p className="text-xs text-slate-500 mt-1">
                  Share your requirement and get a tailored plan &amp; pricing in 15 minutes.
                </p>
              </div>

              {submitted ? (
                /* Success Screen */
                <div className="text-center py-8">
                  <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center mx-auto mb-4 border border-emerald-200 shadow-sm">
                    <FiCheckCircle className="text-3xl" />
                  </div>
                  <h3 className="text-2xl font-extrabold text-slate-900 mb-2">Inquiry Received!</h3>
                  <p className="text-sm text-slate-600 max-w-md mx-auto mb-6 leading-relaxed">
                    Thank you, <span className="font-bold text-slate-900">{formData.name}</span>. Our technical consultant is preparing your project proposal and will connect with you on WhatsApp (<span className="font-semibold text-slate-900">{submittedPhone}</span>) shortly.
                  </p>

                  <div className="flex flex-col sm:flex-row gap-3 justify-center">
                    <a
                      href={`https://wa.me/917379118083?text=${encodeURIComponent(
                        `Hi WebTech Illusion, I just submitted an inquiry for ${formData.requirement}. My name is ${formData.name}.`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm shadow-lg shadow-emerald-600/25 transition-all"
                    >
                      <FaWhatsapp className="text-lg" />
                      <span>Chat on WhatsApp Directly</span>
                    </a>
                    <button
                      onClick={handleClose}
                      className="px-5 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-sm transition-colors cursor-pointer"
                    >
                      Done
                    </button>
                  </div>
                </div>
              ) : (
                /* Lead Form */
                <div>
                  <div className="hidden md:block mb-5">
                    <h3 className="text-2xl font-bold text-slate-900 tracking-tight">
                      Request a Project Proposal
                    </h3>
                    <p className="text-xs text-slate-500 mt-1">
                      Fill out this quick form. Our senior consultant will connect with you within 15 minutes.
                    </p>
                  </div>

                  {error && (
                    <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-600 rounded-xl text-xs font-semibold">
                      {error}
                    </div>
                  )}

                  <form onSubmit={handleSubmit} className="space-y-3.5">
                    {/* Name & Email in 2 columns on larger screens */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      {/* Full Name */}
                      <div>
                        <label className="block text-[11px] font-bold text-slate-700 uppercase tracking-wider mb-1">
                          Full Name <span className="text-red-500">*</span>
                        </label>
                        <div className="relative">
                          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400 text-sm">
                            <FiUser />
                          </div>
                          <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            required
                            placeholder="e.g. Rahul Sharma"
                            className="w-full pl-9 pr-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all placeholder:text-slate-400 font-medium text-slate-800"
                          />
                        </div>
                      </div>

                      {/* Email */}
                      <div>
                        <label className="block text-[11px] font-bold text-slate-700 uppercase tracking-wider mb-1">
                          Email Address <span className="text-red-500">*</span>
                        </label>
                        <div className="relative">
                          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400 text-sm">
                            <FiMail />
                          </div>
                          <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                            placeholder="e.g. rahul@company.com"
                            className="w-full pl-9 pr-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all placeholder:text-slate-400 font-medium text-slate-800"
                          />
                        </div>
                      </div>
                    </div>

                    {/* WhatsApp Phone Number with Selectable Country Code */}
                    <div>
                      <div className="flex items-center justify-between mb-1">
                        <label className="text-[11px] font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
                          <FaWhatsapp className="text-emerald-600 text-xs" />
                          <span>WhatsApp / Phone Number</span>
                          <span className="text-red-500">*</span>
                        </label>
                        <span className="text-[10px] text-emerald-600 font-semibold">
                          Choose Country Code
                        </span>
                      </div>

                      <div className="flex rounded-xl border border-slate-200 bg-slate-50 focus-within:bg-white focus-within:ring-2 focus-within:ring-emerald-500 focus-within:border-transparent transition-all overflow-hidden shadow-sm">
                        {/* Country Code Selector */}
                        {countryCode !== 'other' ? (
                          <select
                            value={countryCode}
                            onChange={(e) => setCountryCode(e.target.value)}
                            aria-label="Country Code"
                            className="bg-slate-100 hover:bg-slate-200/80 border-r border-slate-200 text-slate-800 text-xs font-bold py-2.5 pl-2.5 pr-1 focus:outline-none cursor-pointer shrink-0 max-w-[130px] sm:max-w-[145px]"
                          >
                            {COUNTRY_CODES.map((c) => (
                              <option key={`${c.code}-${c.name}`} value={c.code}>
                                {c.flag} {c.code} {c.name ? `(${c.name})` : ''}
                              </option>
                            ))}
                          </select>
                        ) : (
                          <div className="flex items-center bg-slate-100 border-r border-slate-200 px-2 shrink-0">
                            <span className="text-xs font-bold text-slate-500 mr-0.5">+</span>
                            <input
                              type="text"
                              value={customCountryCode}
                              onChange={(e) => setCustomCountryCode(e.target.value.replace(/\D/g, ''))}
                              placeholder="Code"
                              maxLength="4"
                              className="w-12 text-xs font-bold py-2 bg-transparent focus:outline-none text-slate-800"
                              autoFocus
                            />
                            <button
                              type="button"
                              onClick={() => {
                                setCountryCode('+91');
                                setCustomCountryCode('');
                              }}
                              className="text-[11px] text-slate-400 hover:text-red-600 ml-1 font-bold cursor-pointer"
                              title="Reset to country list"
                            >
                              ✕
                            </button>
                          </div>
                        )}

                        {/* Phone Input */}
                        <input
                          type="tel"
                          name="whatsapp"
                          value={formData.whatsapp}
                          onChange={(e) => {
                            const val = e.target.value.replace(/[^\d\s-]/g, '');
                            setFormData((prev) => ({ ...prev, whatsapp: val }));
                          }}
                          required
                          placeholder={countryCode === '+91' ? '10-digit mobile number' : 'Your mobile / WhatsApp number'}
                          className="w-full px-3 py-2 text-sm bg-transparent focus:outline-none font-semibold text-slate-800 tracking-wide placeholder:text-slate-400 placeholder:font-normal"
                        />
                      </div>
                    </div>

                    {/* Requirement Dropdown & Quick Select */}
                    <div>
                      <label className="block text-[11px] font-bold text-slate-700 uppercase tracking-wider mb-1">
                        Select Requirement <span className="text-red-500">*</span>
                      </label>
                      <select
                        name="requirement"
                        value={formData.requirement}
                        onChange={handleChange}
                        required
                        className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all font-medium text-slate-800 cursor-pointer"
                      >
                        {REQUIREMENT_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>

                      {/* Quick Choice Tags */}
                      <div className="flex flex-wrap gap-1.5 mt-2">
                        {QUICK_TAGS.map((tag) => {
                          const isSelected = formData.requirement.toLowerCase().includes(tag.toLowerCase());
                          return (
                            <button
                              type="button"
                              key={tag}
                              onClick={() => {
                                const matched = REQUIREMENT_OPTIONS.find((o) =>
                                  o.toLowerCase().includes(tag.toLowerCase())
                                ) || tag;
                                setFormData((prev) => ({ ...prev, requirement: matched }));
                              }}
                              className={`text-[10px] px-2.5 py-0.5 rounded-md font-semibold transition-all cursor-pointer ${
                                isSelected
                                  ? 'bg-blue-600 text-white shadow-sm'
                                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                              }`}
                            >
                              {isSelected ? `✓ ${tag}` : `+ ${tag}`}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Brief Note */}
                    <div>
                      <label className="block text-[11px] font-semibold text-slate-500 mb-1">
                        Project Brief / Target Timeline (Optional)
                      </label>
                      <textarea
                        name="note"
                        rows="2"
                        value={formData.note}
                        onChange={handleChange}
                        placeholder="Briefly describe your goals, budget, or deadline..."
                        className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all placeholder:text-slate-400 text-slate-800"
                      ></textarea>
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full py-3 px-5 rounded-xl bg-gradient-to-r from-blue-600 via-blue-700 to-indigo-700 hover:from-blue-700 hover:to-indigo-800 text-white font-bold text-sm tracking-wide shadow-lg shadow-blue-600/25 flex items-center justify-center gap-2 transition-all transform hover:scale-[1.01] active:scale-[0.99] disabled:opacity-60 cursor-pointer"
                    >
                      {loading ? (
                        <>
                          <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                          <span>Submitting Inquiry...</span>
                        </>
                      ) : (
                        <>
                          <span>Request Free Proposal</span>
                          <FiArrowRight className="text-base" />
                        </>
                      )}
                    </button>

                    {/* Reassurance Footer */}
                    <div className="flex items-center justify-center gap-3 pt-1 text-[11px] text-slate-400">
                      <span className="flex items-center gap-1">
                        <FiShield className="text-emerald-500" /> 100% Private &amp; Secure
                      </span>
                      <span>&bull;</span>
                      <span>No Spam Guarantee</span>
                    </div>
                  </form>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default LeadPopupModal;
