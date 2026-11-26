import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  FiSearch, FiCalendar, FiUser, FiArrowRight,
  FiClock, FiEye, FiMessageCircle
} from 'react-icons/fi';
import Footer from '../components/Footer';
import apiConfig, { buildApiUrl } from '../config/api';

const categoryColors = {
  'web-development':  { bg: '#fef3c7', color: '#d97706' },
  'ui-ux-design':     { bg: '#ede9fe', color: '#7c3aed' },
  'digital-marketing':{ bg: '#d1fae5', color: '#059669' },
  'mobile-apps':      { bg: '#fce7f3', color: '#db2777' },
  'technology':       { bg: '#dbeafe', color: '#2563eb' },
};

const Blog = () => {
  const [searchTerm,         setSearchTerm]         = useState('');
  const [selectedCategory,   setSelectedCategory]   = useState('all');
  const [blogPosts,          setBlogPosts]          = useState([]);
  const [loading,            setLoading]            = useState(true);
  const [error,              setError]              = useState('');
  const [seoData,            setSeoData]            = useState(null);
  const [newsletterEmail,    setNewsletterEmail]    = useState('');
  const [newsletterMessage,  setNewsletterMessage]  = useState('');
  const [newsletterLoading,  setNewsletterLoading]  = useState(false);

  const categories = [
    { id: 'all',               label: 'All Posts' },
    { id: 'web-development',   label: 'Web Development' },
    { id: 'ui-ux-design',      label: 'UI/UX Design' },
    { id: 'digital-marketing', label: 'Digital Marketing' },
    { id: 'mobile-apps',       label: 'Mobile Apps' },
    { id: 'technology',        label: 'Technology' },
  ];

  useEffect(() => { fetchBlogs(); fetchSeoData(); }, [selectedCategory, searchTerm]);

  const handleNewsletterSubmit = async (e) => {
    e.preventDefault();
    setNewsletterLoading(true);
    setNewsletterMessage('');
    try {
      const res  = await fetch(apiConfig.endpoints.newsletter.subscribe, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: newsletterEmail })
      });
      const data = await res.json();
      if (!res.ok || !data.success) throw new Error(data.message || 'Unable to subscribe.');
      setNewsletterMessage(data.message || 'Thank you for subscribing!');
      setNewsletterEmail('');
    } catch (err) {
      setNewsletterMessage(err.message || 'Unable to subscribe. Please try again.');
    } finally {
      setNewsletterLoading(false);
    }
  };

  const fetchSeoData = async () => {
    try {
      const res = await fetch(buildApiUrl('api/seo/blog'));
      const data = await res.json();
      if (data.success && data.data) setSeoData(data.data);
    } catch (err) { /* silent */ }
  };

  const fetchBlogs = async () => {
    try {
      setLoading(true);
      const params = new URLSearchParams();
      if (selectedCategory !== 'all') params.append('category', selectedCategory);
      if (searchTerm)                 params.append('search', searchTerm);
      const res  = await fetch(`${buildApiUrl('api/blog')}?${params}`);
      const data = await res.json();
      if (data.success) setBlogPosts(data.data);
      else              setError('Failed to load blogs');
    } catch (err) {
      setError('Failed to load blogs');
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (d) =>
    new Date(d).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });

  const getCategoryStyle = (cat) =>
    categoryColors[cat] || { bg: '#edf4ff', color: '#2563eb' };

  return (
    <div className="min-h-screen bg-[#fafbfd]">

      {/* ------ Hero ------ */}
      <section className="relative pt-28 sm:pt-32 pb-12 sm:pb-16 overflow-hidden bg-studio-grid border-b border-slate-200/80">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(37,99,235,0.08),_transparent_55%)] pointer-events-none"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="animate-fadeIn">
            <span className="section-badge mb-5">Our Blog</span>
          </div>
          <h1 className="animate-slideUp text-3xl sm:text-5xl md:text-6xl font-extrabold text-[#090d16] mb-4 sm:mb-6 leading-tight break-words">
            Latest Insights &amp;<br />
            <span className="text-[#2563eb]">Expert Articles</span>
          </h1>
          <p className="animate-slideUp text-base sm:text-lg text-slate-600 mb-8 sm:mb-10 max-w-2xl mx-auto leading-relaxed" style={{ animationDelay: '90ms' }}>
            Stay updated with the latest trends, tips, and insights in web development, design, and digital marketing.
          </p>

          {/* Search */}
          <div className="animate-slideUp max-w-xl mx-auto relative px-2 sm:px-0" style={{ animationDelay: '160ms' }}>
            <FiSearch className="absolute left-6 sm:left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5 pointer-events-none" />
            <input
              type="text"
              placeholder="Search articles..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-6 py-3.5 sm:py-4 bg-white border border-slate-200 rounded-2xl text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-slate-900 transition-colors shadow-xs text-sm"
            />
          </div>

          {/* SEO banner */}
          {seoData?.ogImage && (
            <div className="mt-8 sm:mt-10 px-4">
              {seoData.ogImageLink ? (
                <a href={seoData.ogImageLink} target="_blank" rel="noopener noreferrer" className="inline-block hover:scale-105 transition-transform max-w-full">
                  <img src={seoData.ogImage} alt="Blog Banner" className="max-w-full sm:max-w-md mx-auto rounded-2xl shadow-lg border border-[#dfeafc]" />
                </a>
              ) : (
                <img src={seoData.ogImage} alt="Blog Banner" className="max-w-full sm:max-w-md mx-auto rounded-2xl shadow-lg border border-[#dfeafc]" />
              )}
            </div>
          )}
        </div>
      </section>

      {/* ------ Posts ------ */}
      <section className="py-12 sm:py-16 pb-20 sm:pb-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Category filters */}
          <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-8 sm:mb-12">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3.5 py-2 sm:px-5 sm:py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all border cursor-pointer ${
                  selectedCategory === cat.id
                    ? 'bg-[#0f172a] text-white border-[#0f172a]'
                    : 'bg-white text-[#6b7280] border-[#dfeafc] hover:border-[#2563eb] hover:text-[#0f172a]'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {loading ? (
              [...Array(6)].map((_, i) => (
                <div key={i} className="bg-white rounded-2xl overflow-hidden border border-[#dfeafc] animate-pulse">
                  <div className="aspect-square w-full bg-[#edf4ff]"></div>
                  <div className="p-6 space-y-3">
                    <div className="h-5 bg-[#edf4ff] rounded w-1/3"></div>
                    <div className="h-5 bg-[#edf4ff] rounded"></div>
                    <div className="h-4 bg-[#edf4ff] rounded w-3/4"></div>
                  </div>
                </div>
              ))
            ) : blogPosts.length > 0 ? (
              blogPosts.map((post) => {
                const catStyle = getCategoryStyle(post.category);
                return (
                  <article
                    key={post._id}
                    className="group bg-white rounded-2xl overflow-hidden border border-[#dfeafc] hover:border-[#2563eb] hover:shadow-md transition-all duration-300 flex flex-col"
                  >
                    <div className="relative aspect-square w-full overflow-hidden bg-[#edf4ff]">
                      <img
                        src={post.image}
                        alt={post.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute top-4 left-4">
                        <span
                          className="px-3 py-1 rounded-full text-xs font-semibold shadow-sm"
                          style={{ background: catStyle.bg, color: catStyle.color }}
                        >
                          {post.category ? post.category.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase()) : 'General'}
                        </span>
                      </div>
                    </div>

                    <div className="p-6">
                      {/* Tags */}
                      {post.tags && post.tags.length > 0 && (
                        <div className="flex flex-wrap gap-1.5 mb-2.5">
                          {post.tags.slice(0, 3).map((tag, idx) => (
                            <span key={idx} className="text-[11px] font-semibold bg-[#edf4ff] text-[#2563eb] px-2.5 py-0.5 rounded-full">
                              #{tag}
                            </span>
                          ))}
                        </div>
                      )}

                      <h2 className="text-lg font-bold text-[#0f172a] mb-2 group-hover:text-[#2563eb] transition-colors line-clamp-2">
                        {post.title}
                      </h2>
                      <p className="text-[#6b7280] text-sm mb-4 line-clamp-2 leading-relaxed">{post.excerpt}</p>

                      <div className="flex items-center justify-between text-xs text-[#9ca3af] mb-3">
                        <div className="flex items-center gap-1.5">
                          <FiUser className="w-3.5 h-3.5 text-[#2563eb]" />
                          {post.teamMember?.slug ? (
                            <Link
                              to={`/team/${post.teamMember.slug}`}
                              className="font-medium text-[#475569] hover:text-[#2563eb] underline-offset-2 hover:underline truncate max-w-[130px]"
                            >
                              {post.author || post.teamMember.name}
                            </Link>
                          ) : (
                            <span className="font-medium text-[#475569] truncate max-w-[130px]">{post.author}</span>
                          )}
                        </div>
                        <div className="flex items-center gap-1">
                          <FiCalendar className="w-3.5 h-3.5" />
                          <span>{formatDate(post.createdAt)}</span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between text-xs text-[#9ca3af] mb-4 pb-4 border-b border-[#edf4ff]">
                        <div className="flex items-center gap-1">
                          <FiClock className="w-3.5 h-3.5" /> {post.readTime}
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="flex items-center gap-1">
                            <FiEye className="w-3.5 h-3.5" /> {post.views}
                          </span>
                          <span className="flex items-center gap-1">
                            <FiMessageCircle className="w-3.5 h-3.5" /> {post.comments}
                          </span>
                        </div>
                      </div>

                      <Link
                        to={`/blog/${post.slug || post._id}`}
                        className="w-full flex items-center justify-center px-4 py-2.5 bg-[#0f172a] hover:bg-[#2563eb] text-white rounded-xl font-semibold text-sm transition-all gap-2"
                      >
                        Read Article <FiArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </Link>
                    </div>
                  </article>
                );
              })
            ) : (
              <div className="col-span-full text-center py-20">
                <div className="w-20 h-20 bg-[#edf4ff] rounded-full flex items-center justify-center mx-auto mb-4">
                  <FiSearch className="w-8 h-8 text-[#2563eb]" />
                </div>
                <h3 className="text-xl font-bold text-[#0f172a] mb-2">No articles found</h3>
                <p className="text-[#6b7280] text-sm">Try adjusting your search or filter.</p>
              </div>
            )}
          </div>

          {/* Load more */}
          {!loading && blogPosts.length > 0 && (
            <div className="text-center mt-12">
              <button className="px-8 py-3 bg-white border border-[#dfeafc] hover:border-[#2563eb] text-[#0f172a] rounded-full font-semibold transition-all text-sm shadow-sm">
                Load More Articles
              </button>
            </div>
          )}
        </div>
      </section>

      {/* ------ Newsletter ------ */}
      <section className="py-20 bg-[#0f172a]">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-black text-white mb-4">
            Subscribe to Our <span className="text-[#2563eb]">Newsletter</span>
          </h2>
          <p className="text-white/60 mb-8 max-w-2xl mx-auto text-sm leading-relaxed">
            Get the latest articles, tips, and insights delivered straight to your inbox.
          </p>
          <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto">
            <input
              type="email"
              value={newsletterEmail}
              onChange={(e) => setNewsletterEmail(e.target.value)}
              placeholder="Enter your email"
              required
              className="flex-1 px-6 py-3.5 rounded-xl bg-white/10 border border-white/10 text-white placeholder-white/30 focus:outline-none focus:border-[#2563eb] text-sm transition-colors"
            />
            <button
              type="submit" disabled={newsletterLoading}
              className="px-8 py-3.5 bg-[#2563eb] hover:bg-[#60a5fa] text-[#0f172a] rounded-xl font-bold transition-colors disabled:opacity-50 text-sm"
            >
              {newsletterLoading ? '...' : 'Subscribe'}
            </button>
          </form>
          {newsletterMessage && (
            <p className="text-white/60 text-sm mt-4">{newsletterMessage}</p>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Blog;

