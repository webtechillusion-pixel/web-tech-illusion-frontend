import { FiArrowUpRight, FiStar } from 'react-icons/fi';

export const GOOGLE_REVIEW_URL = 'https://g.page/r/CRq2VuK5S3UvEAE/review';

const GoogleMark = ({ className = 'w-4 h-4' }) => (
  <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
    <path
      fill="#4285F4"
      d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
    />
    <path
      fill="#34A853"
      d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
    />
    <path
      fill="#FBBC05"
      d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
    />
    <path
      fill="#EA4335"
      d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
    />
  </svg>
);

const GoogleReviewButton = ({ variant = 'hero', className = '' }) => {
  if (variant === 'footer') {
    return (
      <a
        href={GOOGLE_REVIEW_URL}
        target="_blank"
        rel="noopener noreferrer"
        className={`group inline-flex items-center gap-3.5 px-5 py-3 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 hover:border-white/30 text-white transition-all duration-300 ${className}`}
      >
        <div className="w-9 h-9 rounded-lg bg-white flex items-center justify-center shrink-0 shadow-sm">
          <GoogleMark className="w-5 h-5" />
        </div>
        <div className="text-left">
          <div className="flex items-center gap-1.5">
            <span className="text-xs font-bold text-white">Review us on Google</span>
            <FiArrowUpRight className="w-3.5 h-3.5 text-white/60 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </div>
          <div className="flex items-center gap-1 mt-0.5">
            {[...Array(5)].map((_, i) => (
              <FiStar key={i} className="w-3 h-3 text-amber-400 fill-amber-400" />
            ))}
            <span className="text-[11px] text-white/70 ml-1">4.9 Rating</span>
          </div>
        </div>
      </a>
    );
  }

  if (variant === 'compact') {
    return (
      <a
        href={GOOGLE_REVIEW_URL}
        target="_blank"
        rel="noopener noreferrer"
        className={`group inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white border border-slate-200 hover:border-slate-300 shadow-xs hover:shadow-sm transition-all duration-200 text-xs font-semibold text-slate-800 ${className}`}
      >
        <GoogleMark className="w-3.5 h-3.5 shrink-0" />
        <div className="flex items-center gap-0.5">
          {[...Array(5)].map((_, i) => (
            <FiStar key={i} className="w-3 h-3 text-amber-400 fill-amber-400" />
          ))}
        </div>
        <span>Review Us</span>
        <FiArrowUpRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-slate-700 transition-colors" />
      </a>
    );
  }

  // Default: 'hero' variant
  return (
    <a
      href={GOOGLE_REVIEW_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={`group inline-flex items-center gap-3 px-4 py-2.5 rounded-xl bg-white border border-slate-200 hover:border-slate-300 shadow-xs hover:shadow-md transition-all duration-300 ${className}`}
    >
      <div className="w-8 h-8 rounded-lg bg-slate-50 border border-slate-100 flex items-center justify-center shrink-0">
        <GoogleMark className="w-4 h-4" />
      </div>
      <div className="text-left">
        <div className="flex items-center gap-1">
          {[...Array(5)].map((_, i) => (
            <FiStar key={i} className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
          ))}
          <span className="text-xs font-bold text-slate-900 ml-1">4.9</span>
        </div>
        <div className="text-[11px] font-medium text-slate-500 group-hover:text-slate-900 transition-colors flex items-center gap-1">
          <span>Write a Google Review</span>
          <FiArrowUpRight className="w-3 h-3 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </div>
      </div>
    </a>
  );
};

export default GoogleReviewButton;

