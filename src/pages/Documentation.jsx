import { Link } from 'react-router-dom';
import { FiArrowRight, FiCode, FiBook, FiFile, FiDownload } from 'react-icons/fi';
import Footer from '../components/Footer';
import Reveal from '../components/Reveal';

const Documentation = () => {
  const docs = [
    { title: 'API Documentation', desc: 'Complete REST API reference with examples', icon: <FiCode className="w-6 h-6" /> },
    { title: 'Getting Started Guide', desc: 'Step-by-step tutorials for beginners', icon: <FiBook className="w-6 h-6" /> },
    { title: 'Technical Specifications', desc: 'Architecture, security, and performance details', icon: <FiFile className="w-6 h-6" /> },
    { title: 'Integration Guides', desc: 'Third-party integrations and webhooks', icon: <FiDownload className="w-6 h-6" /> },
  ];

  return (
    <div className="min-h-screen bg-[#fafbfd]">
      <section className="relative pt-28 sm:pt-32 pb-16 overflow-hidden bg-studio-grid border-b border-slate-200/80">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(37,99,235,0.08),_transparent_55%)] pointer-events-none"></div>
        <div className="relative max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <div className="animate-fadeIn">
            <span className="section-badge mb-5">Resources</span>
          </div>
          <h1 className="animate-slideUp text-4xl sm:text-5xl md:text-6xl font-extrabold text-[#090d16] mb-5">
            Developer <span className="text-[#2563eb]">Documentation</span>
          </h1>
          <p className="animate-slideUp text-base sm:text-xl text-slate-600 max-w-3xl mx-auto" style={{ animationDelay: '90ms' }}>
            Everything you need to integrate and build with our platform.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-6">
            {docs.map((doc, i) => (
              <Reveal key={i} delay={i * 75}>
                <div className="studio-card group p-8 rounded-2xl h-full flex flex-col justify-between">
                  <div>
                    <div className="w-12 h-12 bg-blue-50 border border-blue-100 rounded-xl flex items-center justify-center text-[#2563eb] mb-6 group-hover:bg-[#090d16] group-hover:text-white group-hover:border-[#090d16] transition-colors">
                      {doc.icon}
                    </div>
                    <h3 className="text-xl font-bold text-[#090d16] mb-2.5">{doc.title}</h3>
                    <p className="text-slate-600 text-sm mb-6 leading-relaxed">{doc.desc}</p>
                  </div>
                  <Link to="/contact" className="inline-flex items-center text-xs text-[#2563eb] font-bold group-hover:text-blue-700 pt-4 border-t border-slate-100">
                    Read More <FiArrowRight className="ml-1.5 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-[#090d16]">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <Reveal>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">Need Help?</h2>
            <p className="text-base sm:text-lg text-slate-400 mb-9">Our technical team is available to assist you with any questions.</p>
            <Link to="/contact" className="button-shine inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-[#2563eb] hover:bg-[#1d4ed8] text-white font-semibold rounded-xl transition-all text-sm">
              Contact Technical Support <FiArrowRight className="w-4 h-4" />
            </Link>
          </Reveal>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Documentation;
