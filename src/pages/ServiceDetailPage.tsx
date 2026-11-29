import React from 'react';
import { ArrowLeft, ArrowRight, CalendarCheck, CheckCircle2, Clock, CreditCard } from 'lucide-react';
import { TREATMENTS } from '../data/clinicData';
import { useClinic } from '../context/ClinicContext';
import { ServiceSlug } from '../types/clinic';
import { ClinicImage } from '../components/ClinicImage';

export const ServiceDetailPage: React.FC<{ slug: ServiceSlug }> = ({ slug }) => {
  const { navigate, openBookingModal } = useClinic();
  const service = TREATMENTS.find((t) => t.slug === slug) || TREATMENTS[0];
  const otherServices = TREATMENTS.filter((t) => t.slug !== service.slug).slice(0, 3);

  return (
    <div className="bg-white">
      {/* Service Hero */}
      <section className="bg-[#E6F4F1]/50 border-b border-slate-200/70 py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={() => navigate('/treatments')}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-[#0F2942] mb-5 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            All Treatments
          </button>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-center">
              <div className="text-xs text-slate-600 flex flex-wrap items-center gap-2">
                <span className="font-semibold text-[#0D9488]">{service.category}</span>
                <span aria-hidden="true">·</span>
                <span>Led by {service.doctorName}</span>
              </div>
              <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0F2942] mt-2 tracking-tight text-balance">
                {service.title}
              </h1>
              <p className="mt-4 text-base text-slate-600 leading-relaxed">{service.subtitle}</p>
              <p className="mt-3 text-sm text-slate-600 leading-relaxed">{service.summary}</p>

              <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="rounded-xl bg-white border border-slate-200 p-4">
                  <div className="text-xs text-slate-500">Transparent Fee (INR)</div>
                  <div className="text-lg font-bold text-[#0F2942] tabular-nums mt-0.5">
                    {service.priceRangeInr}
                  </div>
                </div>
                <div className="rounded-xl bg-white border border-slate-200 p-4">
                  <div className="text-xs text-slate-500">Clinical Timeline</div>
                  <div className="text-sm font-semibold text-[#0F2942] mt-1">
                    {service.durationSummary}
                  </div>
                </div>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => openBookingModal(service.slug)}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#0D9488] text-white text-sm font-semibold hover:bg-[#0F766E] transition-colors cursor-pointer"
                >
                  <CalendarCheck className="w-4 h-4" aria-hidden="true" />
                  Book {service.shortTitle} Consult
                </button>
                {service.emiAvailable && service.emiMonthlyInr && (
                  <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#0F2942]">
                    <CreditCard className="w-4 h-4 text-[#0D9488]" aria-hidden="true" />
                    <span className="tabular-nums">
                      0% EMI from ₹{service.emiMonthlyInr.toLocaleString('en-IN')}/mo
                    </span>
                  </div>
                )}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="h-72 sm:h-96 lg:h-full rounded-2xl overflow-hidden border border-slate-200 bg-white">
                <ClinicImage
                  src={service.heroImage}
                  alt={service.heroImageAlt}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits & Step-by-Step Procedure */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-5">
              <h2 className="font-display text-2xl font-bold text-[#0F2942]">
                Key Clinical Benefits
              </h2>
              <ul className="mt-5 space-y-3.5">
                {service.benefits.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-3 text-sm text-slate-700">
                    <CheckCircle2
                      className="w-4 h-4 text-[#0D9488] shrink-0 mt-1"
                      aria-hidden="true"
                    />
                    <span className="leading-relaxed">{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-7">
              <h2 className="font-display text-2xl font-bold text-[#0F2942]">
                Step-by-Step Procedure Breakdown
              </h2>
              <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {service.procedures.map((proc) => (
                  <div key={proc.step} className="rounded-2xl border border-slate-200 p-5 bg-white">
                    <div className="flex items-center justify-between text-xs text-slate-500">
                      <span className="font-mono font-semibold text-[#0D9488]">Step {proc.step}</span>
                      <span className="tabular-nums">{proc.duration}</span>
                    </div>
                    <h3 className="font-display text-base font-bold text-[#0F2942] mt-2">
                      {proc.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                      {proc.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Optional Single vs Full-Mouth Implants Highlight */}
          {service.highlightBox && (
            <div className="rounded-2xl border border-slate-200 bg-[#E6F4F1]/40 p-6 sm:p-8">
              <h2 className="font-display text-xl sm:text-2xl font-bold text-[#0F2942]">
                {service.highlightBox.title}
              </h2>
              <div className="mt-5 grid grid-cols-1 md:grid-cols-3 gap-5">
                {service.highlightBox.points.map((pt) => (
                  <div key={pt.label} className="rounded-xl bg-white border border-slate-200 p-5">
                    <h3 className="font-display text-sm font-bold text-[#0D9488]">{pt.label}</h3>
                    <p className="mt-2 text-sm text-slate-600 leading-relaxed">{pt.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Optional Orthodontics Comparison Table */}
          {service.comparisonTable && (
            <div>
              <h2 className="font-display text-2xl font-bold text-[#0F2942]">
                Metal Braces vs. Ceramic Braces vs. Clear Aligners
              </h2>
              <p className="mt-2 text-sm text-slate-600">
                Side-by-side comparison to help you choose the best fit for your lifestyle and budget.
              </p>
              <div className="mt-5 overflow-x-auto rounded-2xl border border-slate-200">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200">
                      {service.comparisonTable.headers.map((header) => (
                        <th
                          key={header}
                          className="py-3.5 px-4 text-xs font-bold text-[#0F2942] whitespace-nowrap"
                        >
                          {header}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 text-sm">
                    {service.comparisonTable.rows.map((row) => (
                      <tr key={row.feature} className="hover:bg-slate-50/70">
                        <td className="py-3.5 px-4 font-semibold text-[#0F2942] whitespace-nowrap">
                          {row.feature}
                        </td>
                        {row.values.map((val, i) => (
                          <td key={i} className="py-3.5 px-4 text-slate-600 tabular-nums">
                            {val}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Recovery Timeline & Post-Care Checklist */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-6 rounded-2xl border border-slate-200 p-6">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#0D9488]">
                <Clock className="w-4 h-4" aria-hidden="true" />
                Expected Recovery Timeline
              </div>
              <div className="mt-4 space-y-4">
                {service.recoveryTimeline.map((item) => (
                  <div key={item.phase} className="pb-4 last:pb-0 border-b last:border-b-0 border-slate-100">
                    <div className="text-sm font-bold text-[#0F2942] tabular-nums">{item.phase}</div>
                    <p className="mt-1 text-sm text-slate-600 leading-relaxed">{item.guidance}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6 rounded-2xl border border-slate-200 p-6 bg-slate-50/60">
              <h2 className="font-display text-lg font-bold text-[#0F2942]">
                Doctor’s Post-Care Guidelines
              </h2>
              <ul className="mt-4 space-y-3 text-sm text-slate-700">
                {service.postCareChecklist.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#0D9488] shrink-0 mt-1" aria-hidden="true" />
                    <span className="leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Related Treatments */}
          <div className="pt-8 border-t border-slate-200">
            <h2 className="font-display text-xl font-bold text-[#0F2942]">
              Explore Related Treatments
            </h2>
            <div className="mt-5 grid grid-cols-1 md:grid-cols-3 gap-5">
              {otherServices.map((item) => (
                <button
                  key={item.slug}
                  type="button"
                  onClick={() => navigate(item.route)}
                  className="text-left rounded-2xl border border-slate-200 p-5 hover:border-[#0D9488] transition-colors cursor-pointer"
                >
                  <div className="text-xs font-semibold text-[#0D9488]">{item.category}</div>
                  <div className="font-display text-base font-bold text-[#0F2942] mt-1">
                    {item.shortTitle}
                  </div>
                  <div className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-slate-600">
                    Read Guide <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
