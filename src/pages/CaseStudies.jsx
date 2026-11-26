import { Link } from 'react-router-dom';
import { FiArrowRight } from 'react-icons/fi';
import Footer from '../components/Footer';
import Reveal from '../components/Reveal';

const CaseStudies = () => {
  const studies = [
    { client: 'Travel Agency', industry: 'Travel & Tourism', title: 'Online Booking Platform', desc: 'Built a comprehensive booking system that increased bookings by 200%.', result: '+200% Bookings' },
    { client: 'Retail Store', industry: 'E-Commerce', title: 'Multi-Vendor Marketplace', desc: 'Created a scalable marketplace supporting 500+ vendors with real-time inventory.', result: '500+ Vendors' },
    { client: 'Healthcare Clinic', industry: 'Healthcare', title: 'Patient Management System', desc: 'Developed a HIPAA-compliant system for managing patient records and appointments.', result: 'HIPAA Compliant' },
    { client: 'Real Estate Firm', industry: 'Real Estate', title: 'Property Listing Portal', desc: 'Built a feature-rich portal with virtual tours and 3D property views.', result: '+150% Leads' },
  ];

  return (
    <div className="min-h-screen bg-[#fafbfd]">
      <section className="relative pt-28 sm:pt-32 pb-16 overflow-hidden bg-studio-grid border-b border-slate-200/80">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(37,99,235,0.08),_transparent_55%)] pointer-events-none"></div>
        <div className="relative max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <div className="animate-fadeIn">
            <span className="section-badge mb-5">Case Studies</span>
          </div>
          <h1 className="animate-slideUp text-4xl sm:text-5xl md:text-6xl font-extrabold text-[#090d16] mb-5">
            Our <span className="text-[#2563eb]">Success Stories</span>
          </h1>
          <p className="animate-slideUp text-base sm:text-xl text-slate-600 max-w-3xl mx-auto" style={{ animationDelay: '90ms' }}>
            See how we&apos;ve helped businesses transform and grow through engineered digital solutions.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-6">
            {studies.map((study, i) => (
              <Reveal key={i} delay={i * 75}>
                <div className="studio-card group p-8 rounded-2xl h-full flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2 mb-4">
                      <span className="px-3 py-1 bg-blue-50 text-[#2563eb] border border-blue-100 text-xs font-semibold rounded-full">{study.industry}</span>
                    </div>
                    <h3 className="text-2xl font-bold text-[#090d16] mb-2">{study.title}</h3>
                    <p className="text-slate-600 text-sm mb-6 leading-relaxed">{study.desc}</p>
                  </div>
                  <div>
                    <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                      <div>
                        <div className="text-xs text-slate-400">Client</div>
                        <div className="font-semibold text-sm text-[#090d16]">{study.client}</div>
                      </div>
                      <div className="text-right">
                        <div className="text-xs text-slate-400">Impact</div>
                        <div className="font-bold text-sm text-emerald-600">{study.result}</div>
                      </div>
                    </div>
                    <Link to="/projects" className="inline-flex items-center text-xs text-[#2563eb] font-bold mt-5 group-hover:text-blue-700">
                      View Full Case Study <FiArrowRight className="ml-1.5 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-[#090d16]">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <Reveal>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">Ready to Be Our Next Success Story?</h2>
            <p className="text-base sm:text-lg text-slate-400 mb-9">Let&apos;s discuss how we can help transform your business.</p>
            <Link to="/contact" className="button-shine inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-[#2563eb] hover:bg-[#1d4ed8] text-white font-semibold rounded-xl transition-all text-sm">
              Start Your Project <FiArrowRight className="w-4 h-4" />
            </Link>
          </Reveal>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default CaseStudies;
