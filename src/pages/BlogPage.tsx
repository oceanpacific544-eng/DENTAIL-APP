import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, CalendarCheck, CheckCircle2 } from 'lucide-react';
import { BLOG_ARTICLES } from '../data/clinicData';
import { useClinic } from '../context/ClinicContext';
import { BlogArticle } from '../types/clinic';
import { ClinicImage } from '../components/ClinicImage';

const BLOG_CATEGORIES = ['All', 'Oral Hygiene', 'Clear Aligners', 'Root Canal Care'] as const;

export const BlogPage: React.FC = () => {
  const { openBookingModal, trackEvent } = useClinic();
  const [category, setCategory] = useState<(typeof BLOG_CATEGORIES)[number]>('All');
  const [activeArticle, setActiveArticle] = useState<BlogArticle | null>(null);

  const filtered =
    category === 'All'
      ? BLOG_ARTICLES
      : BLOG_ARTICLES.filter((a) => a.category === category);

  const handleOpenArticle = (article: BlogArticle) => {
    setActiveArticle(article);
    trackEvent('blog_read', article.title);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (activeArticle) {
    return (
      <div className="bg-white py-12 lg:py-16">
        <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={() => setActiveArticle(null)}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-[#0F2942] mb-6 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            Back to All Dental Articles
          </button>

          <div className="text-xs text-slate-500 flex flex-wrap items-center gap-2">
            <span className="font-semibold text-[#0D9488]">{activeArticle.category}</span>
            <span aria-hidden="true">·</span>
            <span>{activeArticle.publishedDate}</span>
            <span aria-hidden="true">·</span>
            <span>{activeArticle.readTime}</span>
            <span aria-hidden="true">·</span>
            <span>By {activeArticle.author}</span>
          </div>

          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#0F2942] mt-3 leading-tight text-balance">
            {activeArticle.title}
          </h1>

          <div className="mt-6 h-64 sm:h-80 rounded-2xl overflow-hidden border border-slate-200">
            <ClinicImage
              src={activeArticle.imageSrc}
              alt={activeArticle.imageAlt}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="mt-8 space-y-7">
            {activeArticle.sections.map((sec) => (
              <section key={sec.heading}>
                <h2 className="font-display text-xl font-bold text-[#0F2942]">{sec.heading}</h2>
                <p className="mt-2.5 text-base text-slate-700 leading-relaxed">{sec.body}</p>
              </section>
            ))}
          </div>

          <div className="mt-10 rounded-2xl border border-slate-200 bg-[#E6F4F1]/50 p-6">
            <h3 className="font-display text-base font-bold text-[#0F2942]">
              Doctor’s Key Takeaways
            </h3>
            <ul className="mt-3 space-y-2.5 text-sm text-slate-700">
              {activeArticle.keyTakeaways.map((tip) => (
                <li key={tip} className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="w-4 h-4 text-[#0D9488] shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-10 pt-6 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-sm text-slate-600">
              Have a question about this topic? Speak directly with {activeArticle.author}.
            </p>
            <button
              type="button"
              onClick={() => openBookingModal()}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0D9488] text-white text-sm font-semibold hover:bg-[#0F766E] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <CalendarCheck className="w-4 h-4" aria-hidden="true" />
              Book Consultation
            </button>
          </div>
        </article>
      </div>
    );
  }

  return (
    <div className="bg-white">
      <section className="bg-[#E6F4F1]/50 border-b border-slate-200/70 py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold text-[#0D9488]">
            Evidence-Based Patient Education
          </p>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0F2942] mt-2 tracking-tight text-balance">
            Dental Health Blog
          </h1>
          <p className="mt-3 text-base text-slate-600 max-w-2xl">
            Practical guides written by our MDS specialists on everyday oral care, adult aligners, and painless endodontics.
          </p>

          <div className="mt-7 flex flex-wrap gap-2">
            {BLOG_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`px-4 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  category === cat
                    ? 'bg-[#0F2942] text-white'
                    : 'bg-white border border-slate-200 text-slate-600 hover:text-[#0F2942]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          {filtered.map((article) => (
            <article
              key={article.id}
              className="rounded-2xl border border-slate-200 bg-white overflow-hidden flex flex-col justify-between hover:border-[#0D9488]/60 transition-colors"
            >
              <div>
                <div className="h-48 overflow-hidden bg-slate-100">
                  <ClinicImage
                    src={article.imageSrc}
                    alt={article.imageAlt}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6">
                  <div className="text-xs text-slate-500 flex flex-wrap items-center gap-2">
                    <span className="font-semibold text-[#0D9488]">{article.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{article.readTime}</span>
                  </div>
                  <h2 className="font-display text-lg font-bold text-[#0F2942] mt-2 leading-snug">
                    {article.title}
                  </h2>
                  <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">{article.excerpt}</p>
                </div>
              </div>

              <div className="px-6 pb-6 pt-3 border-t border-slate-100 flex items-center justify-between gap-3">
                <span className="text-xs text-slate-500">{article.author}</span>
                <button
                  type="button"
                  onClick={() => handleOpenArticle(article)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0D9488] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Read Article
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
};
