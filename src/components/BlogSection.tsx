import React, { useState, useEffect, useRef } from 'react';
import {
  ArrowRight,
  ArrowLeft,
  ArrowUpRight,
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
  activeArticleSlug: string | null;
  onNavigatePath: (path: string) => void;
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
      width={800}
      height={600}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
      loading="lazy"
    />
  );
};

export const BlogSection: React.FC<BlogSectionProps> = ({
  onOpenBooking,
  activeArticleSlug,
  onNavigatePath
}) => {
  const [activeCategory, setActiveCategory] = useState<BlogCategory>('ALL');
  const [readProgress, setReadProgress] = useState(0);
  const readerScrollRef = useRef<HTMLDivElement>(null);

  const selectedArticle = activeArticleSlug
    ? BLOG_ARTICLES.find((a) => a.slug === activeArticleSlug) || null
    : null;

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

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    onNavigatePath(path);
  };

  useEffect(() => {
    if (!selectedArticle) return;
    setReadProgress(0);
    if (readerScrollRef.current) {
      readerScrollRef.current.scrollTop = 0;
    }
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onNavigatePath('/journal');
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedArticle, onNavigatePath]);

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
    <section
      data-section="journal"
      className="py-24 bg-[#0B0D0C] border-t border-[#1C201E] relative"
    >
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
            Long-form coaching manuals authored by our performance staff at our{' '}
            <a
              href="/location"
              onClick={(e) => handleLinkClick(e, '/location')}
              className="text-[#C8FF35] hover:underline"
            >
              gym in Lower Parel
            </a>
            —covering progressive strength training, daily protein intake, and restorative yoga.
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
            const articlePath = `/journal/${article.slug}`;
            return (
              <article
                key={article.id}
                className="bg-[#151817] border border-[#232725] rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch"
              >
                <figure className="lg:col-span-6 flex flex-col bg-[#0e100f] m-0">
                  <a
                    href={articlePath}
                    onClick={(e) => handleLinkClick(e, articlePath)}
                    className="relative flex-1 min-h-[260px] lg:min-h-[380px] overflow-hidden block"
                  >
                    <ArticleImage
                      src={article.imageUrl}
                      alt={article.imageAlt}
                      category={article.category}
                      title={article.title}
                      className="w-full h-full object-cover object-center brightness-[0.82] contrast-[1.08]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#151817]/70 via-transparent to-transparent" />
                  </a>
                  <figcaption className="px-6 py-3 bg-[#101312] border-t border-[#232725] text-xs font-mono text-[#87908A]">
                    {article.imageCaption}
                  </figcaption>
                </figure>

                <div className="lg:col-span-6 p-7 sm:p-10 flex flex-col justify-between">
                  <div>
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
                      <a
                        href={articlePath}
                        onClick={(e) => handleLinkClick(e, articlePath)}
                        className="hover:text-[#C8FF35] transition-colors"
                      >
                        {article.title}
                      </a>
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

                    <a
                      href={articlePath}
                      onClick={(e) => handleLinkClick(e, articlePath)}
                      className="px-6 py-3 rounded-full bg-[#C8FF35] text-[#0B0D0C] hover:bg-[#b8f020] font-heading font-extrabold text-xs tracking-wider transition-colors duration-150 inline-flex items-center gap-2 whitespace-nowrap shrink-0"
                    >
                      <span>Read Full Article</span>
                      <ArrowRight className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </article>
            );
          })()
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {filteredArticles.map((article) => {
              const articlePath = `/journal/${article.slug}`;
              return (
                <article
                  key={article.id}
                  className="group bg-[#151817] border border-[#232725] hover:border-[#3A403C] rounded-2xl overflow-hidden flex flex-col justify-between transition-colors duration-200"
                >
                  <div>
                    {/* 4:3 Compressed WebP Editorial Photo with visible Figcaption directly beneath */}
                    <figure className="m-0 bg-[#0e100f]">
                      <a
                        href={articlePath}
                        onClick={(e) => handleLinkClick(e, articlePath)}
                        className="relative aspect-[4/3] w-full overflow-hidden block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8FF35]"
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
                      </a>
                      <figcaption className="px-6 py-2.5 bg-[#101312] border-y border-[#232725] text-[11px] font-mono text-[#87908A] leading-snug">
                        {article.imageCaption}
                      </figcaption>
                    </figure>

                    {/* Card Body */}
                    <div className="p-6 sm:p-7">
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
                        <a
                          href={articlePath}
                          onClick={(e) => handleLinkClick(e, articlePath)}
                          className="text-left hover:text-[#C8FF35] transition-colors"
                        >
                          {article.title}
                        </a>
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

                    <a
                      href={articlePath}
                      onClick={(e) => handleLinkClick(e, articlePath)}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#232725] hover:bg-[#C8FF35] text-[#E9E5DC] hover:text-[#0B0D0C] text-xs font-heading font-bold transition-colors duration-150 whitespace-nowrap shrink-0"
                    >
                      <span>Read Guide</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>

      {/* Full-Length Editorial Article Reader Modal (Clean URL Synced) */}
      {selectedArticle && (
        <div
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-0 sm:p-6"
          onClick={(e) => {
            if (e.target === e.currentTarget) onNavigatePath('/journal');
          }}
          role="dialog"
          aria-modal="true"
          aria-label={selectedArticle.title}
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
                <a
                  href="/journal"
                  onClick={(e) => handleLinkClick(e, '/journal')}
                  className="p-2 rounded-full bg-[#151817] hover:bg-[#232725] text-[#E9E5DC] border border-[#2B302D] transition-colors"
                  aria-label="Close article reader"
                >
                  <X className="w-4 h-4" />
                </a>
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

                {/* H1 leading with the article's main keyword */}
                <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#E9E5DC] leading-[1.08] tracking-tight text-balance mb-5">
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
                    /journal/{selectedArticle.slug}
                  </span>
                </div>

                {/* Editorial Cover Photography + Visible Figcaption */}
                <figure className="rounded-xl overflow-hidden bg-[#0B0D0C] border border-[#232725] mb-10 m-0">
                  <div className="relative aspect-[4/3] w-full">
                    <ArticleImage
                      src={selectedArticle.imageUrl}
                      alt={selectedArticle.imageAlt}
                      category={selectedArticle.category}
                      title={selectedArticle.title}
                      className="w-full h-full object-cover object-center"
                    />
                  </div>
                  <figcaption className="px-5 py-3 bg-[#151817] border-t border-[#232725] text-xs font-mono text-[#87908A] leading-relaxed">
                    {selectedArticle.imageCaption}
                  </figcaption>
                </figure>

                {/* Key Takeaways Summary Box */}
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

                {/* Long-Form Body Sections (H2 tags) */}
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

                {/* Internal Club Links & Outbound Scientific References */}
                <div className="mt-12 pt-8 border-t border-[#232725] grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Internal Links */}
                  <div className="bg-[#151817] border border-[#232725] rounded-xl p-5">
                    <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-[#C8FF35] mb-4">
                      Explore Related FORGE Pages
                    </h2>
                    <ul className="space-y-3">
                      {selectedArticle.internalLinks.map((link) => (
                        <li key={link.href + link.label}>
                          <a
                            href={link.href}
                            onClick={(e) => handleLinkClick(e, link.href)}
                            className="group block text-sm font-heading font-bold text-[#E9E5DC] hover:text-[#C8FF35] transition-colors"
                          >
                            <span className="inline-flex items-center gap-1.5">
                              <span>{link.label}</span>
                              <ArrowRight className="w-3.5 h-3.5" />
                            </span>
                            <span className="block text-xs font-sans font-normal text-[#87908A] mt-0.5">
                              {link.description}
                            </span>
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Verified Outbound Links */}
                  <div className="bg-[#151817] border border-[#232725] rounded-xl p-5">
                    <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-[#C8FF35] mb-4">
                      External Research & Citations
                    </h2>
                    <ul className="space-y-3">
                      {selectedArticle.outboundLinks.map((link) => (
                        <li key={link.href}>
                          <a
                            href={link.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group block text-sm font-heading font-bold text-[#E9E5DC] hover:text-[#C8FF35] transition-colors"
                          >
                            <span className="inline-flex items-center gap-1.5">
                              <span>{link.label}</span>
                              <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                            </span>
                            <span className="block text-xs font-mono font-normal text-[#87908A] mt-0.5">
                              Source: {link.source}
                            </span>
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Article Bottom CTA */}
                <div className="mt-8 bg-[#151817] border border-[#2B302D] rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                  <div>
                    <span className="text-xs font-mono text-[#C8FF35] block mb-1">
                      Put This Into Practice
                    </span>
                    <h3 className="font-heading text-xl font-bold text-[#E9E5DC]">
                      Train alongside our coaching staff at FORGE.
                    </h3>
                    <p className="text-xs sm:text-sm text-[#87908A] mt-1">
                      Book a one-on-one session or call{' '}
                      <a href="tel:+919987684057" className="text-[#C8FF35] hover:underline font-mono">
                        +91 99876 84057
                      </a>{' '}
                      to speak directly with our club floor.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      const type = selectedArticle.relatedBookingType;
                      const label = `${selectedArticle.title} — Coaching Inquiry`;
                      onNavigatePath('/');
                      onOpenBooking(type, label);
                    }}
                    className="px-6 py-3 rounded-full bg-[#C8FF35] hover:bg-[#b8f020] text-[#0B0D0C] font-heading font-extrabold text-xs tracking-wider transition-colors whitespace-nowrap shrink-0"
                  >
                    {selectedArticle.relatedBookingLabel}
                  </button>
                </div>

                {/* Prev / Next Article Navigation using Clean URL Anchor Tags */}
                <div className="mt-10 pt-6 border-t border-[#232725] grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {previousArticle ? (
                    <a
                      href={`/journal/${previousArticle.slug}`}
                      onClick={(e) => handleLinkClick(e, `/journal/${previousArticle.slug}`)}
                      className="p-4 rounded-xl bg-[#151817] border border-[#232725] hover:border-[#C8FF35] text-left transition-colors group block"
                    >
                      <span className="text-[11px] font-mono text-[#87908A] flex items-center gap-1.5 mb-1">
                        <ArrowLeft className="w-3.5 h-3.5 text-[#C8FF35]" />
                        Previous Article
                      </span>
                      <span className="text-sm font-heading font-bold text-[#E9E5DC] group-hover:text-[#C8FF35] line-clamp-1 block">
                        {previousArticle.title}
                      </span>
                    </a>
                  ) : (
                    <div />
                  )}

                  {nextArticle && (
                    <a
                      href={`/journal/${nextArticle.slug}`}
                      onClick={(e) => handleLinkClick(e, `/journal/${nextArticle.slug}`)}
                      className="p-4 rounded-xl bg-[#151817] border border-[#232725] hover:border-[#C8FF35] text-left sm:text-right transition-colors group block"
                    >
                      <span className="text-[11px] font-mono text-[#87908A] flex items-center sm:justify-end gap-1.5 mb-1">
                        Next Article
                        <ArrowRight className="w-3.5 h-3.5 text-[#C8FF35]" />
                      </span>
                      <span className="text-sm font-heading font-bold text-[#E9E5DC] group-hover:text-[#C8FF35] line-clamp-1 block">
                        {nextArticle.title}
                      </span>
                    </a>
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
