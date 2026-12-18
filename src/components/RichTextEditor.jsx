import React, { useEffect, useRef, useState } from 'react';

const RichTextEditor = ({ value = '', onChange, placeholder = 'Write your full blog post content here...' }) => {
  const editorRef = useRef(null);
  const savedRangeRef = useRef(null);

  const [showLinkModal, setShowLinkModal] = useState(false);
  const [linkUrl, setLinkUrl] = useState('');
  const [linkText, setLinkText] = useState('');
  const [linkRel, setLinkRel] = useState('dofollow');
  const [linkNewTab, setLinkNewTab] = useState(true);

  const [showImageModal, setShowImageModal] = useState(false);
  const [imageUrl, setImageUrl] = useState('');
  const [imageAlt, setImageAlt] = useState('');

  const [showVideoModal, setShowVideoModal] = useState(false);
  const [videoUrl, setVideoUrl] = useState('');

  const [htmlMode, setHtmlMode] = useState(false);

  // Sync external value changes (e.g. opening Edit Blog modal) into contentEditable
  useEffect(() => {
    const el = editorRef.current;
    if (!el || htmlMode) return;
    if (el.innerHTML !== (value || '')) {
      el.innerHTML = value || '';
    }
  }, [value, htmlMode]);

  const saveSelection = () => {
    const sel = window.getSelection();
    if (sel && sel.rangeCount > 0) {
      const range = sel.getRangeAt(0);
      if (editorRef.current && editorRef.current.contains(range.commonAncestorContainer)) {
        savedRangeRef.current = range.cloneRange();
        return range.toString();
      }
    }
    return '';
  };

  const restoreSelection = () => {
    const sel = window.getSelection();
    if (savedRangeRef.current && sel) {
      sel.removeAllRanges();
      sel.addRange(savedRangeRef.current);
    } else if (editorRef.current) {
      editorRef.current.focus();
    }
  };

  const emitChange = () => {
    if (editorRef.current && onChange) {
      onChange(editorRef.current.innerHTML);
    }
  };

  const exec = (command, val = null) => {
    if (htmlMode) return;
    editorRef.current?.focus();
    document.execCommand(command, false, val);
    emitChange();
  };

  const handleHeadingChange = (e) => {
    const tag = e.target.value;
    if (!tag) return;
    exec('formatBlock', tag);
  };

  const handleFontSizeChange = (e) => {
    const size = e.target.value;
    if (!size) return;
    exec('fontSize', size);
  };

  const openLinkTool = () => {
    const selectedText = saveSelection();
    setLinkText(selectedText);
    setLinkUrl('');
    setLinkRel('dofollow');
    setLinkNewTab(true);
    setShowImageModal(false);
    setShowVideoModal(false);
    setShowLinkModal((prev) => !prev);
  };

  const insertBacklink = (e) => {
    e.preventDefault();
    if (!linkUrl.trim()) return;

    const cleanUrl = /^https?:\/\//i.test(linkUrl.trim()) || linkUrl.trim().startsWith('/')
      ? linkUrl.trim()
      : `https://${linkUrl.trim()}`;

    const anchor = (linkText || cleanUrl).trim();
    const relParts = [];
    if (linkNewTab) relParts.push('noopener', 'noreferrer');
    if (linkRel === 'nofollow') relParts.push('nofollow');
    if (linkRel === 'sponsored') relParts.push('sponsored');
    if (linkRel === 'ugc') relParts.push('ugc');

    const relAttr = relParts.length > 0 ? ` rel="${relParts.join(' ')}"` : '';
    const targetAttr = linkNewTab ? ' target="_blank"' : '';
    const html = `<a href="${cleanUrl}"${targetAttr}${relAttr} style="color:#2563eb;text-decoration:underline;font-weight:500;">${anchor}</a>&nbsp;`;

    restoreSelection();
    document.execCommand('insertHTML', false, html);
    emitChange();
    setShowLinkModal(false);
    setLinkUrl('');
    setLinkText('');
  };

  const insertImage = (e) => {
    e.preventDefault();
    if (!imageUrl.trim()) return;
    const alt = (imageAlt || 'Blog image').replace(/"/g, '&quot;');
    const html = `<figure style="margin:16px 0;"><img src="${imageUrl.trim()}" alt="${alt}" style="max-width:100%;border-radius:12px;" /></figure><p><br></p>`;
    restoreSelection();
    document.execCommand('insertHTML', false, html);
    emitChange();
    setShowImageModal(false);
    setImageUrl('');
    setImageAlt('');
  };

  const insertVideo = (e) => {
    e.preventDefault();
    if (!videoUrl.trim()) return;
    let embedUrl = videoUrl.trim();
    const ytMatch = embedUrl.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([\w-]+)/i);
    if (ytMatch) {
      embedUrl = `https://www.youtube.com/embed/${ytMatch[1]}`;
    }
    const html = `<div style="position:relative;padding-bottom:56.25%;height:0;overflow:hidden;border-radius:12px;margin:16px 0;"><iframe src="${embedUrl}" style="position:absolute;top:0;left:0;width:100%;height:100%;border:0;" allowfullscreen></iframe></div><p><br></p>`;
    restoreSelection();
    document.execCommand('insertHTML', false, html);
    emitChange();
    setShowVideoModal(false);
    setVideoUrl('');
  };

  return (
    <div className="rounded-xl border border-gray-300 bg-white overflow-hidden shadow-xs">
      {/* Rich Text Toolbar */}
      <div className="flex flex-wrap items-center gap-1.5 px-3 py-2 bg-[#161b26] text-gray-200 border-b border-gray-700 text-xs">
        {/* Heading Selector */}
        <select
          onChange={handleHeadingChange}
          defaultValue="p"
          title="Heading Style"
          disabled={htmlMode}
          className="bg-[#1f2636] text-gray-200 border border-gray-700 rounded-md px-2 py-1 text-xs focus:outline-none hover:border-gray-500 cursor-pointer"
        >
          <option value="p">Normal</option>
          <option value="h1">Heading 1</option>
          <option value="h2">Heading 2</option>
          <option value="h3">Heading 3</option>
          <option value="h4">Heading 4</option>
        </select>

        {/* Font Size Selector */}
        <select
          onChange={handleFontSizeChange}
          defaultValue="3"
          title="Font Size"
          disabled={htmlMode}
          className="bg-[#1f2636] text-gray-200 border border-gray-700 rounded-md px-2 py-1 text-xs focus:outline-none hover:border-gray-500 cursor-pointer"
        >
          <option value="3">Normal</option>
          <option value="2">Small</option>
          <option value="4">Medium</option>
          <option value="5">Large</option>
          <option value="6">Huge</option>
        </select>

        <span className="h-4 w-px bg-gray-700 mx-0.5"></span>

        {/* Bold, Italic, Underline, Strike, Quote */}
        <button type="button" onMouseDown={(e) => { e.preventDefault(); exec('bold'); }} title="Bold" className="px-2 py-1 rounded hover:bg-gray-700 font-bold cursor-pointer">B</button>
        <button type="button" onMouseDown={(e) => { e.preventDefault(); exec('italic'); }} title="Italic" className="px-2 py-1 rounded hover:bg-gray-700 italic font-serif cursor-pointer">I</button>
        <button type="button" onMouseDown={(e) => { e.preventDefault(); exec('underline'); }} title="Underline" className="px-2 py-1 rounded hover:bg-gray-700 underline cursor-pointer">U</button>
        <button type="button" onMouseDown={(e) => { e.preventDefault(); exec('strikeThrough'); }} title="Strikethrough" className="px-2 py-1 rounded hover:bg-gray-700 line-through cursor-pointer">S</button>
        <button type="button" onMouseDown={(e) => { e.preventDefault(); exec('formatBlock', 'blockquote'); }} title="Blockquote" className="px-2 py-1 rounded hover:bg-gray-700 font-serif font-bold cursor-pointer">”</button>

        <span className="h-4 w-px bg-gray-700 mx-0.5"></span>

        {/* Lists */}
        <button type="button" onMouseDown={(e) => { e.preventDefault(); exec('insertOrderedList'); }} title="Numbered List" className="px-2 py-1 rounded hover:bg-gray-700 cursor-pointer">
          <i className="fas fa-list-ol"></i>
        </button>
        <button type="button" onMouseDown={(e) => { e.preventDefault(); exec('insertUnorderedList'); }} title="Bullet List" className="px-2 py-1 rounded hover:bg-gray-700 cursor-pointer">
          <i className="fas fa-list-ul"></i>
        </button>

        <span className="h-4 w-px bg-gray-700 mx-0.5"></span>

        {/* Text Color & Highlight Color */}
        <label title="Text Color" className="px-1.5 py-1 rounded hover:bg-gray-700 cursor-pointer flex items-center gap-1">
          <span className="font-bold underline decoration-2 decoration-blue-400">A</span>
          <input
            type="color"
            defaultValue="#0f172a"
            onChange={(e) => exec('foreColor', e.target.value)}
            className="w-4 h-4 p-0 border-0 bg-transparent cursor-pointer"
          />
        </label>
        <label title="Highlight Color" className="px-1.5 py-1 rounded hover:bg-gray-700 cursor-pointer flex items-center gap-1">
          <span className="px-1 rounded bg-yellow-300 text-gray-900 font-bold text-[10px]">A</span>
          <input
            type="color"
            defaultValue="#fef08a"
            onChange={(e) => exec('hiliteColor', e.target.value)}
            className="w-4 h-4 p-0 border-0 bg-transparent cursor-pointer"
          />
        </label>

        <span className="h-4 w-px bg-gray-700 mx-0.5"></span>

        {/* Backlink / Link Button */}
        <button
          type="button"
          onClick={openLinkTool}
          title="Insert Backlink / Hyperlink"
          className={`px-2.5 py-1 rounded flex items-center gap-1 cursor-pointer transition-colors ${showLinkModal ? 'bg-blue-600 text-white' : 'hover:bg-gray-700 text-sky-300'}`}
        >
          <i className="fas fa-link"></i>
          <span className="hidden sm:inline font-semibold">Backlink</span>
        </button>

        {/* Image & Video */}
        <button
          type="button"
          onClick={() => { saveSelection(); setShowLinkModal(false); setShowVideoModal(false); setShowImageModal((p) => !p); }}
          title="Insert Image URL"
          className={`px-2 py-1 rounded cursor-pointer ${showImageModal ? 'bg-blue-600 text-white' : 'hover:bg-gray-700'}`}
        >
          <i className="fas fa-image"></i>
        </button>
        <button
          type="button"
          onClick={() => { saveSelection(); setShowLinkModal(false); setShowImageModal(false); setShowVideoModal((p) => !p); }}
          title="Insert Video / YouTube"
          className={`px-2 py-1 rounded cursor-pointer ${showVideoModal ? 'bg-blue-600 text-white' : 'hover:bg-gray-700'}`}
        >
          <i className="fas fa-film"></i>
        </button>

        <span className="h-4 w-px bg-gray-700 mx-0.5"></span>

        {/* Clear Formatting & HTML Source Toggle */}
        <button
          type="button"
          onMouseDown={(e) => { e.preventDefault(); exec('removeFormat'); }}
          title="Clear Formatting"
          className="px-2 py-1 rounded hover:bg-gray-700 font-serif cursor-pointer"
        >
          T<sub>x</sub>
        </button>
        <button
          type="button"
          onClick={() => setHtmlMode((p) => !p)}
          title="Toggle HTML Source"
          className={`ml-auto px-2 py-1 rounded font-mono text-[11px] cursor-pointer ${htmlMode ? 'bg-purple-600 text-white' : 'bg-[#1f2636] hover:bg-gray-700 text-gray-300'}`}
        >
          &lt;/&gt;
        </button>
      </div>

      {/* Inline Backlink Popover Bar */}
      {showLinkModal && (
        <div className="p-3 bg-blue-50 border-b border-blue-200 flex flex-wrap items-end gap-2.5 text-xs">
          <div className="flex-1 min-w-[180px]">
            <label className="block font-semibold text-gray-700 mb-1">Backlink URL *</label>
            <input
              type="text"
              value={linkUrl}
              onChange={(e) => setLinkUrl(e.target.value)}
              placeholder="https://example.com/page"
              className="w-full px-2.5 py-1.5 rounded-lg border border-blue-200 bg-white focus:outline-none focus:border-blue-500"
            />
          </div>
          <div className="flex-1 min-w-[150px]">
            <label className="block font-semibold text-gray-700 mb-1">Anchor Text</label>
            <input
              type="text"
              value={linkText}
              onChange={(e) => setLinkText(e.target.value)}
              placeholder="Clickable keyword text"
              className="w-full px-2.5 py-1.5 rounded-lg border border-blue-200 bg-white focus:outline-none focus:border-blue-500"
            />
          </div>
          <div>
            <label className="block font-semibold text-gray-700 mb-1">Link Type</label>
            <select
              value={linkRel}
              onChange={(e) => setLinkRel(e.target.value)}
              className="px-2.5 py-1.5 rounded-lg border border-blue-200 bg-white focus:outline-none"
            >
              <option value="dofollow">Dofollow</option>
              <option value="nofollow">Nofollow</option>
              <option value="sponsored">Sponsored</option>
              <option value="ugc">UGC</option>
            </select>
          </div>
          <label className="flex items-center gap-1.5 pb-1.5 font-medium text-gray-700 cursor-pointer">
            <input
              type="checkbox"
              checked={linkNewTab}
              onChange={(e) => setLinkNewTab(e.target.checked)}
              className="rounded text-blue-600"
            />
            <span>New tab</span>
          </label>
          <div className="flex gap-1.5">
            <button
              type="button"
              onClick={insertBacklink}
              className="px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-semibold cursor-pointer"
            >
              Insert Backlink
            </button>
            <button
              type="button"
              onClick={() => setShowLinkModal(false)}
              className="px-2.5 py-1.5 rounded-lg bg-white border border-gray-300 text-gray-600 hover:bg-gray-100 cursor-pointer"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Inline Image Insert Bar */}
      {showImageModal && (
        <div className="p-3 bg-gray-50 border-b border-gray-200 flex flex-wrap items-end gap-2.5 text-xs">
          <div className="flex-1 min-w-[200px]">
            <label className="block font-semibold text-gray-700 mb-1">Image URL *</label>
            <input
              type="url"
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              placeholder="https://..."
              className="w-full px-2.5 py-1.5 rounded-lg border border-gray-300 bg-white focus:outline-none focus:border-blue-500"
            />
          </div>
          <div className="flex-1 min-w-[150px]">
            <label className="block font-semibold text-gray-700 mb-1">Alt Text (SEO)</label>
            <input
              type="text"
              value={imageAlt}
              onChange={(e) => setImageAlt(e.target.value)}
              placeholder="Describe the image"
              className="w-full px-2.5 py-1.5 rounded-lg border border-gray-300 bg-white focus:outline-none focus:border-blue-500"
            />
          </div>
          <button type="button" onClick={insertImage} className="px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-semibold cursor-pointer">
            Insert Image
          </button>
          <button type="button" onClick={() => setShowImageModal(false)} className="px-2.5 py-1.5 rounded-lg bg-white border border-gray-300 text-gray-600 cursor-pointer">
            Cancel
          </button>
        </div>
      )}

      {/* Inline Video Insert Bar */}
      {showVideoModal && (
        <div className="p-3 bg-gray-50 border-b border-gray-200 flex flex-wrap items-end gap-2.5 text-xs">
          <div className="flex-1 min-w-[240px]">
            <label className="block font-semibold text-gray-700 mb-1">YouTube or Video Embed URL *</label>
            <input
              type="url"
              value={videoUrl}
              onChange={(e) => setVideoUrl(e.target.value)}
              placeholder="https://www.youtube.com/watch?v=..."
              className="w-full px-2.5 py-1.5 rounded-lg border border-gray-300 bg-white focus:outline-none focus:border-blue-500"
            />
          </div>
          <button type="button" onClick={insertVideo} className="px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-semibold cursor-pointer">
            Insert Video
          </button>
          <button type="button" onClick={() => setShowVideoModal(false)} className="px-2.5 py-1.5 rounded-lg bg-white border border-gray-300 text-gray-600 cursor-pointer">
            Cancel
          </button>
        </div>
      )}

      {/* Editable Canvas or HTML Source */}
      {htmlMode ? (
        <textarea
          rows="12"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full px-4 py-3 bg-slate-900 text-emerald-300 font-mono text-xs leading-relaxed focus:outline-none"
          placeholder="<p>HTML content...</p>"
        />
      ) : (
        <div
          ref={editorRef}
          contentEditable
          suppressContentEditableWarning
          onInput={emitChange}
          onBlur={() => { saveSelection(); emitChange(); }}
          data-placeholder={placeholder}
          className="min-h-[260px] max-h-[460px] overflow-y-auto px-4 py-3.5 text-sm text-gray-800 leading-relaxed focus:outline-none prose prose-sm max-w-none [&_a]:text-blue-600 [&_a]:underline [&_blockquote]:border-l-4 [&_blockquote]:border-blue-500 [&_blockquote]:pl-3 [&_blockquote]:italic [&_ul]:list-disc [&_ul]:pl-5 [&_ol]:list-decimal [&_ol]:pl-5 [&_h1]:text-2xl [&_h1]:font-bold [&_h2]:text-xl [&_h2]:font-bold [&_h3]:text-lg [&_h3]:font-semibold"
        />
      )}
    </div>
  );
};

export default RichTextEditor;
