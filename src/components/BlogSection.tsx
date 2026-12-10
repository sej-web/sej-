import React, { useState, useEffect, useRef } from 'react';
import {
  ArrowRight,
  ArrowLeft,
  BookOpen,
  Check,
  Clock,
  X,
  Dumbbell,
  Utensils,
  Sun
} from 'lucide-react';
import { BlogArticle, BlogCategory } from '../types';
import { BLOG_ARTICLES } from '../data/blogData';

interface BlogSectionProps {
  onOpenBooking: (type: string, details: string) => void;
}

const CategoryFallbackIcon: React.FC<{ category: BlogArticle['category'] }> = ({ category }) => {
  if (category === 'TRAINING') return <Dumbbell className="w-8 h-8 text-[#C8FF35]" />;
  if (category === 'NUTRITION') return <Utensils className="w-8 h-8 text-[#C8FF35]" />;
  return <Sun className="w-8 h-8 text-[#C8FF35]" />;
};

const ArticleImage: React.FC<{
  src: string;
  alt: string;
  category: BlogArticle['category'];
  title: string;
  className?: string;
}> = ({ src, alt, category, title, className = '' }) => {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`w-full h-full bg-gradient-to-br from-[#151817] via-[#101312] to-[#0B0D0C] flex flex-col items-center justify-center p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <div className="p-3.5 rounded-xl bg-[#1A1E1C] border border-[#2B302D] mb-3">
          <CategoryFallbackIcon category={category} />
        </div>
        <span className="text-xs font-mono text-[#87908A] uppercase tracking-wider">
          {category}
        </span>
        <span className="text-sm font-heading font-semibold text-[#E9E5DC] mt-1 line-clamp-2 max-w-xs">
          {title}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
      loading="lazy"
    />
  );
};

export const BlogSection: React.FC<BlogSectionProps> = ({ onOpenBooking }) => {
  const [activeCategory, setActiveCategory] = useState<BlogCategory>('ALL');
  const [selectedArticle, setSelectedArticle] = useState<BlogArticle | null>(null);
  const [readProgress, setReadProgress] = useState(0);
  const readerScrollRef = useRef<HTMLDivElement>(null);

  const categories: { key: BlogCategory; label: string }[] = [
    { key: 'ALL', label: 'All Articles' },
    { key: 'TRAINING', label: 'Training' },
    { key: 'NUTRITION', label: 'Nutrition' },
    { key: 'LIFESTYLE', label: 'Lifestyle' }
  ];

  const filteredArticles =
    activeCategory === 'ALL'
      ? BLOG_ARTICLES
      : BLOG_ARTICLES.filter((article) => article.category === activeCategory);

  useEffect(() => {
    const defaultTitle = 'FORGE Athletic Club – Premier Gym in Lower Parel, Mumbai';
    if (!selectedArticle) {
      document.title = defaultTitle;
      return;
    }
    document.title = `${selectedArticle.title} | FORGE Journal`;
    setReadProgress(0);
    if (readerScrollRef.current) {
      readerScrollRef.current.scrollTop = 0;
    }
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedArticle(null);
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.title = defaultTitle;
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedArticle]);

  const handleReaderScroll = () => {
    const el = readerScrollRef.current;
    if (!el) return;
    const maxScroll = el.scrollHeight - el.clientHeight;
    if (maxScroll <= 0) {
      setReadProgress(100);
      return;
    }
    const progress = Math.min(100, Math.max(0, Math.round((el.scrollTop / maxScroll) * 100)));
    setReadProgress(progress);
  };

  const selectedIndex = selectedArticle
    ? BLOG_ARTICLES.findIndex((a) => a.id === selectedArticle.id)
    : -1;
  const previousArticle =
    selectedIndex > 0 ? BLOG_ARTICLES[selectedIndex - 1] : null;
  const nextArticle =
    selectedIndex >= 0 && selectedIndex < BLOG_ARTICLES.length - 1
      ? BLOG_ARTICLES[selectedIndex + 1]
      : null;

  return (
    <section id="blog" className="py-24 bg-[#0B0D0C] border-t border-[#1C201E] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 border-b border-[#1F2321] pb-8">
          <div className="max-w-2xl">
            <span className="text-xs font-mono font-semibold tracking-[0.2em] text-[#C8FF35] block">
              The Forge Journal
            </span>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-heading font-extrabold text-[#E9E5DC] mt-2 text-balance">
              Field notes on strength training, protein intake, and yoga.
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#87908A] max-w-md leading-relaxed">
            Long-form coaching manuals authored by our performance staff at our gym in Lower Parel—covering progressive strength training, optimal protein intake, and restorative yoga.
          </p>
        </div>

        {/* Category Filter Controls */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-10">
          <div
            className="inline-flex items-center gap-1.5 p-1.5 bg-[#151817] border border-[#232725] rounded-xl overflow-x-auto max-w-full"
            role="tablist"
            aria-label="Filter journal articles by topic"
          >
            {categories.map((cat) => {
              const isActive = activeCategory === cat.key;
              return (
                <button
                  key={cat.key}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(cat.key)}
                  className={`px-4 py-2 rounded-lg text-xs font-heading font-bold tracking-wide transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8FF35] ${
                    isActive
                      ? 'bg-[#C8FF35] text-[#0B0D0C]'
                      : 'text-[#87908A] hover:text-[#E9E5DC]'
                  }`}
                  id={`blog-filter-${cat.key.toLowerCase()}`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          <span className="text-xs font-mono text-[#87908A] tabular-nums">
            Showing {filteredArticles.length} of {BLOG_ARTICLES.length} long-form guides
          </span>
        </div>

        {/* Articles Grid or Expanded Spotlight Layout */}
        {filteredArticles.length === 1 ? (
          (() => {
            const article = filteredArticles[0];
            return (
              <article
                key={article.id}
                className="bg-[#151817] border border-[#232725] rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch"
              >
                <div className="lg:col-span-6 relative min-h-[280px] lg:min-h-[420px] bg-[#0e100f] overflow-hidden">
                  <ArticleImage
                    src={article.imageUrl}
                    alt={article.imageAlt}
                    category={article.category}
                    title={article.title}
                    className="w-full h-full lg:h-full object-cover object-center brightness-[0.82] contrast-[1.08]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#151817]/80 via-transparent to-transparent" />
                </div>

                <div className="lg:col-span-6 p-7 sm:p-10 flex flex-col justify-between">
                  <div>
                    {/* Clean unboxed metadata */}
                    <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-[#87908A] mb-4">
                      <span className="text-[#C8FF35] font-semibold">
                        Issue {article.issueNumber}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{article.category.charAt(0) + article.category.slice(1).toLowerCase()}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{article.readTimeMinutes} min read</span>
                      <span aria-hidden="true">·</span>
                      <span>{article.publishedDate}</span>
                    </div>

                    <h3 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#E9E5DC] leading-tight text-balance mb-4">
                      {article.title}
                    </h3>
                    <p className="text-sm sm:text-base text-[#87908A] leading-relaxed mb-6">
                      {article.subtitle}
                    </p>

                    <div className="border-t border-[#232725] pt-5 mb-6 space-y-2.5">
                      <span className="text-xs font-mono text-[#E9E5DC] font-semibold block">
                        Inside this guide
                      </span>
                      {article.keyTakeaways.slice(0, 3).map((point) => (
                        <div key={point} className="flex items-start gap-2.5 text-xs text-[#87908A] leading-relaxed">
                          <Check className="w-3.5 h-3.5 text-[#C8FF35] shrink-0 mt-0.5" />
                          <span>{point}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-5 border-t border-[#232725] flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <span className="text-sm font-heading font-bold text-[#E9E5DC] block">
                        {article.authorName}
                      </span>
                      <span className="text-xs text-[#87908A]">
                        {article.authorRole}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => setSelectedArticle(article)}
                      className="px-6 py-3 rounded-full bg-[#C8FF35] text-[#0B0D0C] hover:bg-[#b8f020] font-heading font-extrabold text-xs tracking-wider transition-colors duration-150 inline-flex items-center gap-2 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8FF35]"
                      id={`read-article-${article.id}`}
                    >
                      <span>Read Full Article</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })()
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {filteredArticles.map((article) => (
              <article
                key={article.id}
                className="group bg-[#151817] border border-[#232725] hover:border-[#3A403C] rounded-2xl overflow-hidden flex flex-col justify-between transition-colors duration-200"
              >
                <div>
                  {/* 4:3 Editorial Photo */}
                  <button
                    type="button"
                    onClick={() => setSelectedArticle(article)}
                    className="relative aspect-[4/3] w-full overflow-hidden bg-[#0e100f] block text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8FF35]"
                    aria-label={`Read article: ${article.title}`}
                  >
                    <ArticleImage
                      src={article.imageUrl}
                      alt={article.imageAlt}
                      category={article.category}
                      title={article.title}
                      className="w-full h-full object-cover object-center brightness-[0.80] contrast-[1.08] group-hover:scale-[1.03] group-hover:brightness-[0.90] transition-all duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#151817] via-[#151817]/20 to-transparent" />
                    <span className="absolute bottom-3 left-5 font-numbers text-4xl text-[#E9E5DC]/35 group-hover:text-[#C8FF35]/80 transition-colors tabular-nums">
                      {article.issueNumber}
                    </span>
                  </button>

                  {/* Card Body */}
                  <div className="p-6 sm:p-7">
                    {/* Zero-Pill Metadata */}
                    <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-[#87908A] mb-3">
                      <span className="text-[#C8FF35] font-semibold">
                        {article.category.charAt(0) + article.category.slice(1).toLowerCase()}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{article.readTimeMinutes} min read</span>
                      <span aria-hidden="true">·</span>
                      <span>{article.publishedDate}</span>
                    </div>

                    <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#E9E5DC] group-hover:text-white leading-snug mb-3 text-balance">
                      <button
                        type="button"
                        onClick={() => setSelectedArticle(article)}
                        className="text-left hover:text-[#C8FF35] transition-colors focus-visible:outline-none focus-visible:underline"
                      >
                        {article.title}
                      </button>
                    </h3>

                    <p className="text-sm text-[#87908A] leading-relaxed line-clamp-3">
                      {article.excerpt}
                    </p>
                  </div>
                </div>

                {/* Card Footer */}
                <div className="px-6 sm:px-7 pb-6 pt-4 border-t border-[#232725] flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <span className="text-xs font-heading font-bold text-[#E9E5DC] block truncate">
                      {article.authorName}
                    </span>
                    <span className="text-[11px] text-[#87908A] block truncate">
                      {article.authorRole}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedArticle(article)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#232725] hover:bg-[#C8FF35] text-[#E9E5DC] hover:text-[#0B0D0C] text-xs font-heading font-bold transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8FF35]"
                    id={`read-article-${article.id}`}
                  >
                    <span>Read Guide</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      {/* Full-Length Editorial Article Reader Modal */}
      {selectedArticle && (
        <div
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-0 sm:p-6"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelectedArticle(null);
          }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="article-reader-title"
        >
          <div className="relative w-full max-w-4xl h-full sm:h-[90vh] bg-[#101312] sm:border sm:border-[#2B302D] sm:rounded-2xl overflow-hidden flex flex-col shadow-2xl">
            {/* Sticky Reader Top Bar & Progress Indicator */}
            <div className="shrink-0 bg-[#0B0D0C]/95 border-b border-[#232725] px-5 sm:px-8 py-4 flex items-center justify-between gap-4 relative">
              <div className="flex items-center gap-3 min-w-0">
                <BookOpen className="w-4 h-4 text-[#C8FF35] shrink-0" />
                <div className="flex items-center gap-2 text-xs font-mono text-[#87908A] truncate">
                  <span className="text-[#C8FF35] font-semibold">
                    {selectedArticle.category.charAt(0) + selectedArticle.category.slice(1).toLowerCase()}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="truncate">{selectedArticle.title}</span>
                </div>
              </div>

              <div className="flex items-center gap-4 shrink-0">
                <span className="hidden sm:inline-flex items-center gap-1.5 text-xs font-mono text-[#87908A] tabular-nums">
                  <Clock className="w-3.5 h-3.5 text-[#C8FF35]" />
                  {selectedArticle.readTimeMinutes} min read
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedArticle(null)}
                  className="p-2 rounded-full bg-[#151817] hover:bg-[#232725] text-[#E9E5DC] border border-[#2B302D] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8FF35]"
                  aria-label="Close article reader"
                  id="close-article-reader"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Scroll Reading Progress Bar */}
              <div
                className="absolute bottom-0 left-0 h-[2px] bg-[#C8FF35] transition-transform duration-150 origin-left"
                style={{ width: `${readProgress}%` }}
                aria-hidden="true"
              />
            </div>

            {/* Scrollable Article Content */}
            <div
              ref={readerScrollRef}
              onScroll={handleReaderScroll}
              className="flex-1 overflow-y-auto px-5 sm:px-10 py-8 sm:py-12"
            >
              <div className="max-w-2xl mx-auto">
                {/* Article Header Metadata */}
                <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-[#87908A] mb-4">
                  <span className="text-[#C8FF35] font-semibold">
                    Issue {selectedArticle.issueNumber}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{selectedArticle.category.charAt(0) + selectedArticle.category.slice(1).toLowerCase()}</span>
                  <span aria-hidden="true">·</span>
                  <span>{selectedArticle.publishedDate}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{selectedArticle.readTimeMinutes} min read</span>
                </div>

                <h1
                  id="article-reader-title"
                  className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#E9E5DC] leading-[1.08] tracking-tight text-balance mb-5"
                >
                  {selectedArticle.title}
                </h1>

                <p className="text-base sm:text-lg text-[#B5BCB8] leading-relaxed mb-6">
                  {selectedArticle.subtitle}
                </p>

                <div className="flex items-center justify-between py-4 border-y border-[#232725] mb-8">
                  <div>
                    <span className="text-sm font-heading font-bold text-[#E9E5DC] block">
                      By {selectedArticle.authorName}
                    </span>
                    <span className="text-xs text-[#87908A]">
                      {selectedArticle.authorRole}
                    </span>
                  </div>
                  <span className="text-xs font-mono text-[#87908A]">
                    FORGE Editorial Standard
                  </span>
                </div>

                {/* Editorial Cover Photography */}
                <div className="relative aspect-[4/3] w-full rounded-xl overflow-hidden bg-[#0B0D0C] border border-[#232725] mb-10">
                  <ArticleImage
                    src={selectedArticle.imageUrl}
                    alt={selectedArticle.imageAlt}
                    category={selectedArticle.category}
                    title={selectedArticle.title}
                    className="w-full h-full object-cover object-center"
                  />
                </div>

                {/* Key Takeaways Summary Box (Hairline border, no thick left stripe) */}
                <div className="bg-[#151817] border border-[#2B302D] rounded-xl p-6 sm:p-7 mb-12">
                  <h2 className="font-heading text-sm font-bold uppercase tracking-wider text-[#C8FF35] mb-4">
                    Executive Summary & Key Takeaways
                  </h2>
                  <ul className="space-y-3">
                    {selectedArticle.keyTakeaways.map((takeaway) => (
                      <li key={takeaway} className="flex items-start gap-3 text-sm text-[#E9E5DC] leading-relaxed">
                        <Check className="w-4 h-4 text-[#C8FF35] shrink-0 mt-1" />
                        <span>{takeaway}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Long-Form Body Sections */}
                <div className="space-y-12">
                  {selectedArticle.sections.map((section, idx) => (
                    <section key={section.heading} className="space-y-5">
                      <h2 className="font-heading text-xl sm:text-2xl font-bold text-[#E9E5DC] leading-snug">
                        <span className="font-mono text-sm text-[#C8FF35] mr-2.5 tabular-nums">
                          0{idx + 1}.
                        </span>
                        {section.heading}
                      </h2>

                      <div className="space-y-5 text-[15px] sm:text-base text-[#C7CBC8] leading-[1.75]">
                        {section.paragraphs.map((paragraph, pIdx) => (
                          <p key={pIdx}>{paragraph}</p>
                        ))}
                      </div>

                      {section.protocolTitle && section.protocolItems && (
                        <div className="bg-[#151817] border border-[#232725] rounded-xl p-5 sm:p-6 mt-6">
                          <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-[#C8FF35] mb-4">
                            {section.protocolTitle}
                          </h3>
                          <div className="divide-y divide-[#232725]">
                            {section.protocolItems.map((item) => (
                              <div
                                key={item.label}
                                className="py-2.5 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-4 text-xs sm:text-sm"
                              >
                                <span className="font-medium text-[#E9E5DC]">{item.label}</span>
                                <span className="font-mono text-[#87908A] tabular-nums">{item.value}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </section>
                  ))}
                </div>

                {/* Article Bottom CTA */}
                <div className="mt-14 pt-8 border-t border-[#232725]">
                  <div className="bg-[#151817] border border-[#2B302D] rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                    <div>
                      <span className="text-xs font-mono text-[#C8FF35] block mb-1">
                        Put This Into Practice
                      </span>
                      <h3 className="font-heading text-xl font-bold text-[#E9E5DC]">
                        Train alongside our coaching staff at FORGE.
                      </h3>
                      <p className="text-xs sm:text-sm text-[#87908A] mt-1">
                        Book a one-on-one session or call +91 99876 84057 to speak directly with our club floor.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        const type = selectedArticle.relatedBookingType;
                        const label = `${selectedArticle.title} — Coaching Inquiry`;
                        setSelectedArticle(null);
                        onOpenBooking(type, label);
                      }}
                      className="px-6 py-3 rounded-full bg-[#C8FF35] hover:bg-[#b8f020] text-[#0B0D0C] font-heading font-extrabold text-xs tracking-wider transition-colors whitespace-nowrap shrink-0"
                    >
                      {selectedArticle.relatedBookingLabel}
                    </button>
                  </div>
                </div>

                {/* Prev / Next Article Navigation */}
                <div className="mt-10 pt-6 border-t border-[#232725] grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {previousArticle ? (
                    <button
                      type="button"
                      onClick={() => setSelectedArticle(previousArticle)}
                      className="p-4 rounded-xl bg-[#151817] border border-[#232725] hover:border-[#C8FF35] text-left transition-colors group"
                    >
                      <span className="text-[11px] font-mono text-[#87908A] flex items-center gap-1.5 mb-1">
                        <ArrowLeft className="w-3.5 h-3.5 text-[#C8FF35]" />
                        Previous Article
                      </span>
                      <span className="text-sm font-heading font-bold text-[#E9E5DC] group-hover:text-[#C8FF35] line-clamp-1 block">
                        {previousArticle.title}
                      </span>
                    </button>
                  ) : (
                    <div />
                  )}

                  {nextArticle && (
                    <button
                      type="button"
                      onClick={() => setSelectedArticle(nextArticle)}
                      className="p-4 rounded-xl bg-[#151817] border border-[#232725] hover:border-[#C8FF35] text-left sm:text-right transition-colors group"
                    >
                      <span className="text-[11px] font-mono text-[#87908A] flex items-center sm:justify-end gap-1.5 mb-1">
                        Next Article
                        <ArrowRight className="w-3.5 h-3.5 text-[#C8FF35]" />
                      </span>
                      <span className="text-sm font-heading font-bold text-[#E9E5DC] group-hover:text-[#C8FF35] line-clamp-1 block">
                        {nextArticle.title}
                      </span>
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
