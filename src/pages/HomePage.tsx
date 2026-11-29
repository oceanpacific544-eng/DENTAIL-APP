import React, { useState } from 'react';
import {
  ArrowRight,
  CalendarCheck,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  MapPin,
  Phone,
  ShieldCheck,
  Star,
} from 'lucide-react';
import {
  CLINIC_INFO,
  TESTIMONIALS,
  TREATMENTS,
  TRUST_METRICS,
} from '../data/clinicData';
import { useClinic } from '../context/ClinicContext';
import { AppointmentRecord, ServiceSlug } from '../types/clinic';
import { ClinicImage } from '../components/ClinicImage';
import { ClinicMap } from '../components/ClinicMap';

export const HomePage: React.FC = () => {
  const { navigate, openBookingModal, bookAppointment } = useClinic();

  // Quick Appointment Bar State
  const [quickName, setQuickName] = useState('');
  const [quickPhone, setQuickPhone] = useState('');
  const [quickService, setQuickService] = useState<ServiceSlug>('dental-implants');
  const [quickDate, setQuickDate] = useState(() => {
    const d = new Date();
    d.setDate(d.getDate() + 1);
    return d.toISOString().split('T')[0];
  });
  const [quickBusy, setQuickBusy] = useState(false);
  const [quickError, setQuickError] = useState('');
  const [quickConfirmation, setQuickConfirmation] = useState<AppointmentRecord | null>(null);

  // Google Reviews Carousel State
  const [reviewStart, setReviewStart] = useState(0);

  const handleQuickSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setQuickError('');
    if (quickName.trim().length < 2) {
      setQuickError('Enter patient name.');
      return;
    }
    if (quickPhone.replace(/[\s\-+]/g, '').length < 10) {
      setQuickError('Enter a valid 10-digit mobile number.');
      return;
    }
    setQuickBusy(true);
    try {
      const rec = await bookAppointment({
        patientName: quickName,
        patientPhone: quickPhone,
        serviceSlug: quickService,
        preferredDate: quickDate,
        preferredSlot: '10:00 AM – 11:00 AM',
        emiRequested: quickService === 'dental-implants' || quickService === 'orthodontics',
      });
      setQuickConfirmation(rec);
      setQuickName('');
      setQuickPhone('');
    } catch (err) {
      setQuickError(err instanceof Error ? err.message : 'Unable to book slot right now.');
    } finally {
      setQuickBusy(false);
    }
  };

  const visibleReviews = [
    TESTIMONIALS[reviewStart % TESTIMONIALS.length],
    TESTIMONIALS[(reviewStart + 1) % TESTIMONIALS.length],
  ];

  return (
    <div>
      {/* Hero Split Section */}
      <section className="bg-gradient-to-b from-[#E6F4F1]/60 to-white pt-10 pb-12 lg:pt-14 lg:pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-xs sm:text-sm font-semibold text-[#0D9488]">
                Indiranagar, Bengaluru · Led by {CLINIC_INFO.chiefDoctor} (MDS)
              </p>
              <h1 className="font-display mt-3 text-[clamp(2.25rem,4vw,3.5rem)] font-extrabold tracking-tight text-[#0F2942] leading-[1.1] text-balance">
                Calm, Painless Dentistry Built Around Your Comfort
              </h1>
              <p className="mt-5 text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
                From single-sitting microscopic root canals to 3D-guided dental implants and clear aligners—experience honest treatment plans, Class-B sterilization, and transparent 0% EMI in INR.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => openBookingModal('dental-implants')}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#0D9488] text-white text-sm font-semibold hover:bg-[#0F766E] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <CalendarCheck className="w-4 h-4" aria-hidden="true" />
                  Book Consultation
                </button>
                <button
                  type="button"
                  onClick={() => navigate('/treatments')}
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl border border-slate-300 bg-white text-[#0F2942] text-sm font-semibold hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Explore All Treatments
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              <div className="mt-7 pt-6 border-t border-slate-200/80 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-slate-600">
                <span>{CLINIC_INFO.idaReg}</span>
                <span aria-hidden="true">·</span>
                <span>0% EMI from ₹2,042/mo</span>
                <span aria-hidden="true">·</span>
                <a
                  href={`tel:${CLINIC_INFO.emergencyDisplay.replace(/\s+/g, '')}`}
                  className="font-semibold text-[#F97316] hover:underline tabular-nums"
                >
                  Emergency Helpline: {CLINIC_INFO.emergencyDisplay}
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative h-80 sm:h-[420px] lg:h-full min-h-[380px] rounded-2xl overflow-hidden border border-slate-200 bg-white">
                <ClinicImage
                  src={CLINIC_INFO.images.heroDoctor}
                  alt="Dr. Priya Sharma, Chief Dental Surgeon at Bengaluru Dental Care in Indiranagar"
                  className="w-full h-full object-cover object-top"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0F2942]/90 via-[#0F2942]/45 to-transparent p-6 text-white">
                  <p className="font-display text-base font-bold">
                    {CLINIC_INFO.chiefDoctor}, {CLINIC_INFO.chiefCredentials}
                  </p>
                  <p className="text-xs text-slate-200 mt-0.5">
                    Founder & Chief Implantologist · 14+ Years Clinical Experience
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Full-Width Quick Appointment Booking Bar */}
          <div className="mt-10 rounded-2xl bg-white border border-slate-200 p-5 sm:p-6 shadow-sm">
            {quickConfirmation ? (
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#0D9488] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-sm font-bold text-[#0F2942]">
                      Confirmed for {quickConfirmation.patientName} ({quickConfirmation.serviceName})
                    </p>
                    <p className="text-xs text-slate-600 mt-0.5 tabular-nums">
                      Date: {quickConfirmation.preferredDate} · {quickConfirmation.preferredSlot} · Ref {quickConfirmation.id}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setQuickConfirmation(null)}
                  className="text-xs font-semibold text-[#0D9488] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Book Another Slot
                </button>
              </div>
            ) : (
              <form onSubmit={handleQuickSubmit}>
                <div className="flex items-center justify-between gap-4 mb-4">
                  <h2 className="font-display text-sm sm:text-base font-bold text-[#0F2942]">
                    Quick Callback & Slot Reservation
                  </h2>
                  <span className="text-xs text-slate-500 hidden sm:inline">
                    Instant confirmation · No advance payment
                  </span>
                </div>
                {quickError && (
                  <p role="alert" className="text-xs text-red-600 mb-3">
                    {quickError}
                  </p>
                )}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
                  <input
                    type="text"
                    aria-label="Patient Name"
                    placeholder="Your Full Name"
                    value={quickName}
                    onChange={(e) => setQuickName(e.target.value)}
                    className="rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-[#0F2942] focus:border-[#0D9488] focus:outline-none"
                  />
                  <input
                    type="tel"
                    aria-label="Mobile Number"
                    placeholder="+91 Mobile Number"
                    value={quickPhone}
                    onChange={(e) => setQuickPhone(e.target.value)}
                    className="rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-[#0F2942] focus:border-[#0D9488] focus:outline-none"
                  />
                  <select
                    aria-label="Treatment Interest"
                    value={quickService}
                    onChange={(e) => setQuickService(e.target.value as ServiceSlug)}
                    className="rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-[#0F2942] bg-white focus:border-[#0D9488] focus:outline-none"
                  >
                    {TREATMENTS.map((t) => (
                      <option key={t.slug} value={t.slug}>
                        {t.shortTitle}
                      </option>
                    ))}
                  </select>
                  <input
                    type="date"
                    aria-label="Preferred Date"
                    min={new Date().toISOString().split('T')[0]}
                    value={quickDate}
                    onChange={(e) => setQuickDate(e.target.value)}
                    className="rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-[#0F2942] tabular-nums focus:border-[#0D9488] focus:outline-none"
                  />
                  <button
                    type="submit"
                    disabled={quickBusy}
                    className="rounded-xl bg-[#0D9488] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#0F766E] transition-colors whitespace-nowrap cursor-pointer disabled:opacity-60"
                  >
                    {quickBusy ? 'Booking...' : 'Reserve Slot'}
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* 3 Key Trust Metrics Strip */}
          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            {TRUST_METRICS.map((metric) => (
              <div
                key={metric.label}
                className="rounded-2xl border border-slate-200 bg-white p-6"
              >
                <div className="font-display text-2xl sm:text-3xl font-extrabold text-[#0F2942] tabular-nums">
                  {metric.value}
                </div>
                <div className="mt-1 text-sm font-semibold text-[#0D9488]">{metric.label}</div>
                <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">{metric.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Treatments Grid */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-slate-200">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0F2942] tracking-tight">
                Specialized Dental Care Under One Roof
              </h2>
              <p className="mt-2 text-sm sm:text-base text-slate-600 max-w-2xl">
                Every specialty is led by an MDS specialist with transparent pricing in INR and zero hidden lab charges.
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate('/treatments')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0D9488] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
            >
              Compare All 6 Specialties
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {TREATMENTS.map((item, idx) => (
              <article
                key={item.slug}
                className="rounded-2xl border border-slate-200 bg-white overflow-hidden flex flex-col justify-between hover:border-[#0D9488]/60 transition-colors"
              >
                <div>
                  <div className="h-48 overflow-hidden bg-slate-100">
                    <ClinicImage
                      src={item.heroImage}
                      alt={item.heroImageAlt}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-6">
                    <div className="text-xs text-slate-500 flex items-center gap-2">
                      <span className="font-semibold text-[#0D9488]">0{idx + 1}. {item.category}</span>
                      {item.emiAvailable && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span>0% EMI Available</span>
                        </>
                      )}
                    </div>
                    <h3 className="font-display text-lg font-bold text-[#0F2942] mt-2">
                      {item.shortTitle}
                    </h3>
                    <p className="mt-2 text-sm text-slate-600 leading-relaxed">{item.summary}</p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-3 border-t border-slate-100 flex items-center justify-between gap-3">
                  <div>
                    <span className="text-xs text-slate-500 block">Starting from</span>
                    <span className="text-sm font-bold text-[#0F2942] tabular-nums">
                      ₹{item.startingPriceInr.toLocaleString('en-IN')}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => navigate(item.route)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#E6F4F1] text-[#0F2942] text-xs font-semibold hover:bg-[#0D9488] hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    View Procedure
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Clinic Hygiene & Sterilization Standards */}
      <section className="py-16 lg:py-20 bg-[#E6F4F1]/50 border-y border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            <div className="lg:col-span-6">
              <div className="h-72 sm:h-96 lg:h-full rounded-2xl overflow-hidden border border-slate-200 bg-white">
                <ClinicImage
                  src={CLINIC_INFO.images.sterilizationSuite}
                  alt="Class-B Autoclave Sterilization Suite at Bengaluru Dental Care"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <div className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-xs font-semibold text-[#0D9488]">
                7-Step Class-B Sterilization Standard
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0F2942] mt-2 tracking-tight">
                Hospital-Grade Hygiene Opened Fresh in Front of You
              </h2>
              <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed">
                Every dental handpiece and surgical instrument passes through enzymatic ultrasonic cleaning, UV pouch sealing, and a European Class-B vacuum autoclave cycle at 134°C before entering your operatory.
              </p>
              <ul className="mt-6 space-y-3 text-sm text-[#0F2942]">
                <li className="flex items-start gap-2.5">
                  <ShieldCheck className="w-4 h-4 text-[#0D9488] shrink-0 mt-1" aria-hidden="true" />
                  <span>Color-changing chemical indicator strips on every sealed instrument pouch</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <ShieldCheck className="w-4 h-4 text-[#0D9488] shrink-0 mt-1" aria-hidden="true" />
                  <span>HEPA-13 medical air filtration & zero-cross-contamination suction lines</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <ShieldCheck className="w-4 h-4 text-[#0D9488] shrink-0 mt-1" aria-hidden="true" />
                  <span>Low-dose AERB-certified digital RVG & 3D CBCT diagnostics</span>
                </li>
              </ul>
              <div className="mt-7">
                <button
                  type="button"
                  onClick={() => navigate('/about')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white border border-slate-300 text-sm font-semibold text-[#0F2942] hover:bg-slate-50 transition-colors cursor-pointer"
                >
                  Inspect Our Sterilization Protocol
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Verified Google Reviews Carousel */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-slate-200">
            <div>
              <div className="flex items-center gap-2 text-sm font-semibold text-[#0D9488]">
                <Star className="w-4 h-4 fill-[#F97316] text-[#F97316]" aria-hidden="true" />
                <span className="tabular-nums">4.9 / 5.0 Verified Google Rating · 1,420+ Patient Reviews</span>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0F2942] mt-2 tracking-tight">
                Real Experiences from Bengaluru Families
              </h2>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label="Previous patient review"
                onClick={() =>
                  setReviewStart((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)
                }
                className="w-10 h-10 rounded-lg border border-slate-300 inline-flex items-center justify-center text-[#0F2942] hover:bg-slate-50 cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                aria-label="Next patient review"
                onClick={() => setReviewStart((prev) => (prev + 1) % TESTIMONIALS.length)}
                className="w-10 h-10 rounded-lg border border-slate-300 inline-flex items-center justify-center text-[#0F2942] hover:bg-slate-50 cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
            {visibleReviews.map((review) => (
              <article
                key={review.id}
                className="rounded-2xl border border-slate-200 bg-white p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 text-xs text-slate-500">
                    <span className="font-semibold text-[#0D9488]">{review.treatment}</span>
                    <span>{review.visitMonth}</span>
                  </div>
                  <p className="mt-3 text-xs text-slate-500">
                    Concern: <span className="text-slate-700 font-medium">{review.beforeIssue}</span>
                  </p>
                  <blockquote className="mt-3 text-sm sm:text-base text-[#0F2942] leading-relaxed">
                    “{review.outcomeQuote}”
                  </blockquote>
                </div>
                <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between">
                  <div>
                    <div className="text-sm font-bold text-[#0F2942]">{review.patientName}</div>
                    <div className="text-xs text-slate-500">{review.neighbourhood}, Bengaluru</div>
                  </div>
                  <div className="flex items-center gap-0.5" aria-label={`${review.rating} out of 5 stars`}>
                    {Array.from({ length: review.rating }).map((_, i) => (
                      <Star
                        key={i}
                        className="w-4 h-4 fill-[#F97316] text-[#F97316]"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Clinic Location, Map & Timings */}
      <section className="py-16 bg-slate-50 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-5 rounded-2xl bg-white border border-slate-200 p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <h2 className="font-display text-2xl font-bold text-[#0F2942]">
                  Visit Indiranagar Clinic
                </h2>
                <p className="mt-2 text-sm text-slate-600">{CLINIC_INFO.landmark}</p>

                <div className="mt-6 space-y-4 text-sm">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-4 h-4 text-[#0D9488] shrink-0 mt-1" aria-hidden="true" />
                    <div>
                      <p className="font-semibold text-[#0F2942]">{CLINIC_INFO.addressLine1}</p>
                      <p className="text-slate-600">{CLINIC_INFO.addressLine2}</p>
                      <p className="text-xs text-slate-500 mt-1">{CLINIC_INFO.parking}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="w-4 h-4 text-[#0D9488] shrink-0 mt-1" aria-hidden="true" />
                    <div className="space-y-1">
                      {CLINIC_INFO.timings.map((t) => (
                        <div key={t.days} className="flex items-center justify-between gap-4">
                          <span className="font-medium text-[#0F2942]">{t.days}</span>
                          <span className="text-slate-600 tabular-nums">{t.hours}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <Phone className="w-4 h-4 text-[#0D9488] shrink-0" aria-hidden="true" />
                    <a
                      href={`tel:${CLINIC_INFO.phoneRaw}`}
                      className="font-semibold text-[#0F2942] hover:text-[#0D9488] tabular-nums"
                    >
                      {CLINIC_INFO.phoneDisplay}
                    </a>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-5 border-t border-slate-100 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => openBookingModal()}
                  className="px-5 py-2.5 rounded-xl bg-[#0D9488] text-white text-sm font-semibold hover:bg-[#0F766E] transition-colors cursor-pointer"
                >
                  Book Slot
                </button>
                <button
                  type="button"
                  onClick={() => navigate('/contact')}
                  className="px-5 py-2.5 rounded-xl border border-slate-300 text-sm font-semibold text-[#0F2942] hover:bg-slate-50 transition-colors cursor-pointer"
                >
                  Full Directions & Emergency
                </button>
              </div>
            </div>

            <div className="lg:col-span-7">
              <ClinicMap heightClass="h-full min-h-[340px]" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
