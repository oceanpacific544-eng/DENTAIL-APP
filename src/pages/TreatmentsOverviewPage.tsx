import React, { useState } from 'react';
import { ArrowRight, CalendarCheck, CheckCircle2 } from 'lucide-react';
import { TREATMENTS } from '../data/clinicData';
import { useClinic } from '../context/ClinicContext';
import { ClinicImage } from '../components/ClinicImage';

const CATEGORIES = [
  'All',
  'Restorative & Implants',
  'Endodontics',
  'Orthodontics',
  'Cosmetic',
  'Pediatric',
  'Preventive',
] as const;

export const TreatmentsOverviewPage: React.FC = () => {
  const { navigate, openBookingModal } = useClinic();
  const [selectedCategory, setSelectedCategory] = useState<(typeof CATEGORIES)[number]>('All');

  const filtered =
    selectedCategory === 'All'
      ? TREATMENTS
      : TREATMENTS.filter((t) => t.category === selectedCategory);

  return (
    <div className="bg-white">
      <section className="bg-[#E6F4F1]/50 border-b border-slate-200/70 py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold text-[#0D9488]">
            Comprehensive Dental Directory · Transparent INR Fees
          </p>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0F2942] mt-2 tracking-tight text-balance">
            All Treatments & Clinical Specialties
          </h1>
          <p className="mt-3 text-base text-slate-600 max-w-2xl">
            Explore evidence-based dental treatments led by MDS specialists. Treatments above ₹15,000 qualify for instant 0% interest EMI.
          </p>

          <div className="mt-7 flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  selectedCategory === cat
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
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          {filtered.map((item, idx) => (
            <article
              key={item.slug}
              className="rounded-2xl border border-slate-200 bg-white overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch"
            >
              <div className="lg:col-span-4 min-h-[220px]">
                <ClinicImage
                  src={item.heroImage}
                  alt={item.heroImageAlt}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="lg:col-span-8 p-6 sm:p-8 flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                    <span className="font-semibold text-[#0D9488]">
                      0{idx + 1}. {item.category}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>Lead: {item.doctorName}</span>
                    <span aria-hidden="true">·</span>
                    <span>{item.durationSummary}</span>
                  </div>

                  <h2 className="font-display text-2xl font-bold text-[#0F2942] mt-2">
                    {item.title}
                  </h2>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">{item.summary}</p>

                  <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-700">
                    {item.benefits.slice(0, 4).map((b) => (
                      <li key={b} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#0D9488] shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-5 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <div className="text-xs text-slate-500">Transparent Fee Range</div>
                    <div className="text-base font-bold text-[#0F2942] tabular-nums">
                      {item.priceRangeInr}
                    </div>
                    {item.emiAvailable && item.emiMonthlyInr && (
                      <div className="text-xs text-[#0D9488] font-medium tabular-nums">
                        0% EMI starts ₹{item.emiMonthlyInr.toLocaleString('en-IN')}/month
                      </div>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => openBookingModal(item.slug)}
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#0D9488] text-white text-xs font-semibold hover:bg-[#0F766E] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <CalendarCheck className="w-4 h-4" aria-hidden="true" />
                      Book Consultation
                    </button>
                    <button
                      type="button"
                      onClick={() => navigate(item.route)}
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-300 text-xs font-semibold text-[#0F2942] hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Full Guide & Timeline
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
};
