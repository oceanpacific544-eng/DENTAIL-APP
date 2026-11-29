import React, { useState } from 'react';
import { CalendarCheck } from 'lucide-react';
import { SMILE_CASES } from '../data/clinicData';
import { useClinic } from '../context/ClinicContext';
import { BeforeAfterSlider } from '../components/BeforeAfterSlider';

const GALLERY_FILTERS = ['All', 'Aligners', 'Veneers', 'Whitening', 'Implants'] as const;

export const SmileGalleryPage: React.FC = () => {
  const { openBookingModal, trackEvent } = useClinic();
  const [filter, setFilter] = useState<(typeof GALLERY_FILTERS)[number]>('All');

  const cases =
    filter === 'All'
      ? SMILE_CASES
      : SMILE_CASES.filter((c) => c.category === filter);

  return (
    <div className="bg-white">
      <section className="bg-[#E6F4F1]/50 border-b border-slate-200/70 py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold text-[#0D9488]">
            Verified Clinical Outcomes · Drag Sliders to Compare
          </p>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0F2942] mt-2 tracking-tight text-balance">
            Smile Gallery: Before & After Transformations
          </h1>
          <p className="mt-3 text-base text-slate-600 max-w-2xl">
            Slide left or right across each case study to inspect alignment, shade, and gum harmony results achieved at Bengaluru Dental Care.
          </p>

          <div className="mt-7 flex flex-wrap gap-2">
            {GALLERY_FILTERS.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`px-4 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  filter === cat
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
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {cases.map((item) => (
              <BeforeAfterSlider
                key={item.id}
                item={item}
                onInteract={() => trackEvent('gallery_compare', item.title)}
              />
            ))}
          </div>

          <div className="mt-14 rounded-2xl border border-slate-200 bg-[#E6F4F1]/40 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <h2 className="font-display text-xl font-bold text-[#0F2942]">
                Want a 3D Digital Preview of Your Future Smile?
              </h2>
              <p className="text-sm text-slate-600 mt-1">
                Book a 30-minute intraoral scan and smile design consultation with Dr. Priya Sharma or Dr. Meera Iyer.
              </p>
            </div>
            <button
              type="button"
              onClick={() => openBookingModal('cosmetic-dentistry')}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#0D9488] text-white text-sm font-semibold hover:bg-[#0F766E] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <CalendarCheck className="w-4 h-4" aria-hidden="true" />
              Book Smile Evaluation
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
