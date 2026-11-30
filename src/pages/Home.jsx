import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  FiArrowRight, FiPhone, FiCheckCircle, FiAward, FiTarget,
  FiMail, FiMapPin, FiSend, FiChevronRight, FiCode, FiSmartphone,
  FiShoppingCart, FiBarChart, FiCloud, FiStar, FiUsers, FiBook,
  FiBriefcase, FiFileText, FiGlobe, FiClock, FiSearch, FiZap,
  FiMessageCircle, FiDollarSign, FiTrendingUp, FiShield, FiHeart,
  FiCheck, FiCpu, FiLayers, FiActivity, FiServer, FiLock,
  FiExternalLink, FiSliders, FiArrowUp, FiBell
} from 'react-icons/fi';
import Footer from '../components/Footer';
import Reveal from '../components/Reveal';
import GoogleReviewButton from '../components/GoogleReviewButton';
import logo from '../assets/illusionlogo.jpeg';
import apiConfig from '../config/api';

/* --- Animated Counter --- */
const Counter = ({ end, duration = 2000, suffix = '' }) => {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting && !isVisible) setIsVisible(true); },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [isVisible]);

  useEffect(() => {
    if (!isVisible) return;
    let startTime;
    const endValue = parseInt(end, 10);
    const step = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      setCount(Math.floor(progress * endValue));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [isVisible, end, duration]);

  return <span ref={ref}>{count}{suffix}</span>;
};

/* --- Typewriter --- */
const Typewriter = ({ words, delay = 1500, typingSpeed = 80, className = '' }) => {
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const word = words[currentWordIndex % words.length];
    const timer = setTimeout(() => {
      if (!isDeleting) {
        setCurrentText(word.substring(0, currentText.length + 1));
        if (currentText === word) setTimeout(() => setIsDeleting(true), delay);
      } else {
        setCurrentText(word.substring(0, currentText.length - 1));
        if (currentText === '') {
          setIsDeleting(false);
          setCurrentWordIndex((prev) => prev + 1);
        }
      }
    }, isDeleting ? typingSpeed / 2 : typingSpeed);
    return () => clearTimeout(timer);
  }, [currentText, isDeleting, currentWordIndex, words, delay, typingSpeed]);

  return (
    <span className={className}>
      {currentText}
      <span className="animate-pulse text-[#2563eb]">|</span>
    </span>
  );
};

const techLogos = [
  { name: 'React 19',     tag: 'Frontend',       color: '#0ea5e9' },
  { name: 'Next.js',      tag: 'Full-Stack',      color: '#0f172a' },
  { name: 'Node.js',      tag: 'Backend',         color: '#16a34a' },
  { name: 'Python',       tag: 'AI & Data',       color: '#ca8a04' },
  { name: 'TypeScript',   tag: 'Language',        color: '#2563eb' },
  { name: 'MongoDB',      tag: 'Database',        color: '#15803d' },
  { name: 'AWS Cloud',    tag: 'DevOps',          color: '#ea580c' },
  { name: 'Docker',       tag: 'Containers',      color: '#0284c7' },
  { name: 'Tailwind CSS', tag: 'UI Styling',      color: '#0d9488' },
  { name: 'OpenAI API',   tag: 'Generative AI',   color: '#7c3aed' },
  { name: 'PostgreSQL',   tag: 'Relational DB',   color: '#4338ca' },
  { name: 'FastAPI',      tag: 'High-Perf API',   color: '#059669' },
];

/* --------- Main Component --------- */
const Home = () => {
  const [contactForm, setContactForm] = useState({
    name: '', email: '', phone: '', service: 'web-development', budget: 'flexible', message: ''
  });
  const [submitting, setSubmitting]       = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState('');
  const [submitError, setSubmitError]     = useState('');

  const [selectedProjectType, setSelectedProjectType] = useState('web-app');
  const [selectedFeatures, setSelectedFeatures]       = useState(['auth', 'dashboard', 'seo']);
  const [selectedTimeline, setSelectedTimeline]       = useState('standard');
  const [activeWorkFilter, setActiveWorkFilter]       = useState('all');
  const [openFaq, setOpenFaq]                         = useState(0);
  const [showScrollTop, setShowScrollTop]             = useState(false);

  useEffect(() => {
    const handleScroll = () => setShowScrollTop(window.scrollY > 400);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  const scrollToConsultation = () => {
    document.getElementById('consultation-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setSubmitSuccess('');
    setSubmitError('');
    try {
      const response = await fetch(apiConfig.endpoints.contact.create, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(contactForm)
      });
      const data = await response.json();
      if (!response.ok || !data.success) throw new Error(data.message || 'Unable to submit.');
      setSubmitSuccess('Thank you! Your consultation request has been received. An engineering lead will contact you within 2-4 hours.');
      setContactForm({ name: '', email: '', phone: '', service: 'web-development', budget: 'flexible', message: '' });
    } catch (err) {
      setSubmitError(err.message || 'Something went wrong. Please try calling us directly.');
    } finally {
      setSubmitting(false);
    }
  };

  const toggleFeature = (id) =>
    setSelectedFeatures((prev) => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]);

  const estimatorProjects = {
    'web-app':    { name: 'Custom SaaS & Web Application',     baseWeeks: 3, baseBudget: '$1,200 - $3,500' },
    'mobile-app': { name: 'iOS & Android Mobile App',          baseWeeks: 4, baseBudget: '$2,000 - $5,000' },
    'ecommerce':  { name: 'High-Conversion E-Commerce Store',  baseWeeks: 3, baseBudget: '$1,500 - $4,000' },
    'ai-solution':{ name: 'AI Workflows & LLM Integration',    baseWeeks: 3, baseBudget: '$1,800 - $4,500' },
  };

  const featureOptions = [
    { id: 'auth',    label: 'User Authentication & Roles',   icon: 'Auth' },
    { id: 'payment', label: 'Stripe / Razorpay Payments',    icon: 'Pay' },
    { id: 'dashboard',label:'Custom Admin Dashboard',        icon: 'Admin' },
    { id: 'ai',      label: 'AI Chatbot & Automation',       icon: 'AI' },
    { id: 'seo',     label: 'Full SEO & Social Meta Stack',  icon: 'SEO' },
    { id: 'cloud',   label: 'AWS Cloud & CI/CD Pipeline',    icon: 'Cloud' },
  ];

  const currentEstimator = estimatorProjects[selectedProjectType] || estimatorProjects['web-app'];

  const portfolioProjects = [
    {
      id: 1, title: 'Global Travel & Hotel Booking Engine',
      category: 'web-app', categoryLabel: 'Custom Web Platform',
      metrics: '+240% Direct Bookings', speed: '0.4s Page Load',
      tech: ['React', 'Node.js', 'MongoDB', 'AWS'],
      accentColor: '#2563eb',
      desc: 'High-speed reservation platform with real-time room availability, payment gateways, and multilingual search.'
    },
    {
      id: 2, title: 'Luxury Cosmetics & Beauty Marketplace',
      category: 'ecommerce', categoryLabel: 'E-Commerce Store',
      metrics: '3.1x Revenue Growth', speed: '99 Performance Score',
      tech: ['Next.js', 'Stripe', 'Tailwind', 'Redis'],
      accentColor: '#d97706',
      desc: 'Modern headless commerce platform with 1-click checkout, AI product recommendations, and mobile PWA.'
    },
    {
      id: 3, title: 'Fleet Logistics & Car Rental Engine',
      category: 'mobile-app', categoryLabel: 'Mobile & Web App',
      metrics: '+180% User Retention', speed: 'Sub-second Sync',
      tech: ['React Native', 'Node.js', 'Socket.io', 'GCP'],
      accentColor: '#059669',
      desc: 'Real-time GPS tracking, automated driver allocation, instant PDF invoice generation, and customer app.'
    },
    {
      id: 4, title: 'Enterprise AI Customer Support Copilot',
      category: 'ai-solution', categoryLabel: 'AI & Automation',
      metrics: '85% Query Resolution', speed: 'Instant LLM Stream',
      tech: ['Python', 'FastAPI', 'OpenAI', 'Pinecone'],
      accentColor: '#7c3aed',
      desc: 'Custom RAG chatbot trained on corporate knowledge bases providing 24/7 automated ticket resolution.'
    },
  ];

  const filteredProjects = activeWorkFilter === 'all'
    ? portfolioProjects
    : portfolioProjects.filter((p) => p.category === activeWorkFilter);

  const faqs = [
    {
      q: 'How quickly can you start and what is the typical project timeline?',
      a: 'We can typically kick off within 48-72 hours of initial scope alignment. Standard web applications take 2-4 weeks, while complex full-stack platforms or multi-platform mobile apps take 4-8 weeks. We deliver working milestone demos every 2 weeks.'
    },
    {
      q: 'Do I get 100% full ownership of the source code and intellectual property?',
      a: 'Yes, absolutely. You retain 100% ownership of all source code, design assets, database schemas, and intellectual property. We sign strict Non-Disclosure Agreements (NDAs) prior to starting.'
    },
    {
      q: 'What modern technologies and frameworks do you use?',
      a: 'We specialise in modern, battle-tested technologies including React 19, Next.js, Node.js, Python, TypeScript, MongoDB, PostgreSQL, TailwindCSS, Docker, AWS Cloud, and OpenAI APIs.'
    },
    {
      q: 'How do you ensure our website ranks high on Google (SEO)?',
      a: 'Every platform we build is engineered with clean semantic HTML5, sub-second Core Web Vitals, dynamic Open Graph tags, automated XML sitemaps, canonical link enforcement, and schema.org structured data built right into the foundation.'
    },
    {
      q: 'What post-launch support and maintenance do you provide?',
      a: 'We provide 30 days of complimentary post-launch support including bug fixes, performance monitoring, and team training. We also offer dedicated ongoing SLA maintenance packages covering 24/7 uptime monitoring and feature enhancements.'
    },
  ];

  /* ================================================================
     RENDER
     ================================================================ */
  return (
    <div className="min-h-screen bg-[#fafbfd] text-[#0f172a] font-sans">

      {/* --- 1. BESPOKE STUDIO HERO --- */}
      <section className="relative pt-10 sm:pt-14 pb-20 sm:pb-24 px-4 sm:px-6 lg:px-8 overflow-hidden bg-studio-grid border-b border-slate-200/80">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_rgba(37,99,235,0.08),_transparent_50%),radial-gradient(ellipse_at_bottom_right,_rgba(15,23,42,0.04),_transparent_50%)] pointer-events-none"></div>

        <div className="max-w-7xl mx-auto relative">
          <div className="grid lg:grid-cols-[1.08fr_0.92fr] gap-12 lg:gap-14 items-center">

            <div className="pt-0 lg:pt-2">
              <h1 className="animate-slideUp text-3xl sm:text-5xl lg:text-[3.75rem] lg:leading-[1.07] font-extrabold text-[#090d16] tracking-[-0.03em] mb-6 break-words">
                Best Software Company in Lucknow for Web, Apps &amp;{' '}
                <span className="text-[#2563eb] inline-block">
                  <Typewriter
                    words={['Digital Marketing', 'SEO Growth', 'Custom Software', 'Business Results']}
                  />
                </span>
              </h1>

              <p className="animate-slideUp text-base sm:text-lg text-slate-600 leading-relaxed mb-8 max-w-xl" style={{ animationDelay: '100ms' }}>
                WebTech Illusion is a full-stack software and digital growth studio helping startups and established brands ship fast websites, scalable mobile apps, and measurable SEO campaigns.
              </p>

              <div className="animate-slideUp flex flex-col sm:flex-row gap-3.5 mb-7" style={{ animationDelay: '180ms' }}>
                <button
                  onClick={scrollToConsultation}
                  className="button-shine inline-flex items-center justify-center px-7 py-3.5 bg-[#090d16] hover:bg-[#1e293b] text-white font-semibold rounded-xl shadow-[0_12px_24px_-8px_rgba(9,13,22,0.45)] hover:-translate-y-0.5 transition-all duration-300 cursor-pointer gap-2 text-sm"
                >
                  Start Your Project <FiArrowRight className="w-4 h-4" />
                </button>
                <Link
                  to="/projects"
                  className="inline-flex items-center justify-center px-7 py-3.5 bg-white text-slate-900 font-semibold rounded-xl border border-slate-200 hover:border-slate-300 hover:bg-slate-50 shadow-xs transition-all duration-300 gap-2 text-sm"
                >
                  See Our Work <FiChevronRight className="w-4 h-4 text-[#2563eb]" />
                </Link>
              </div>

              {/* Google Review CTA + Trust Strip right below Hero buttons */}
              <div className="animate-slideUp flex flex-wrap items-center gap-5 pt-2" style={{ animationDelay: '260ms' }}>
                <GoogleReviewButton variant="hero" />

                <div className="flex items-center gap-3 text-xs sm:text-sm text-slate-500">
                  <div className="flex -space-x-2">
                    {['R', 'P', 'A', 'S'].map((l, i) => (
                      <div key={i} className="w-8 h-8 rounded-full bg-[#090d16] border-2 border-white flex items-center justify-center text-white text-[11px] font-bold shadow-xs">
                        {l}
                      </div>
                    ))}
                  </div>
                  <span>Trusted by <strong className="text-slate-900 font-semibold">50+ businesses</strong> globally</span>
                </div>
              </div>
            </div>

            {/* Right Column: Animated Studio Showcase */}
            <div className="relative animate-slideUp" style={{ animationDelay: '160ms' }}>
              {/* Animated Orbital Glow Behind Hero Visual */}
              <div className="absolute -inset-4 rounded-[2rem] opacity-60 blur-2xl pointer-events-none overflow-hidden -z-10">
                <div className="w-full h-full bg-[conic-gradient(from_0deg,rgba(37,99,235,0.35),rgba(56,189,248,0.2),rgba(15,23,42,0.1),rgba(37,99,235,0.35))] animate-orbit-slow"></div>
              </div>

              {/* Floating Top-Right Micro-Badge */}
              <div className="hidden sm:flex absolute -top-4 -right-3 z-20 items-center gap-2 px-3.5 py-2 rounded-xl bg-white border border-slate-200 shadow-lg animate-float-slow">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                <span className="text-[11px] font-bold text-slate-900">99.9% Uptime SLA</span>
              </div>

              <div className="animate-float relative rounded-3xl bg-[#090d16] text-white p-6 sm:p-8 shadow-[0_24px_60px_-15px_rgba(9,13,22,0.4)] border border-slate-800/90 hover:border-blue-500/40 transition-all duration-500 overflow-hidden group">
                <div className="absolute -top-20 -right-20 w-56 h-56 bg-[#2563eb]/25 rounded-full blur-3xl pointer-events-none group-hover:bg-[#2563eb]/35 transition-colors duration-500"></div>
                <div className="absolute -bottom-16 -left-16 w-48 h-48 bg-sky-500/15 rounded-full blur-3xl pointer-events-none"></div>

                {/* Top Window Bar with Animated Brand Emblem */}
                <div className="flex items-center justify-between pb-5 mb-6 border-b border-white/10">
                  <div className="flex items-center gap-3">
                    <div className="relative">
                      <img
                        src={logo}
                        alt="WebTech Illusion Studio"
                        className="w-10 h-10 rounded-full object-cover border border-white/25 shadow-md group-hover:scale-105 transition-transform duration-300"
                      />
                      <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-emerald-400 border-2 border-[#090d16] animate-pulse"></span>
                    </div>
                    <div>
                      <span className="block text-xs font-bold text-white tracking-wide">WebTech Illusion</span>
                      <span className="block text-[10px] font-mono text-sky-300/90">studio.webtechillusion.com</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80"></span>
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80"></span>
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80"></span>
                  </div>
                </div>

                {/* Metrics Row */}
                <div className="grid grid-cols-3 gap-3 mb-6">
                  {[
                    { value: <Counter end={150} suffix="+" />, label: 'Shipped', accent: 'text-white' },
                    { value: <Counter end={50} suffix="+" />, label: 'Clients', accent: 'text-sky-400' },
                    { value: <Counter end={5} suffix="+" />, label: 'Years Exp.', accent: 'text-emerald-400' },
                  ].map((s, i) => (
                    <div key={i} className="rounded-2xl bg-white/[0.04] border border-white/10 p-3.5 text-center hover:bg-white/[0.08] hover:border-white/20 transition-all duration-300">
                      <div className={`text-xl sm:text-2xl font-extrabold ${s.accent}`}>{s.value}</div>
                      <p className="text-[10px] uppercase tracking-[0.1em] text-slate-400 font-semibold mt-1">{s.label}</p>
                    </div>
                  ))}
                </div>

                {/* Capabilities 2x2 Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
                  {[
                    { icon: <FiCode className="w-4 h-4" />, title: 'Web Engineering', desc: 'React, Next.js & Node', color: 'text-sky-400 bg-sky-500/10 border-sky-500/20' },
                    { icon: <FiSmartphone className="w-4 h-4" />, title: 'Mobile Apps', desc: 'iOS & Android native UX', color: 'text-indigo-400 bg-indigo-500/10 border-indigo-500/20' },
                    { icon: <FiShoppingCart className="w-4 h-4" />, title: 'E-Commerce', desc: 'High-converting stores', color: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20' },
                    { icon: <FiTrendingUp className="w-4 h-4" />, title: 'SEO & Ads Growth', desc: 'Data-driven ROI funnels', color: 'text-amber-400 bg-amber-500/10 border-amber-500/20' },
                  ].map((card, i) => (
                    <div key={i} className="rounded-xl bg-white/[0.03] border border-white/10 p-3.5 hover:border-blue-400/40 hover:bg-white/[0.07] hover:-translate-y-0.5 transition-all duration-300 group/card flex items-start gap-3">
                      <div className={`w-9 h-9 rounded-lg border flex items-center justify-center shrink-0 group-hover/card:scale-110 transition-transform ${card.color}`}>
                        {card.icon}
                      </div>
                      <div>
                        <h3 className="text-xs font-bold text-white">{card.title}</h3>
                        <p className="text-[11px] text-slate-400 mt-0.5">{card.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Bottom Studio Strip */}
                <div className="rounded-2xl bg-gradient-to-r from-[#1e293b] to-[#0f172a] border border-white/10 p-4 flex items-center justify-between gap-4 relative overflow-hidden">
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.12em] text-slate-400 mb-1">Client Rating</p>
                    <div className="flex items-center gap-2">
                      <span className="text-2xl font-extrabold text-white">5.0</span>
                      <div className="flex gap-0.5">
                        {[...Array(5)].map((_, i) => (
                          <FiStar key={i} className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                        ))}
                      </div>
                    </div>
                  </div>
                  <div className="h-8 w-px bg-white/10"></div>
                  <div className="text-right">
                    <p className="text-[10px] uppercase tracking-[0.12em] text-slate-400 mb-1">Avg. Speed</p>
                    <span className="text-xl font-extrabold text-emerald-400">0.3s Load</span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* --- 2. TECH STACK MARQUEE --- */}
      <section className="py-8 bg-white border-y border-[#dfeafc] overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 mb-4 flex items-center justify-between">
          <p className="text-xs font-mono uppercase tracking-widest text-[#9ca3af]">
            Powered by Modern Technologies & Cloud Infrastructure
          </p>
          <span className="text-xs font-mono text-[#2563eb] hidden sm:inline-block">Production-Grade Ecosystem</span>
        </div>
        <div className="flex overflow-hidden relative">
          <div className="animate-marquee gap-6 py-2">
            {[...techLogos, ...techLogos].map((tech, i) => (
              <div
                key={i}
                className="flex items-center gap-2.5 px-4 py-2 rounded-xl bg-[#f3f8ff] border border-[#dfeafc] shrink-0 hover:border-[#2563eb] transition-colors"
              >
                <span className="w-2 h-2 rounded-full" style={{ background: tech.color }}></span>
                <span className="text-sm font-bold text-[#0f172a]">{tech.name}</span>
                <span className="text-[10px] px-2 py-0.5 rounded bg-[#edf4ff] text-[#64748b] font-mono">{tech.tag}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- 3. SERVICES GRID --- */}
      <section className="py-24 px-6 lg:px-8 max-w-7xl mx-auto">
        <Reveal>
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="section-badge">
              <FiLayers className="w-3.5 h-3.5 text-[#2563eb]" /> Comprehensive Capabilities
            </span>
            <div className="divider"></div>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-[#090d16] tracking-tight leading-tight mt-2">
              End-to-End Technology <br />
              <span className="text-[#2563eb]">Built for Modern Scale</span>
            </h2>
            <p className="text-slate-500 text-base sm:text-lg mt-4 leading-relaxed">
              From initial concept wireframes to enterprise deployment and AI automation, we craft robust digital systems designed to outperform competitors.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            {
              icon: <FiCode className="w-6 h-6" />,
              title: 'Custom Web & SaaS Development',
              desc: 'High-speed, responsive, progressive web applications and enterprise platforms built with React 19, Next.js, and Node.js.',
              features: ['Sub-second page load speeds', 'Custom API & microservices', 'Modular component design systems'],
              iconBg: '#fef3c7', iconColor: '#d97706',
            },
            {
              icon: <FiSmartphone className="w-6 h-6" />,
              title: 'Mobile App Engineering',
              desc: 'Native iOS, Android, and cross-platform mobile applications engineered for high retention and seamless UX.',
              features: ['React Native & Flutter builds', 'Offline-first synchronization', 'Biometric & Push Notifications'],
              iconBg: '#dbeafe', iconColor: '#2563eb',
            },
            {
              icon: <FiCpu className="w-6 h-6" />,
              title: 'AI & Intelligent Automation',
              desc: 'Integrate LLMs, custom AI chatbots, predictive analytics, and automated data pipelines into your workflows.',
              features: ['Custom RAG Knowledge Bases', 'Automated Customer Operations', 'OpenAI & Claude LLM integration'],
              iconBg: '#ede9fe', iconColor: '#7c3aed',
            },
            {
              icon: <FiShoppingCart className="w-6 h-6" />,
              title: 'High-Conversion E-Commerce',
              desc: 'Modern online stores engineered for maximum conversions, fast checkouts, and seamless payment integration.',
              features: ['Custom checkout funnels', 'Stripe & Razorpay multi-currency', 'Inventory & ERP sync'],
              iconBg: '#fce7f3', iconColor: '#db2777',
            },
            {
              icon: <FiCloud className="w-6 h-6" />,
              title: 'Cloud Architecture & DevOps',
              desc: 'Scalable AWS, Azure, and GCP cloud infrastructure with automated CI/CD pipelines and 24/7 reliability.',
              features: ['Zero-downtime deployment', 'Docker & Kubernetes orchestration', 'Automated security monitoring'],
              iconBg: '#d1fae5', iconColor: '#059669',
            },
            {
              icon: <FiTrendingUp className="w-6 h-6" />,
              title: 'Technical SEO & Growth',
              desc: 'Full-funnel digital strategy, on-page schema optimisation, Core Web Vitals, and organic ranking growth.',
              features: ['Schema.org JSON-LD structured data', 'Performance & Speed Auditing', 'Conversion Rate Optimisation'],
              iconBg: '#fef9c3', iconColor: '#ca8a04',
            },
          ].map((service, index) => (
            <Reveal key={index} delay={index * 70}>
              <div className="studio-card group p-7 rounded-2xl h-full flex flex-col justify-between">
                <div>
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center mb-6 group-hover:scale-105 transition-transform"
                    style={{ background: service.iconBg, color: service.iconColor }}
                  >
                    {service.icon}
                  </div>
                  <h3 className="text-lg font-bold text-[#090d16] mb-2.5">{service.title}</h3>
                  <p className="text-slate-500 text-sm leading-relaxed mb-6">{service.desc}</p>
                  <ul className="space-y-2.5 mb-7 text-xs text-slate-600 font-medium">
                    {service.features.map((f, fi) => (
                      <li key={fi} className="flex items-center gap-2">
                        <span className="w-4 h-4 rounded-full flex items-center justify-center text-[10px]" style={{ background: service.iconBg, color: service.iconColor }}>✓</span>
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
                <Link
                  to="/services"
                  className="inline-flex items-center text-xs font-bold transition-colors mt-auto pt-4 border-t border-slate-100"
                  style={{ color: service.iconColor }}
                >
                  Explore Service Details
                  <FiArrowRight className="w-4 h-4 ml-1.5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* --------- 4. PROJECT ESTIMATOR --------- */}
      <section className="py-24 px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="rounded-3xl border border-[#dfeafc] bg-white p-8 sm:p-12 shadow-sm relative overflow-hidden">
          {/* Subtle top-right decoration */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#2563eb]/5 rounded-bl-full pointer-events-none"></div>

          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="section-badge">Interactive Scope Estimator</span>
            <div className="divider"></div>
            <h2 className="text-3xl sm:text-4xl font-black text-[#0f172a] mt-2">
              Estimate Your Next <span className="text-[#2563eb]">Project Scope</span>
            </h2>
            <p className="text-[#6b7280] text-sm mt-2">
              Select your requirements to instantly generate estimated timelines, architecture deliverables, and scope blueprints.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Controls */}
            <div className="lg:col-span-7 space-y-6">
              {/* Step 1 */}
              <div>
                <label className="block text-xs font-bold text-[#6b7280] uppercase tracking-wider mb-3">
                  1. Select Project Archetype
                </label>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { id: 'web-app',    label: 'Web Platform / SaaS', icon: 'Web' },
                    { id: 'mobile-app', label: 'iOS & Android App',   icon: 'App' },
                    { id: 'ecommerce',  label: 'E-Commerce Store',    icon: 'Shop' },
                    { id: 'ai-solution',label: 'AI & Custom LLM',     icon: 'AI' },
                  ].map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSelectedProjectType(item.id)}
                      className={`p-4 rounded-2xl border text-left flex items-center gap-3 transition-all cursor-pointer ${
                        selectedProjectType === item.id
                          ? 'bg-[#f3f8ff] border-[#2563eb] shadow-sm'
                          : 'bg-[#f3f8ff] border-[#dfeafc] hover:border-[#2563eb]/50'
                      }`}
                    >
                      <span className="text-2xl">{item.icon}</span>
                      <div>
                        <div className="text-xs font-bold text-[#0f172a]">{item.label}</div>
                        <div className="text-[11px] text-[#9ca3af]">Production ready</div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Step 2 */}
              <div>
                <label className="block text-xs font-bold text-[#6b7280] uppercase tracking-wider mb-3">
                  2. Select Key Features & Modules
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {featureOptions.map((feat) => {
                    const active = selectedFeatures.includes(feat.id);
                    return (
                      <button
                        key={feat.id}
                        type="button"
                        onClick={() => toggleFeature(feat.id)}
                        className={`p-3 rounded-xl border text-left flex items-center justify-between text-xs font-medium transition-all cursor-pointer ${
                          active
                            ? 'bg-[#f3f8ff] border-[#2563eb] text-[#0f172a] font-bold'
                            : 'bg-[#f3f8ff] border-[#dfeafc] text-[#6b7280] hover:border-[#2563eb]/50'
                        }`}
                      >
                        <span className="flex items-center gap-2">
                          <span>{feat.icon}</span>
                          <span>{feat.label}</span>
                        </span>
                        <span
                          className="w-4 h-4 rounded-full flex items-center justify-center text-[10px]"
                          style={{ background: active ? '#2563eb' : '#dfeafc', color: active ? 'white' : 'transparent' }}
                        >✓</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 3 */}
              <div>
                <label className="block text-xs font-bold text-[#6b7280] uppercase tracking-wider mb-3">
                  3. Delivery Velocity
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-3">
                  {[
                    { id: 'express',    label: 'Express Sprint',   time: '2-3 Weeks' },
                    { id: 'standard',   label: 'Standard Agile',   time: '4-6 Weeks' },
                    { id: 'enterprise', label: 'Enterprise Scale', time: '8+ Weeks' },
                  ].map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setSelectedTimeline(t.id)}
                      className={`p-3 rounded-xl border text-center transition-all cursor-pointer ${
                        selectedTimeline === t.id
                          ? 'bg-[#f3f8ff] border-[#2563eb] shadow-sm'
                          : 'bg-[#f3f8ff] border-[#dfeafc] hover:border-[#2563eb]/50'
                      }`}
                    >
                      <div className="text-xs font-bold text-[#0f172a]">{t.label}</div>
                      <div className="text-[11px] text-[#2563eb] mt-0.5 font-medium">{t.time}</div>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Summary card */}
            <div className="lg:col-span-5 bg-[#f3f8ff] rounded-2xl border border-[#dfeafc] p-6 space-y-5">
              <div className="border-b border-[#dfeafc] pb-4">
                <span className="text-[11px] font-mono text-[#2563eb] uppercase tracking-widest">Scope Blueprint</span>
                <h3 className="text-xl font-bold text-[#0f172a] mt-1">{currentEstimator.name}</h3>
                <p className="text-xs text-[#9ca3af] mt-1">Full source code ownership + 30-day warranty included.</p>
              </div>
              <div className="space-y-3 text-xs">
                {[
                  { label: 'Included Modules',        value: `${selectedFeatures.length} Feature Pods`,  color: '#0f172a' },
                  { label: 'Development Velocity',    value: `${selectedTimeline} Pace`,               color: '#2563eb' },
                  { label: 'Architecture',             value: 'React 19 / Node / Cloud',                 color: '#059669' },
                  { label: 'SEO & Core Web Vitals',   value: 'Built-In (A+ Grade)',                     color: '#7c3aed' },
                ].map((row, i) => (
                  <div key={i} className="flex justify-between py-2 border-b border-[#edf4ff]">
                    <span className="text-[#9ca3af]">{row.label}</span>
                    <span className="font-bold capitalize" style={{ color: row.color }}>{row.value}</span>
                  </div>
                ))}
              </div>
              <div className="p-4 rounded-xl bg-white border border-[#dfeafc] text-center">
                <p className="text-xs text-[#6b7280]">Ready to discuss details and receive a binding milestone quote?</p>
                <button
                  type="button"
                  onClick={scrollToConsultation}
                  className="w-full mt-3 py-3 bg-[#0f172a] hover:bg-[#2d2d3a] text-white font-bold text-xs rounded-xl transition-all cursor-pointer"
                >
                  Request Custom Proposal
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- 5. WHY CHOOSE US --- */}
      <section className="py-28 px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="section-badge">The WebTech Illusion Difference</span>
            <div className="divider text-left" style={{ margin: '16px 0' }}></div>
            <h2 className="text-3xl sm:text-5xl font-black text-[#0f172a] tracking-tight leading-tight">
              Why Forward-Thinking <br />
              <span className="text-[#2563eb]">Brands Choose Us</span>
            </h2>
            <p className="text-[#6b7280] text-base mt-4 leading-relaxed">
              We eliminate the traditional agency bloat. You work directly with experienced software engineers, UI specialists, and cloud architects who care about code quality, velocity, and measurable business outcomes.
            </p>
            <div className="space-y-4 mt-8">
              {[
                { title: 'Lightning Speed & Clean Code',     desc: 'Modular, test-covered code designed for sub-second performance and effortless future scaling.' },
                { title: 'AI-First Capabilities Built-In',  desc: 'Intelligent LLMs and automation integrated into your product to save hundreds of operational hours.' },
                { title: '100% Code & IP Ownership',        desc: 'Zero vendor lock-in. All repositories, docs, designs, and deployments are 100% yours.' },
                { title: 'Direct Engineer Access',          desc: 'No confusing middlemen. You communicate directly with engineering leads and inspect live sprint demos.' },
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-4 p-4 rounded-2xl bg-white border border-[#dfeafc] shadow-sm hover:border-[#2563eb] transition-colors">
                  <div className="w-8 h-8 rounded-xl bg-[#edf4ff] text-[#2563eb] flex items-center justify-center shrink-0 mt-0.5 font-bold text-sm">✓</div>
                  <div>
                    <h3 className="text-sm font-bold text-[#0f172a]">{item.title}</h3>
                    <p className="text-xs text-[#6b7280] mt-1 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Comparison table */}
          <div className="bg-white rounded-3xl border border-[#dfeafc] p-6 sm:p-8 shadow-sm">
            <h3 className="text-lg font-bold text-[#0f172a] mb-1">Agency Comparison</h3>
            <p className="text-xs text-[#9ca3af] mb-6">How we compare against traditional agencies & freelance setups.</p>
            <div className="space-y-3 text-xs">
              {[
                { feature: 'Delivery Velocity',           traditional: 'Slow (months of overhead)',     illusion: 'Rapid 2-Week Sprints' },
                { feature: 'Engineering Direct Access',   traditional: 'Account managers only',         illusion: 'Direct Lead Engineers' },
                { feature: 'Code Quality & Web Vitals',   traditional: 'Often bloated themes',          illusion: 'Sub-second Clean Code' },
                { feature: 'SEO & Structured Data',       traditional: 'Basic plugin add-on',           illusion: 'Full Schema Built-in' },
                { feature: 'Post-Launch Support',         traditional: 'Expensive hourly retainers',    illusion: '30-Day Free + SLAs' },
              ].map((row, i) => (
                <div key={i} className="p-4 rounded-xl bg-[#f3f8ff] border border-[#edf4ff] space-y-2">
                  <div className="font-bold text-[#0f172a]">{row.feature}</div>
                  <div className="grid grid-cols-2 gap-2 text-[11px]">
                    <div className="text-[#9ca3af] flex items-center gap-1.5">
                      <span className="text-rose-400">✕</span> {row.traditional}
                    </div>
                    <div className="text-emerald-600 font-bold flex items-center gap-1.5">
                      <span>✓</span> {row.illusion}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* --- 6. CASE STUDIES --- */}
      <section className="py-24 px-6 lg:px-8 max-w-7xl mx-auto">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
            <div>
              <span className="section-badge">Proven Results</span>
              <div className="divider text-left" style={{ margin: '14px 0' }}></div>
              <h2 className="text-3xl sm:text-5xl font-extrabold text-[#090d16] tracking-tight leading-tight">
                Featured Case Studies &amp;<br />
                <span className="text-[#2563eb]">Client Success Stories</span>
              </h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {[
                { id: 'all',         label: 'All Work' },
                { id: 'web-app',     label: 'Web Platforms' },
                { id: 'ecommerce',   label: 'E-Commerce' },
                { id: 'mobile-app',  label: 'Mobile Apps' },
                { id: 'ai-solution', label: 'AI Solutions' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveWorkFilter(tab.id)}
                  className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer border ${
                    activeWorkFilter === tab.id
                      ? 'bg-[#090d16] text-white border-[#090d16] shadow-xs'
                      : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300 hover:text-slate-900'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredProjects.map((project, idx) => (
            <Reveal key={project.id} delay={idx * 70}>
              <div className="studio-card rounded-2xl p-7 group flex flex-col justify-between h-full">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-semibold px-3 py-1 rounded-full bg-blue-50 text-[#2563eb] border border-blue-100">
                      {project.categoryLabel}
                    </span>
                    <span className="text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-100 px-3 py-1 rounded-full">
                      {project.metrics}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-[#090d16] mb-2.5 group-hover:text-[#2563eb] transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-slate-500 text-sm leading-relaxed mb-6">{project.desc}</p>
                  <div className="flex flex-wrap gap-2 mb-7">
                    {project.tech.map((t, ti) => (
                      <span key={ti} className="px-2.5 py-1 rounded-lg bg-slate-50 text-slate-600 text-[11px] font-mono border border-slate-200">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-xs text-slate-400 font-mono">
                    Performance: <b className="text-[#2563eb]">{project.speed}</b>
                  </span>
                  <Link to="/projects" className="text-xs font-bold text-[#090d16] hover:text-[#2563eb] flex items-center gap-1 transition-colors">
                    Explore Case Details <FiArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* --- 7. DEVELOPMENT ROADMAP --- */}
      <section className="py-16 px-6 lg:px-8 max-w-7xl mx-auto">
        <Reveal>
          <div className="rounded-3xl bg-[#090d16] p-10 sm:p-16 border border-slate-800 relative overflow-hidden">
            <div className="absolute -top-24 right-0 w-72 h-72 bg-[#2563eb]/15 rounded-full blur-3xl pointer-events-none"></div>
            <div className="text-center max-w-2xl mx-auto mb-14 relative">
              <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 text-sky-300 text-[11px] font-bold uppercase tracking-wider border border-white/10">
                Battle-Tested Methodology
              </span>
              <h2 className="text-3xl sm:text-5xl font-extrabold text-white mt-4">
                How We Deliver <span className="text-[#60a5fa]">Excellence</span>
              </h2>
              <p className="text-slate-400 text-sm sm:text-base mt-3">
                Our transparent 4-stage engineering sprint ensures zero surprises, on-time delivery, and bulletproof software.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 relative">
              {[
                { step: '01', title: 'Strategic Discovery',   badge: 'Blueprint Phase',  desc: 'Deep dive into your business goals, target audience, technical architecture, and interactive Figma wireframing.' },
                { step: '02', title: 'UI/UX & Prototyping',   badge: 'Design System',    desc: 'High-fidelity visual design, responsive design systems, micro-interactions, and clickable user journey prototypes.' },
                { step: '03', title: 'Agile Full-Stack Code', badge: 'Sprint Reviews',   desc: 'Sprint-based engineering using modern clean code patterns, automated QA testing, and bi-weekly client demos.' },
                { step: '04', title: 'Zero-Downtime Launch',  badge: 'Production 24/7',  desc: 'Production deployment, speed optimisation, Google SEO indexing, and 30-day comprehensive warranty.' },
              ].map((item, i) => (
                <div
                  key={i}
                  className="p-6 rounded-2xl bg-white/[0.04] border border-white/10 hover:border-blue-500/40 hover:bg-white/[0.07] transition-all duration-300"
                >
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-2xl font-extrabold text-[#60a5fa] font-mono">{item.step}</span>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/10 text-slate-300">{item.badge}</span>
                  </div>
                  <h3 className="text-base font-bold text-white mb-2">{item.title}</h3>
                  <p className="text-xs text-slate-400 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      {/* --------- 8. ENGAGEMENT MODELS & STANDARDS --------- */}
      <section className="py-28 px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="section-badge">How We Partner</span>
          <div className="divider"></div>
          <h2 className="text-3xl sm:text-5xl font-black text-[#0f172a] mt-2">
            Flexible <span className="text-[#2563eb]">Engagement Models</span>
          </h2>
          <p className="text-[#6b7280] text-sm sm:text-base mt-3">
            Choose the collaboration model that fits your product stage, timeline, and technical requirements.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch mb-16">
          {/* Model 1: Fixed-Scope */}
          <div className="p-8 rounded-3xl bg-white border border-[#dfeafc] shadow-sm hover:shadow-md hover:border-[#2563eb] transition-all flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-5">
                <div className="w-12 h-12 rounded-2xl bg-[#edf4ff] text-[#2563eb] flex items-center justify-center">
                  <FiTarget className="w-6 h-6" />
                </div>
                <span className="text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-[#f3f8ff] text-[#2563eb] border border-[#dfeafc]">
                  Fixed Scope
                </span>
              </div>
              <h3 className="text-xl font-bold text-[#0f172a] mb-2">Project-Based Delivery</h3>
              <p className="text-xs text-[#6b7280] leading-relaxed mb-6">
                Best for MVPs, full-scale corporate websites, web applications, and e-commerce stores with well-defined scopes and deliverables.
              </p>

              <div className="space-y-3 pt-4 border-t border-[#edf4ff] mb-8">
                {[
                  'Milestone-based delivery & transparent quotes',
                  'Bi-weekly staging demos & sprint reviews',
                  '100% full source code & design IP ownership',
                  '30-day complimentary post-launch warranty',
                  'Strict timeline & SLA commitments',
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 text-xs text-[#4b5563]">
                    <FiCheck className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <div className="text-[11px] text-[#9ca3af] font-medium mb-3">Timeline: <b className="text-[#0f172a]">2 - 6 Weeks typical</b></div>
              <button
                type="button"
                onClick={scrollToConsultation}
                className="w-full py-3.5 px-4 rounded-xl border border-[#dfeafc] bg-[#f3f8ff] hover:bg-[#2563eb] hover:text-white hover:border-[#2563eb] text-[#0f172a] text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer group"
              >
                <span>Start a Fixed Project</span>
                <FiArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>

          {/* Model 2: Dedicated Developers (Highlighted) */}
          <div className="p-8 rounded-3xl bg-white border-2 border-[#2563eb] shadow-xl relative flex flex-col justify-between">
            <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-[#2563eb] text-white text-[11px] font-bold tracking-wide uppercase shadow-sm">
              Most Popular for Scaling
            </div>
            <div>
              <div className="flex items-center justify-between mb-5 mt-2">
                <div className="w-12 h-12 rounded-2xl bg-[#2563eb] text-white flex items-center justify-center shadow-md">
                  <FiUsers className="w-6 h-6" />
                </div>
                <span className="text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-[#dbeafe] text-[#1d4ed8]">
                  Full-Time Squad
                </span>
              </div>
              <h3 className="text-xl font-bold text-[#0f172a] mb-2">Dedicated Tech Team</h3>
              <p className="text-xs text-[#6b7280] leading-relaxed mb-6">
                Scale your engineering capacity with dedicated senior full-stack developers, mobile engineers, and UI specialists working directly with your team.
              </p>

              <div className="space-y-3 pt-4 border-t border-[#edf4ff] mb-8">
                {[
                  'Hand-picked senior engineers matched to your stack',
                  'Direct Slack, Git repository & daily standup access',
                  'Flexible ramp-up or ramp-down (2-week notice)',
                  'Lead architect review & code quality assurance',
                  'Zero hiring, payroll, or administrative overhead',
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 text-xs text-[#0f172a] font-medium">
                    <FiCheck className="w-4 h-4 text-[#2563eb] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <div className="text-[11px] text-[#9ca3af] font-medium mb-3">Commitment: <b className="text-[#0f172a]">Monthly Dedicated Retainer</b></div>
              <button
                type="button"
                onClick={scrollToConsultation}
                className="w-full py-3.5 px-4 rounded-xl bg-[#2563eb] hover:bg-[#1d4ed8] text-white text-xs font-bold transition-all flex items-center justify-center gap-2 shadow-md cursor-pointer group"
              >
                <span>Hire Dedicated Developers</span>
                <FiArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>

          {/* Model 3: Retainer & Continuous Support */}
          <div className="p-8 rounded-3xl bg-white border border-[#dfeafc] shadow-sm hover:shadow-md hover:border-[#2563eb] transition-all flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-5">
                <div className="w-12 h-12 rounded-2xl bg-[#ecfdf5] text-emerald-600 flex items-center justify-center">
                  <FiTrendingUp className="w-6 h-6" />
                </div>
                <span className="text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-[#f3f8ff] text-emerald-700 border border-[#dfeafc]">
                  Continuous Growth
                </span>
              </div>
              <h3 className="text-xl font-bold text-[#0f172a] mb-2">Growth & Maintenance</h3>
              <p className="text-xs text-[#6b7280] leading-relaxed mb-6">
                Ongoing feature iteration, 24/7 uptime monitoring, Core Web Vitals speed optimization, security updates, and active technical maintenance.
              </p>

              <div className="space-y-3 pt-4 border-t border-[#edf4ff] mb-8">
                {[
                  'Reserved monthly engineering & design hours',
                  '24/7 uptime & server monitoring with incident alerts',
                  'Regular security patches & dependency updates',
                  'SEO performance, speed audits & Core Web Vitals',
                  'Priority bug fixing & technical advisory',
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 text-xs text-[#4b5563]">
                    <FiCheck className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <div className="text-[11px] text-[#9ca3af] font-medium mb-3">Commitment: <b className="text-[#0f172a]">Flexible Monthly Support</b></div>
              <button
                type="button"
                onClick={scrollToConsultation}
                className="w-full py-3.5 px-4 rounded-xl border border-[#dfeafc] bg-[#f3f8ff] hover:bg-[#2563eb] hover:text-white hover:border-[#2563eb] text-[#0f172a] text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer group"
              >
                <span>Explore Retainer Plans</span>
                <FiArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        </div>

        {/* Enterprise Commitments Strip */}
        <div className="rounded-3xl bg-white border border-[#dfeafc] p-8 shadow-sm">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-[#edf4ff] text-[#2563eb] flex items-center justify-center shrink-0">
                <FiShield className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-[#0f172a]">100% IP Ownership</h4>
                <p className="text-[11px] text-[#6b7280] mt-0.5 leading-relaxed">
                  All source code, repositories, and design assets belong to you from day one.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-[#edf4ff] text-[#2563eb] flex items-center justify-center shrink-0">
                <FiClock className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-[#0f172a]">Milestone SLA Delivery</h4>
                <p className="text-[11px] text-[#6b7280] mt-0.5 leading-relaxed">
                  Guaranteed bi-weekly sprint deliverables with live private staging demos.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-[#edf4ff] text-[#2563eb] flex items-center justify-center shrink-0">
                <FiLock className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-[#0f172a]">Strict NDAs & Security</h4>
                <p className="text-[11px] text-[#6b7280] mt-0.5 leading-relaxed">
                  Mutual NDAs signed before discovery with OWASP-compliant coding practices.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-[#edf4ff] text-[#2563eb] flex items-center justify-center shrink-0">
                <FiZap className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-[#0f172a]">Direct Tech Lead Access</h4>
                <p className="text-[11px] text-[#6b7280] mt-0.5 leading-relaxed">
                  Direct communication with lead engineers via Slack, WhatsApp, and Git.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --------- 9. FAQ --------- */}
      <section className="py-24 px-6 lg:px-8 max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <span className="section-badge">Common Inquiries</span>
          <div className="divider"></div>
          <h2 className="text-3xl sm:text-5xl font-black text-[#0f172a] mt-2">
            Frequently Asked <span className="text-[#2563eb]">Questions</span>
          </h2>
          <p className="text-[#6b7280] text-sm mt-2">Everything you need to know about starting a project with us.</p>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, i) => {
            const isOpen = openFaq === i;
            return (
              <div
                key={i}
                className={`rounded-2xl border overflow-hidden transition-all ${
                  isOpen ? 'border-[#2563eb] bg-white shadow-sm' : 'border-[#dfeafc] bg-white'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : i)}
                  className="w-full p-6 text-left flex items-center justify-between gap-4 cursor-pointer"
                >
                  <span className="font-bold text-sm sm:text-base text-[#0f172a]">{faq.q}</span>
                  <span
                    className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 text-sm font-bold transition-all ${
                      isOpen ? 'bg-[#2563eb] text-white rotate-180' : 'bg-[#edf4ff] text-[#2563eb]'
                    }`}
                  >⌃</span>
                </button>
                {isOpen && (
                  <div className="px-6 pb-6 text-xs sm:text-sm text-[#6b7280] leading-relaxed border-t border-[#edf4ff] pt-4">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* --------- 10. CONSULTATION FORM --------- */}
      <section id="consultation-section" className="py-24 px-6 lg:px-8 max-w-7xl mx-auto">
        <Reveal>
        <div className="rounded-3xl border border-slate-200 bg-white p-8 sm:p-14 shadow-[0_12px_40px_-16px_rgba(15,23,42,0.08)] relative overflow-hidden">
          {/* Gold corner glow */}
          <div className="absolute top-0 left-0 w-96 h-96 bg-[#2563eb]/5 rounded-br-full pointer-events-none"></div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative">
            {/* Left info */}
            <div className="lg:col-span-5 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#edf4ff] border border-[#dfeafc] text-[#2563eb] text-xs font-bold">
                Fast 2–4 Hr Response Guarantee
              </div>

              <h2 className="text-3xl sm:text-4xl font-black text-[#0f172a] leading-tight">
                Let's Build Something <br />
                <span className="text-[#2563eb]">Extraordinary Together</span>
              </h2>

              <p className="text-[#6b7280] text-sm leading-relaxed">
                Have an upcoming project or need high-performance digital engineering? Tell us about your vision and our lead architect will prepare a tailored proposal.
              </p>

              <div className="space-y-3 text-xs font-medium">
                <a
                  href="tel:+917379118083"
                  className="flex items-center gap-3 p-3.5 rounded-xl bg-[#f3f8ff] border border-[#dfeafc] hover:border-[#2563eb] transition-colors"
                >
                  <div className="w-8 h-8 rounded-lg bg-[#edf4ff] text-[#2563eb] flex items-center justify-center shrink-0">
                    <FiPhone className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[#9ca3af] text-[11px]">Direct Phone Call</div>
                    <div className="font-bold text-[#0f172a]">+91 73791 18083</div>
                  </div>
                </a>

                <a
                  href="https://wa.me/917379118083"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3 p-3.5 rounded-xl bg-[#f3f8ff] border border-[#dfeafc] hover:border-emerald-400 transition-colors"
                >
                  <div className="w-8 h-8 rounded-lg bg-[#d1fae5] text-emerald-600 flex items-center justify-center shrink-0">
                    <FiMessageCircle className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[#9ca3af] text-[11px]">WhatsApp Chat</div>
                    <div className="font-bold text-emerald-600">Chat with Engineering Lead →</div>
                  </div>
                </a>

                <div className="flex items-center gap-3 p-3.5 rounded-xl bg-[#f3f8ff] border border-[#dfeafc]">
                  <div className="w-8 h-8 rounded-lg bg-[#edf4ff] text-[#2563eb] flex items-center justify-center shrink-0">
                    <FiMapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[#9ca3af] text-[11px]">Global Headquarters</div>
                    <div className="font-bold text-[#0f172a]">16/1033 Road, Sector 16, Indira Nagar, Lucknow, Uttar Pradesh 226016</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Form */}
            <div className="lg:col-span-7 bg-[#f3f8ff] rounded-2xl border border-[#dfeafc] p-6 sm:p-8">
              <h3 className="text-lg font-bold text-[#0f172a] mb-1">Get Free Technical Advisory</h3>
              <p className="text-xs text-[#9ca3af] mb-6">Fill in details below and receive initial architecture insights + NDA.</p>

              {submitSuccess && (
                <div className="p-4 mb-5 rounded-xl bg-[#d1fae5] border border-emerald-200 text-emerald-700 text-xs font-medium">
                  {submitSuccess}
                </div>
              )}
              {submitError && (
                <div className="p-4 mb-5 rounded-xl bg-red-50 border border-red-200 text-red-600 text-xs font-medium">
                  {submitError}
                </div>
              )}

              <form onSubmit={handleContactSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#4b5563] mb-1">Your Name *</label>
                    <input
                      type="text" required value={contactForm.name}
                      onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                      placeholder="e.g. Alex Morgan"
                      className="w-full px-4 py-2.5 bg-white border border-[#dfeafc] rounded-xl text-xs text-[#0f172a] placeholder-[#cbd5e1] focus:outline-none focus:border-[#2563eb] transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#4b5563] mb-1">Phone Number *</label>
                    <input
                      type="tel" required value={contactForm.phone}
                      onChange={(e) => setContactForm({ ...contactForm, phone: e.target.value })}
                      placeholder="+91 98765 43210"
                      className="w-full px-4 py-2.5 bg-white border border-[#dfeafc] rounded-xl text-xs text-[#0f172a] placeholder-[#cbd5e1] focus:outline-none focus:border-[#2563eb] transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#4b5563] mb-1">Email Address</label>
                    <input
                      type="email" value={contactForm.email}
                      onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                      placeholder="alex@company.com"
                      className="w-full px-4 py-2.5 bg-white border border-[#dfeafc] rounded-xl text-xs text-[#0f172a] placeholder-[#cbd5e1] focus:outline-none focus:border-[#2563eb] transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#4b5563] mb-1">Service Required</label>
                    <select
                      value={contactForm.service}
                      onChange={(e) => setContactForm({ ...contactForm, service: e.target.value })}
                      className="w-full px-4 py-2.5 bg-white border border-[#dfeafc] rounded-xl text-xs text-[#0f172a] focus:outline-none focus:border-[#2563eb] transition-colors"
                    >
                      <option value="web-development">Custom Web / SaaS Platform</option>
                      <option value="mobile-app">iOS / Android Mobile App</option>
                      <option value="ecommerce">E-Commerce Storefront</option>
                      <option value="ai-solutions">AI & Automation Integration</option>
                      <option value="cloud-devops">Cloud Architecture & DevOps</option>
                      <option value="seo-growth">Full SEO & Growth Audit</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#4b5563] mb-1">Project Overview / Goals</label>
                  <textarea
                    rows="3" value={contactForm.message}
                    onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                    placeholder="Briefly describe your goals, required features, or target launch timeline..."
                    className="w-full px-4 py-2.5 bg-white border border-[#dfeafc] rounded-xl text-xs text-[#0f172a] placeholder-[#cbd5e1] focus:outline-none focus:border-[#2563eb] transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="button-shine w-full py-3.5 bg-[#0f172a] hover:bg-[#2d2d3a] text-white font-bold text-xs rounded-xl shadow-sm transition-all disabled:opacity-50 cursor-pointer flex items-center justify-center gap-2"
                >
                  {submitting ? (
                    <span>Submitting...</span>
                  ) : (
                    <>
                      <span>Submit Request &amp; Get Free Consultation</span>
                      <FiSend className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
        </Reveal>
      </section>

      {/* --------- Floating Buttons --------- */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-2.5">
        {/* Scroll to Top Button */}
        {showScrollTop && (
          <button
            type="button"
            onClick={scrollToTop}
            className="w-12 h-12 bg-white hover:bg-slate-50 text-[#090d16] rounded-full flex items-center justify-center shadow-lg border border-slate-200 hover:border-slate-300 transition-all hover:scale-105 cursor-pointer"
            title="Back to Top"
          >
            <FiArrowUp className="w-5 h-5" />
          </button>
        )}
        
        {/* Call Button */}
        <a
          href="tel:+917379118083"
          className="w-12 h-12 bg-[#090d16] hover:bg-[#1e293b] text-white rounded-full flex items-center justify-center shadow-lg border border-white/10 transition-all hover:scale-105"
          title="Call +91 73791 18083"
        >
          <FiPhone className="w-5 h-5" />
        </a>
        
        {/* WhatsApp Button */}
        <a
          href="https://wa.me/917379118083"
          target="_blank"
          rel="noreferrer"
          className="w-12 h-12 bg-emerald-500 hover:bg-emerald-600 text-white rounded-full flex items-center justify-center shadow-lg transition-all hover:scale-105"
          title="WhatsApp Us"
        >
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488" />
          </svg>
        </a>
      </div>

      <Footer />
    </div>
  );
};

export default Home;

