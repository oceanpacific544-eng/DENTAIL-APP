import React, { useState } from 'react';
import { CheckCircle2, ChevronDown, CreditCard, Search } from 'lucide-react';
import { CARE_GUIDES, FAQS } from '../data/clinicData';
import { useClinic } from '../context/ClinicContext';

const FAQ_CATEGORIES = [
  'All',
  'Costs & 0% EMI',
  'Pain & Comfort',
  'Treatments',
  'Hygiene & Safety',
] as const;

export const ResourcesFaqPage: React.FC = () => {
  const { openBookingModal } = useClinic();
  const [searchQuery, setSearchQuery] = useState('');
  const [category, setCategory] = useState<(typeof FAQ_CATEGORIES)[number]>('All');
  const [openFaqId, setOpenFaqId] = useState<string>(FAQS[0].id);

  const filteredFaqs = FAQS.filter((item) => {
    const matchesCat = category === 'All' || item.category === category;
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      item.question.toLowerCase().includes(q) ||
      item.answer.toLowerCase().includes(q);
    return matchesCat && matchesSearch;
  });

  return (
    <div className="bg-white">
      <section className="bg-[#E6F4F1]/50 border-b border-slate-200/70 py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold text-[#0D9488]">
            Patient Education & Financial Transparency
          </p>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0F2942] mt-2 tracking-tight text-balance">
            Patient Resources, Care Guides & FAQs
          </h1>
          <p className="mt-3 text-base text-slate-600 max-w-2xl">
            Clear answers on treatment costs in INR, 0% interest EMI options, pain management, post-extraction care, and corporate OPD insurance claims.
          </p>

          <div className="mt-7 max-w-lg relative">
            <Search
              className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              aria-label="Search patient FAQs"
              placeholder="Search questions (e.g. EMI, painless RCT, autoclave, insurance)"
              className="w-full rounded-xl border border-slate-300 bg-white pl-10 pr-4 py-3 text-sm text-[#0F2942] focus:border-[#0D9488] focus:outline-none"
            />
          </div>
        </div>
      </section>

      {/* Searchable FAQ Accordion */}
      <section className="py-14">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-2 mb-6">
            {FAQ_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  category === cat
                    ? 'bg-[#0F2942] text-white'
                    : 'bg-slate-100 text-slate-600 hover:text-[#0F2942]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {filteredFaqs.length === 0 ? (
            <div className="rounded-2xl border border-slate-200 p-8 text-center">
              <p className="text-sm text-slate-600">
                No questions matched “{searchQuery}”. Try clearing the search filter or book a quick call with our desk.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setCategory('All');
                }}
                className="mt-4 text-xs font-semibold text-[#0D9488] hover:underline cursor-pointer"
              >
                Reset Search
              </button>
            </div>
          ) : (
            <div className="divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white">
              {filteredFaqs.map((faq) => {
                const isOpen = openFaqId === faq.id;
                return (
                  <div key={faq.id}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaqId(isOpen ? '' : faq.id)}
                      className="w-full text-left px-6 py-5 flex items-center justify-between gap-4 hover:bg-slate-50/70 transition-colors cursor-pointer"
                    >
                      <div>
                        <span className="text-xs font-semibold text-[#0D9488] block mb-1">
                          {faq.category}
                        </span>
                        <span className="font-display text-base font-bold text-[#0F2942]">
                          {faq.question}
                        </span>
                      </div>
                      <ChevronDown
                        className={`w-5 h-5 text-slate-500 shrink-0 transition-transform ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && (
                      <div className="px-6 pb-5 text-sm text-slate-600 leading-relaxed">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Pre/Post Care Guides & Insurance Partners */}
      <section className="py-14 bg-slate-50 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0F2942]">
                Care Checklists & 0% EMI / Insurance Partners
              </h2>
              <p className="text-sm text-slate-600 mt-1">
                Available offline anytime inside the installed clinic app.
              </p>
            </div>
            <button
              type="button"
              onClick={() => openBookingModal()}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#0D9488] text-white text-xs font-semibold hover:bg-[#0F766E] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <CreditCard className="w-4 h-4" aria-hidden="true" />
              Request 0% EMI Estimate
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {CARE_GUIDES.map((guide) => (
              <div key={guide.title} className="rounded-2xl border border-slate-200 bg-white p-6">
                <h3 className="font-display text-lg font-bold text-[#0F2942]">{guide.title}</h3>
                <ul className="mt-4 space-y-3 text-sm text-slate-600">
                  {guide.items.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="w-4 h-4 text-[#0D9488] shrink-0 mt-1"
                        aria-hidden="true"
                      />
                      <span className="leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
