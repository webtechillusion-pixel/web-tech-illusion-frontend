import { useCallback, useEffect, useMemo, useState } from 'react';

const pages = [
  { value: 'home', label: 'Home' },
  { value: 'about', label: 'About' },
  { value: 'services', label: 'Services' },
  { value: 'projects', label: 'Projects' },
  { value: 'team', label: 'Team' },
  { value: 'contact', label: 'Contact' },
  { value: 'industries', label: 'Industries' },
  { value: 'careers', label: 'Careers' },
  { value: 'case-studies', label: 'Case Studies' },
  { value: 'documentation', label: 'Documentation' },
  { value: 'blog', label: 'Blog' }
];

const emptyConfig = {
  pageName: 'home',
  slug: '',
  canonicalUrl: '',
  robots: 'index, follow',
  schemaType: 'WebPage',
  focusKeyword: '',
  imageAltText: '',
  metaTitle: '',
  metaDescription: '',
  metaKeywords: '',
  h1Heading: '',
  ogImage: '',
  ogTitle: '',
  ogImageLink: '',
  metaTitleLink: '',
  metaDescriptionLink: '',
  metaKeywordsLink: '',
  h1HeadingLink: ''
};

const emptyBacklink = {
  targetPage: 'home',
  sourceUrl: '',
  anchorText: '',
  linkType: 'dofollow',
  domainAuthority: '',
  status: 'active',
  notes: ''
};

const fields = [
  { key: 'slug', label: 'URL slug', hint: 'Example: web-development-services' },
  { key: 'canonicalUrl', label: 'Canonical URL', hint: 'Preferred absolute page URL' },
  { key: 'robots', label: 'Robots directive', hint: 'Example: index, follow' },
  { key: 'schemaType', label: 'Schema type', hint: 'Example: WebPage, Article, Service' },
  { key: 'focusKeyword', label: 'Focus keyword', hint: 'Primary keyword for this page' },
  { key: 'imageAltText', label: 'Default image alt text', hint: 'Descriptive alt text for the page image' },
  { key: 'metaTitle', label: 'Meta title', hint: 'Recommended: 50-60 characters', maxLength: 60, required: true },
  { key: 'metaDescription', label: 'Meta description', hint: 'Recommended: 120-160 characters', maxLength: 160, multiline: true },
  { key: 'metaKeywords', label: 'Target keywords', hint: 'Comma-separated keywords' },
  { key: 'h1Heading', label: 'H1 heading', hint: 'Use one clear primary heading' },
  { key: 'ogTitle', label: 'Open Graph title', hint: 'Social sharing title' },
  { key: 'ogImage', label: 'Open Graph image URL', hint: 'Absolute image URL' },
  { key: 'ogImageLink', label: 'Open Graph image link', hint: 'Optional click-through URL' },
  { key: 'metaTitleLink', label: 'Meta title source link', hint: 'Optional reference URL' },
  { key: 'metaDescriptionLink', label: 'Meta description source link', hint: 'Optional reference URL' },
  { key: 'metaKeywordsLink', label: 'Keywords source link', hint: 'Optional reference URL' },
  { key: 'h1HeadingLink', label: 'H1 source link', hint: 'Optional reference URL' }
];

const technicalChecks = [
  ['SSL / HTTPS', 'Live site must use HTTPS and redirect HTTP traffic.'],
  ['Mobile friendly', 'Verify responsive layouts at mobile breakpoints.'],
  ['XML sitemap', 'Publish /sitemap.xml and submit it to Search Console.'],
  ['Robots.txt', 'Allow important routes and block private dashboard routes.'],
  ['Canonical URLs', 'Use one canonical URL for every indexable page.'],
  ['Structured data', 'Validate Organization, LocalBusiness and Article schema.'],
  ['Broken links', 'Run a crawl and fix 4xx links before publishing.'],
  ['Core Web Vitals', 'Monitor LCP, INP and CLS in PageSpeed Insights.']
];

function scoreLabel(score) {
  if (score >= 80) return { text: 'Healthy', className: 'text-green-700 bg-green-100' };
  if (score >= 50) return { text: 'Needs work', className: 'text-yellow-700 bg-yellow-100' };
  return { text: 'Incomplete', className: 'text-red-700 bg-red-100' };
}

function SeoPanel({ apiBaseUrl }) {
  const [configs, setConfigs] = useState([]);
  const [backlinks, setBacklinks] = useState([]);
  const [selectedPage, setSelectedPage] = useState('home');
  const [form, setForm] = useState(emptyConfig);
  const [backlinkForm, setBacklinkForm] = useState(emptyBacklink);
  const [backlinkFilterPage, setBacklinkFilterPage] = useState('all');
  const [backlinkSearch, setBacklinkSearch] = useState('');
  const [activeModule, setActiveModule] = useState('overview');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [savingBacklink, setSavingBacklink] = useState(false);
  const [message, setMessage] = useState('');
  const [backlinkMessage, setBacklinkMessage] = useState('');
  const [technicalStatus, setTechnicalStatus] = useState({});
  const token = localStorage.getItem('adminToken');

  const normalizedBaseUrl = (apiBaseUrl || '').replace(/\/+$/, '');

  const loadConfigs = useCallback(async () => {
    try {
      const response = await fetch(`${normalizedBaseUrl}/api/seo`);
      const data = await response.json();
      if (data.success) setConfigs(data.data || []);
    } catch {
      setMessage('Unable to load SEO settings.');
    } finally {
      setLoading(false);
    }
  }, [normalizedBaseUrl]);

  const loadBacklinks = useCallback(async () => {
    if (!token) return;
    try {
      const response = await fetch(`${normalizedBaseUrl}/api/seo/backlinks`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      const data = await response.json();
      if (data.success) setBacklinks(data.data || []);
    } catch {
      // silent fallback
    }
  }, [normalizedBaseUrl, token]);

  useEffect(() => {
    loadConfigs();
    loadBacklinks();
  }, [loadConfigs, loadBacklinks]);

  useEffect(() => {
    const existing = configs.find((config) => config.pageName === selectedPage);
    setForm({ ...emptyConfig, pageName: selectedPage, ...(existing || {}) });
  }, [configs, selectedPage]);

  const score = useMemo(() => {
    const checks = [
      form.metaTitle.length >= 30 && form.metaTitle.length <= 60,
      form.metaDescription.length >= 120 && form.metaDescription.length <= 160,
      Boolean(form.metaKeywords.trim()),
      Boolean(form.h1Heading.trim()),
      Boolean(form.slug.trim()),
      Boolean(form.canonicalUrl.trim()),
      Boolean(form.ogTitle.trim()),
      Boolean(form.ogImage.trim())
    ];
    return Math.round((checks.filter(Boolean).length / checks.length) * 100);
  }, [form]);

  const filteredBacklinks = useMemo(() => {
    return backlinks.filter((item) => {
      const matchesPage = backlinkFilterPage === 'all' || item.targetPage === backlinkFilterPage;
      const q = backlinkSearch.trim().toLowerCase();
      const matchesSearch =
        !q ||
        (item.sourceUrl || '').toLowerCase().includes(q) ||
        (item.anchorText || '').toLowerCase().includes(q) ||
        (item.notes || '').toLowerCase().includes(q);
      return matchesPage && matchesSearch;
    });
  }, [backlinks, backlinkFilterPage, backlinkSearch]);

  const updateField = (key, value) => {
    setForm((current) => ({ ...current, [key]: value }));
    setMessage('');
  };

  const saveConfig = async (event) => {
    event.preventDefault();
    setSaving(true);
    setMessage('');
    try {
      const response = await fetch(`${normalizedBaseUrl}/api/seo`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(form)
      });
      const data = await response.json();
      if (!response.ok || !data.success) throw new Error(data.message || 'Unable to save SEO settings.');
      setConfigs((current) => [...current.filter((config) => config.pageName !== selectedPage), data.data]);
      setMessage('SEO settings saved successfully.');
    } catch (error) {
      setMessage(error.message);
    } finally {
      setSaving(false);
    }
  };

  const handleAddBacklink = async (event) => {
    event.preventDefault();
    if (!backlinkForm.sourceUrl.trim()) return;
    setSavingBacklink(true);
    setBacklinkMessage('');

    try {
      const response = await fetch(`${normalizedBaseUrl}/api/seo/backlinks`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
          ...backlinkForm,
          domainAuthority: Number(backlinkForm.domainAuthority) || 0
        })
      });
      const data = await response.json();
      if (!response.ok || !data.success) throw new Error(data.message || 'Unable to add backlink.');
      setBacklinks((prev) => [data.data, ...prev]);
      setBacklinkForm({ ...emptyBacklink, targetPage: backlinkForm.targetPage });
      setBacklinkMessage('Backlink added successfully.');
    } catch (error) {
      setBacklinkMessage(error.message || 'Failed to add backlink.');
    } finally {
      setSavingBacklink(false);
    }
  };

  const handleUpdateBacklinkStatus = async (id, status) => {
    try {
      const response = await fetch(`${normalizedBaseUrl}/api/seo/backlinks/${id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ status })
      });
      const data = await response.json();
      if (response.ok && data.success) {
        setBacklinks((prev) => prev.map((b) => (b._id === id ? data.data : b)));
      }
    } catch {
      // silent
    }
  };

  const handleDeleteBacklink = async (id) => {
    if (!window.confirm('Delete this backlink record?')) return;
    try {
      const response = await fetch(`${normalizedBaseUrl}/api/seo/backlinks/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` }
      });
      const data = await response.json();
      if (response.ok && data.success) {
        setBacklinks((prev) => prev.filter((b) => b._id !== id));
      }
    } catch {
      // silent
    }
  };

  const exportBacklinksCsv = () => {
    const headers = ['Target Page', 'Source URL', 'Anchor Text', 'Link Type', 'DA Score', 'Status', 'Notes', 'Created'];
    const rows = [headers.join(',')];
    filteredBacklinks.forEach((b) => {
      rows.push([
        `"${(b.targetPage || '').replace(/"/g, '""')}"`,
        `"${(b.sourceUrl || '').replace(/"/g, '""')}"`,
        `"${(b.anchorText || '').replace(/"/g, '""')}"`,
        `"${(b.linkType || 'dofollow').replace(/"/g, '""')}"`,
        b.domainAuthority || 0,
        `"${(b.status || 'active').replace(/"/g, '""')}"`,
        `"${(b.notes || '').replace(/"/g, '""')}"`,
        `"${new Date(b.createdAt).toLocaleDateString()}"`
      ].join(','));
    });
    const blob = new Blob([rows.join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `backlinks_${new Date().toISOString().split('T')[0]}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
  };

  const toggleTechnicalCheck = (label) => {
    setTechnicalStatus((current) => ({ ...current, [label]: !current[label] }));
  };

  const status = scoreLabel(score);
  const completedTechnical = Object.values(technicalStatus).filter(Boolean).length;
  const activeBacklinksCount = backlinks.filter((b) => b.status === 'active').length;
  const dofollowCount = backlinks.filter((b) => b.linkType === 'dofollow').length;

  if (loading) return <div className="p-6 text-sm text-gray-500">Loading SEO settings...</div>;

  return (
    <div className="p-4 sm:p-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-gray-900 flex items-center">
            <i className="fas fa-search mr-2 text-blue-600"></i> SEO Control Panel
          </h3>
          <p className="text-sm text-gray-500 mt-1">Manage page metadata, backlinks, and technical SEO health checks.</p>
        </div>
        <span className={`inline-flex w-fit items-center rounded-full px-3 py-1 text-xs font-semibold ${status.className}`}>
          {status.text} · {score}/100
        </span>
      </div>

      <div className="flex gap-2 overflow-x-auto border-b border-gray-200 mb-6">
        {[
          ['overview', 'Overview', 'fa-chart-line'],
          ['on-page', 'On-Page SEO', 'fa-file-alt'],
          ['backlinks', `Backlinks (${backlinks.length})`, 'fa-link'],
          ['technical', 'Technical SEO', 'fa-cogs'],
          ['integrations', 'Integrations', 'fa-plug']
        ].map(([value, label, icon]) => (
          <button
            key={value}
            type="button"
            onClick={() => setActiveModule(value)}
            className={`whitespace-nowrap border-b-2 px-4 py-3 text-sm font-semibold cursor-pointer ${activeModule === value ? 'border-blue-500 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-800'}`}
          >
            <i className={`fas ${icon} mr-2`}></i>{label}
          </button>
        ))}
      </div>

      {activeModule === 'overview' && (
        <div className="grid gap-4 md:grid-cols-4">
          <div className="rounded-xl border border-blue-100 bg-blue-50 p-5">
            <p className="text-sm text-blue-700">Configured pages</p>
            <p className="mt-2 text-3xl font-bold text-blue-950">{configs.length}/{pages.length}</p>
            <p className="mt-2 text-xs text-blue-700">Page-level metadata records</p>
          </div>
          <div className="rounded-xl border border-green-100 bg-green-50 p-5">
            <p className="text-sm text-green-700">Current page score</p>
            <p className="mt-2 text-3xl font-bold text-green-950">{score}/100</p>
            <p className="mt-2 text-xs text-green-700">Title, description, H1 &amp; OG tags</p>
          </div>
          <div className="rounded-xl border border-purple-100 bg-purple-50 p-5">
            <p className="text-sm text-purple-700">Total backlinks</p>
            <p className="mt-2 text-3xl font-bold text-purple-950">{backlinks.length}</p>
            <p className="mt-2 text-xs text-purple-700">{activeBacklinksCount} active · {dofollowCount} dofollow</p>
          </div>
          <div className="rounded-xl border border-orange-100 bg-orange-50 p-5">
            <p className="text-sm text-orange-700">Technical checks</p>
            <p className="mt-2 text-3xl font-bold text-orange-950">{completedTechnical}/{technicalChecks.length}</p>
            <p className="mt-2 text-xs text-orange-700">Mark checks after validating live site</p>
          </div>
          <div className="md:col-span-4 rounded-xl border border-gray-200 bg-white p-5">
            <h4 className="font-semibold text-gray-900">Quick actions</h4>
            <div className="mt-4 flex flex-wrap gap-3">
              <button type="button" onClick={() => setActiveModule('on-page')} className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700 cursor-pointer">Edit page SEO</button>
              <button type="button" onClick={() => setActiveModule('backlinks')} className="rounded-lg bg-purple-600 px-4 py-2 text-sm font-semibold text-white hover:bg-purple-700 cursor-pointer">Manage Backlinks</button>
              <button type="button" onClick={() => setActiveModule('technical')} className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-50 cursor-pointer">Run technical checklist</button>
              <button type="button" onClick={() => { loadConfigs(); loadBacklinks(); }} className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-50 cursor-pointer">Refresh data</button>
            </div>
          </div>
        </div>
      )}

      {activeModule === 'on-page' && (
        <div className="grid gap-6 xl:grid-cols-[220px_1fr]">
          <div className="rounded-xl border border-gray-200 bg-gray-50 p-3">
            <p className="px-3 pb-2 text-xs font-bold uppercase tracking-wide text-gray-500">Pages</p>
            <div className="space-y-1">
              {pages.map((page) => (
                <button key={page.value} type="button" onClick={() => setSelectedPage(page.value)} className={`w-full rounded-lg px-3 py-2 text-left text-sm font-medium cursor-pointer ${selectedPage === page.value ? 'bg-blue-600 text-white' : 'text-gray-700 hover:bg-white'}`}>
                  {page.label}
                  {configs.some((config) => config.pageName === page.value) && <span className="float-right text-xs">✓</span>}
                </button>
              ))}
            </div>
          </div>
          <form onSubmit={saveConfig} className="rounded-xl border border-gray-200 bg-white p-5">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h4 className="font-semibold text-gray-900">{pages.find((page) => page.value === selectedPage)?.label} metadata</h4>
                <p className="text-xs text-gray-500">Saved to the SEO collection and available publicly through the API.</p>
              </div>
              <button type="submit" disabled={saving} className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-50 cursor-pointer">{saving ? 'Saving...' : 'Save SEO settings'}</button>
            </div>
            {message && <div className="mb-4 rounded-lg bg-blue-50 px-3 py-2 text-sm text-blue-800">{message}</div>}
            <div className="grid gap-4 md:grid-cols-2">
              {fields.map((field) => (
                <label key={field.key} className={field.multiline ? 'md:col-span-2' : ''}>
                  <span className="mb-1 block text-sm font-semibold text-gray-700">{field.label}{field.required && ' *'}</span>
                  {field.multiline ? (
                    <textarea required={field.required} maxLength={field.maxLength} rows="4" value={form[field.key]} onChange={(event) => updateField(field.key, event.target.value)} className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200" />
                  ) : (
                    <input required={field.required} maxLength={field.maxLength} type="text" value={form[field.key]} onChange={(event) => updateField(field.key, event.target.value)} className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200" />
                  )}
                  <span className="mt-1 block text-xs text-gray-500">{field.hint}{field.maxLength ? ` · ${form[field.key].length}/${field.maxLength}` : ''}</span>
                </label>
              ))}
            </div>
          </form>
        </div>
      )}

      {activeModule === 'backlinks' && (
        <div className="space-y-6">
          {/* Add Backlink Form */}
          <form onSubmit={handleAddBacklink} className="rounded-xl border border-gray-200 bg-white p-5">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <div>
                <h4 className="font-semibold text-gray-900 flex items-center gap-2">
                  <i className="fas fa-plus-circle text-purple-600"></i>
                  Add New Backlink
                </h4>
                <p className="text-xs text-gray-500 mt-0.5">Track external backlinks pointing to your website pages.</p>
              </div>
              <button
                type="submit"
                disabled={savingBacklink}
                className="rounded-lg bg-purple-600 hover:bg-purple-700 px-4 py-2 text-sm font-semibold text-white disabled:opacity-50 cursor-pointer"
              >
                {savingBacklink ? 'Adding...' : 'Add Backlink'}
              </button>
            </div>

            {backlinkMessage && (
              <div className="mb-4 rounded-lg bg-purple-50 border border-purple-200 px-3 py-2 text-sm text-purple-800">
                {backlinkMessage}
              </div>
            )}

            <div className="grid gap-4 md:grid-cols-3">
              <label>
                <span className="mb-1 block text-xs font-semibold text-gray-700 uppercase">Target Page</span>
                <select
                  value={backlinkForm.targetPage}
                  onChange={(e) => setBacklinkForm((prev) => ({ ...prev, targetPage: e.target.value }))}
                  className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-purple-500 focus:outline-none"
                >
                  {pages.map((p) => (
                    <option key={p.value} value={p.value}>{p.label}</option>
                  ))}
                </select>
              </label>

              <label className="md:col-span-2">
                <span className="mb-1 block text-xs font-semibold text-gray-700 uppercase">Backlink Source URL *</span>
                <input
                  type="url"
                  required
                  value={backlinkForm.sourceUrl}
                  onChange={(e) => setBacklinkForm((prev) => ({ ...prev, sourceUrl: e.target.value }))}
                  placeholder="https://example.com/article-mentioning-webtech"
                  className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-purple-500 focus:outline-none"
                />
              </label>

              <label>
                <span className="mb-1 block text-xs font-semibold text-gray-700 uppercase">Anchor Text</span>
                <input
                  type="text"
                  value={backlinkForm.anchorText}
                  onChange={(e) => setBacklinkForm((prev) => ({ ...prev, anchorText: e.target.value }))}
                  placeholder="e.g. Best Software Company"
                  className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-purple-500 focus:outline-none"
                />
              </label>

              <label>
                <span className="mb-1 block text-xs font-semibold text-gray-700 uppercase">Link Type</span>
                <select
                  value={backlinkForm.linkType}
                  onChange={(e) => setBacklinkForm((prev) => ({ ...prev, linkType: e.target.value }))}
                  className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-purple-500 focus:outline-none"
                >
                  <option value="dofollow">Dofollow</option>
                  <option value="nofollow">Nofollow</option>
                  <option value="sponsored">Sponsored</option>
                  <option value="ugc">UGC</option>
                </select>
              </label>

              <div className="grid grid-cols-2 gap-3">
                <label>
                  <span className="mb-1 block text-xs font-semibold text-gray-700 uppercase">DA Score</span>
                  <input
                    type="number"
                    min="0"
                    max="100"
                    value={backlinkForm.domainAuthority}
                    onChange={(e) => setBacklinkForm((prev) => ({ ...prev, domainAuthority: e.target.value }))}
                    placeholder="0-100"
                    className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-purple-500 focus:outline-none"
                  />
                </label>
                <label>
                  <span className="mb-1 block text-xs font-semibold text-gray-700 uppercase">Status</span>
                  <select
                    value={backlinkForm.status}
                    onChange={(e) => setBacklinkForm((prev) => ({ ...prev, status: e.target.value }))}
                    className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-purple-500 focus:outline-none"
                  >
                    <option value="active">Active</option>
                    <option value="pending">Pending</option>
                    <option value="broken">Broken</option>
                  </select>
                </label>
              </div>

              <label className="md:col-span-3">
                <span className="mb-1 block text-xs font-semibold text-gray-700 uppercase">Notes (Optional)</span>
                <input
                  type="text"
                  value={backlinkForm.notes}
                  onChange={(e) => setBacklinkForm((prev) => ({ ...prev, notes: e.target.value }))}
                  placeholder="Guest post, directory listing, partner link, etc."
                  className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-purple-500 focus:outline-none"
                />
              </label>
            </div>
          </form>

          {/* Backlinks List & Filters */}
          <div className="rounded-xl border border-gray-200 bg-white p-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
              <div className="flex flex-wrap items-center gap-3">
                <select
                  value={backlinkFilterPage}
                  onChange={(e) => setBacklinkFilterPage(e.target.value)}
                  className="rounded-lg border border-gray-300 px-3 py-2 text-sm"
                >
                  <option value="all">All Pages ({backlinks.length})</option>
                  {pages.map((p) => (
                    <option key={p.value} value={p.value}>{p.label}</option>
                  ))}
                </select>
                <input
                  type="text"
                  value={backlinkSearch}
                  onChange={(e) => setBacklinkSearch(e.target.value)}
                  placeholder="Search URL or anchor text..."
                  className="rounded-lg border border-gray-300 px-3 py-2 text-sm w-full sm:w-64"
                />
              </div>
              <button
                type="button"
                onClick={exportBacklinksCsv}
                className="inline-flex items-center gap-2 rounded-lg bg-green-600 hover:bg-green-700 px-4 py-2 text-xs font-semibold text-white cursor-pointer"
              >
                <i className="fas fa-download"></i>
                Export CSV
              </button>
            </div>

            {filteredBacklinks.length === 0 ? (
              <div className="py-10 text-center text-sm text-gray-500">
                No backlinks added yet. Use the form above to add your first backlink.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200 text-sm">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Target Page</th>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Source URL &amp; Anchor</th>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Type / DA</th>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Status</th>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200 bg-white">
                    {filteredBacklinks.map((item) => (
                      <tr key={item._id} className="hover:bg-gray-50">
                        <td className="px-4 py-3 whitespace-nowrap">
                          <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-blue-50 text-blue-700 capitalize">
                            {item.targetPage}
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          <a
                            href={item.sourceUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-blue-600 hover:underline font-medium break-all block max-w-md"
                          >
                            {item.sourceUrl}
                          </a>
                          {item.anchorText && (
                            <span className="text-xs text-gray-600 block mt-0.5">
                              Anchor: <strong>{item.anchorText}</strong>
                            </span>
                          )}
                          {item.notes && (
                            <span className="text-[11px] text-gray-400 block mt-0.5">{item.notes}</span>
                          )}
                        </td>
                        <td className="px-4 py-3 whitespace-nowrap">
                          <span className={`px-2 py-0.5 rounded text-xs font-semibold uppercase ${item.linkType === 'dofollow' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'}`}>
                            {item.linkType}
                          </span>
                          {item.domainAuthority > 0 && (
                            <span className="ml-2 text-xs font-semibold text-gray-700">DA: {item.domainAuthority}</span>
                          )}
                        </td>
                        <td className="px-4 py-3 whitespace-nowrap">
                          <select
                            value={item.status}
                            onChange={(e) => handleUpdateBacklinkStatus(item._id, e.target.value)}
                            className="rounded-lg border border-gray-300 px-2.5 py-1 text-xs font-semibold"
                          >
                            <option value="active">🟢 Active</option>
                            <option value="pending">🟡 Pending</option>
                            <option value="broken">🔴 Broken</option>
                          </select>
                        </td>
                        <td className="px-4 py-3 whitespace-nowrap">
                          <button
                            type="button"
                            onClick={() => handleDeleteBacklink(item._id)}
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold text-red-600 bg-red-50 hover:bg-red-100 rounded-lg cursor-pointer"
                          >
                            <i className="fas fa-trash"></i> Delete
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      )}

      {activeModule === 'technical' && (
        <div className="rounded-xl border border-gray-200 bg-white p-5">
          <div className="mb-5 flex items-center justify-between gap-3">
            <div><h4 className="font-semibold text-gray-900">Technical SEO checklist</h4><p className="text-sm text-gray-500">Record verified checks for the current site.</p></div>
            <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-semibold text-gray-700">{completedTechnical}/{technicalChecks.length} complete</span>
          </div>
          <div className="grid gap-3 md:grid-cols-2">
            {technicalChecks.map(([label, description]) => (
              <button key={label} type="button" onClick={() => toggleTechnicalCheck(label)} className={`flex items-start gap-3 rounded-lg border p-4 text-left cursor-pointer ${technicalStatus[label] ? 'border-green-200 bg-green-50' : 'border-gray-200 hover:border-blue-300'}`}>
                <span className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border text-xs ${technicalStatus[label] ? 'border-green-600 bg-green-600 text-white' : 'border-gray-300 text-transparent'}`}>✓</span>
                <span><span className="block text-sm font-semibold text-gray-900">{label}</span><span className="mt-1 block text-xs text-gray-500">{description}</span></span>
              </button>
            ))}
          </div>
        </div>
      )}

      {activeModule === 'integrations' && (
        <div className="grid gap-4 md:grid-cols-2">
          {['Google Search Console', 'Google Analytics 4', 'Google Business Profile', 'PageSpeed Insights', 'Ahrefs / SEMrush / Moz', 'Email / WhatsApp reports'].map((name) => (
            <div key={name} className="rounded-xl border border-gray-200 bg-white p-5">
              <div className="flex items-center justify-between"><h4 className="font-semibold text-gray-900">{name}</h4><span className="rounded-full bg-gray-100 px-2 py-1 text-xs font-semibold text-gray-500">Not connected</span></div>
              <p className="mt-2 text-sm text-gray-500">Connect credentials and API scopes to enable live {name} data.</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default SeoPanel;
