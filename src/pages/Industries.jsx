import { Link } from 'react-router-dom';
import { FiArrowRight, FiPhone, FiTarget } from 'react-icons/fi';
import Footer from '../components/Footer';
import Reveal from '../components/Reveal';

const Industries = () => {
  const industries = [
    { name: 'Healthcare',       slug: 'healthcare',     tag: '01', desc: 'Medical & wellness platforms with HIPAA-compliant solutions',  iconBg: '#d1fae5', iconColor: '#059669' },
    { name: 'E-Commerce',       slug: 'ecommerce',      tag: '02', desc: 'Retail & shopping solutions for seamless online experiences',   iconBg: '#fef3c7', iconColor: '#d97706' },
    { name: 'Education',        slug: 'education',      tag: '03', desc: 'E-learning platforms transforming education delivery',          iconBg: '#dbeafe', iconColor: '#2563eb' },
    { name: 'Travel & Tourism', slug: 'travel-tourism', tag: '04', desc: 'Booking & reservation systems for travel businesses',           iconBg: '#e0f2fe', iconColor: '#0284c7' },
    { name: 'Real Estate',      slug: 'real-estate',    tag: '05', desc: 'Property management solutions for real estate professionals',   iconBg: '#ede9fe', iconColor: '#7c3aed' },
    { name: 'Finance',          slug: 'finance',        tag: '06', desc: 'Fintech solutions for banking & financial services',            iconBg: '#ccfbf1', iconColor: '#0f766e' },
  ];

  return (
    <div className="min-h-screen bg-[#fafbfd]">

      {/* --- Hero --- */}
      <section className="relative pt-28 sm:pt-32 pb-16 overflow-hidden bg-studio-grid border-b border-slate-200/80">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(37,99,235,0.08),_transparent_55%)] pointer-events-none"></div>
        <div className="relative max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <div className="animate-fadeIn">
            <span className="section-badge mb-5">Industry Focus</span>
          </div>
          <h1 className="animate-slideUp text-4xl sm:text-5xl md:text-6xl font-extrabold text-[#090d16] mb-5 leading-tight">
            Industries We <span className="text-[#2563eb]">Serve</span>
          </h1>
          <p className="animate-slideUp text-base sm:text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed" style={{ animationDelay: '90ms' }}>
            We deliver digital solutions and growth-focused software for businesses in Lucknow and beyond that need smarter, faster, and more scalable operations.
          </p>
        </div>
      </section>

      {/* ------ Industries Grid ------ */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {industries.map((ind, i) => (
              <Reveal key={i} delay={i * 60}>
                <div className="studio-card group p-7 rounded-2xl h-full flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <span
                        className="w-11 h-11 rounded-xl flex items-center justify-center text-sm font-extrabold font-mono group-hover:scale-105 transition-transform"
                        style={{ background: ind.iconBg, color: ind.iconColor }}
                      >
                        {ind.tag}
                      </span>
                      <span className="text-[11px] font-mono text-slate-400 uppercase tracking-wider">Sector</span>
                    </div>
                    <h3 className="text-xl font-bold text-[#090d16] mb-2.5">{ind.name}</h3>
                    <p className="text-slate-500 mb-6 leading-relaxed text-sm">{ind.desc}</p>
                  </div>
                  <Link
                    to={`/industries/${ind.slug}`}
                    className="inline-flex items-center font-bold text-xs gap-1.5 pt-4 border-t border-slate-100 transition-colors"
                    style={{ color: ind.iconColor }}
                  >
                    Explore Solutions
                    <FiArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ------ CTA ------ */}
      <section className="py-20 bg-[#090d16]">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <Reveal>
            <div className="w-14 h-14 bg-white/10 border border-white/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <FiTarget className="w-7 h-7 text-[#60a5fa]" />
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">
              Ready to Transform Your <span className="text-[#60a5fa]">Industry?</span>
            </h2>
            <p className="text-base sm:text-lg text-slate-400 mb-9 leading-relaxed">
              Let&apos;s discuss how we can help your business grow.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="tel:+917379118083"
                className="px-7 py-3.5 bg-white text-[#090d16] font-semibold rounded-xl hover:bg-slate-100 flex items-center justify-center gap-2 transition-all text-sm"
              >
                <FiPhone className="w-4 h-4" /> Call Now
              </a>
              <Link
                to="/contact"
                className="button-shine px-7 py-3.5 bg-[#2563eb] hover:bg-[#1d4ed8] text-white font-semibold rounded-xl flex items-center justify-center gap-2 transition-all text-sm"
              >
                Get Free Consultation <FiArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Industries;
