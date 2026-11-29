import React, { useState } from 'react';
import {
  AlertCircle,
  CalendarCheck,
  Car,
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import { CLINIC_INFO, TREATMENTS } from '../data/clinicData';
import { useClinic } from '../context/ClinicContext';
import { AppointmentRecord, ServiceSlug } from '../types/clinic';
import { ClinicMap } from '../components/ClinicMap';

const TIME_SLOTS = [
  '10:00 AM – 11:00 AM',
  '11:30 AM – 12:30 PM',
  '02:30 PM – 03:30 PM',
  '04:30 PM – 05:30 PM',
  '06:30 PM – 07:30 PM',
];

export const ContactBookingPage: React.FC = () => {
  const { bookAppointment, user, userProfile } = useClinic();

  const [serviceSlug, setServiceSlug] = useState<ServiceSlug>('dental-implants');
  const [patientName, setPatientName] = useState(userProfile?.displayName || user?.displayName || '');
  const [patientPhone, setPatientPhone] = useState(userProfile?.phone || '');
  const [patientEmail, setPatientEmail] = useState(userProfile?.email || user?.email || '');
  const [preferredDate, setPreferredDate] = useState(() => {
    const d = new Date();
    d.setDate(d.getDate() + 1);
    return d.toISOString().split('T')[0];
  });
  const [preferredSlot, setPreferredSlot] = useState(TIME_SLOTS[0]);
  const [notes, setNotes] = useState('');
  const [emiRequested, setEmiRequested] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [confirmed, setConfirmed] = useState<AppointmentRecord | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    if (patientName.trim().length < 2) {
      setErrorMsg('Please enter the patient’s full name.');
      return;
    }
    if (patientPhone.replace(/[\s\-+]/g, '').length < 10) {
      setErrorMsg('Please enter a valid 10-digit Indian phone number.');
      return;
    }
    setSubmitting(true);
    try {
      const rec = await bookAppointment({
        patientName,
        patientPhone,
        patientEmail,
        serviceSlug,
        preferredDate,
        preferredSlot,
        notes,
        emiRequested,
      });
      setConfirmed(rec);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to reserve slot.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-white">
      {/* Emergency Dental Helpline Banner */}
      <div className="bg-[#F97316] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs sm:text-sm font-medium">
          <div className="inline-flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>
              Severe toothache, swelling, or knocked-out tooth? Same-day emergency slots held daily.
            </span>
          </div>
          <a
            href={`tel:${CLINIC_INFO.emergencyDisplay.replace(/\s+/g, '')}`}
            className="font-bold underline underline-offset-4 whitespace-nowrap tabular-nums"
          >
            Emergency Line: {CLINIC_INFO.emergencyDisplay}
          </a>
        </div>
      </div>

      <section className="bg-[#E6F4F1]/50 border-b border-slate-200/70 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold text-[#0D9488]">
            Indiranagar 100 Feet Road · Bengaluru
          </p>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0F2942] mt-2 tracking-tight text-balance">
            Book Appointment & Clinic Directions
          </h1>
          <p className="mt-3 text-base text-slate-600 max-w-2xl">
            Reserve your preferred specialist time slot online with zero booking fees, or walk in for urgent dental care.
          </p>
        </div>
      </section>

      <section className="py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Interactive Booking Form */}
          <div className="lg:col-span-7 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
            <h2 className="font-display text-xl font-bold text-[#0F2942]">
              Schedule Your Consultation
            </h2>
            <p className="text-xs text-slate-500 mt-1">
              Real-time slot confirmation · Works online and offline
            </p>

            {confirmed ? (
              <div className="mt-6 rounded-2xl bg-[#E6F4F1] p-6 border border-[#0D9488]/20">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-[#0D9488] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <h3 className="font-display text-lg font-bold text-[#0F2942]">
                      Appointment Reserved for {confirmed.patientName}
                    </h3>
                    <p className="text-xs text-slate-600 mt-1 font-mono">
                      Booking Ref: {confirmed.id}
                    </p>
                  </div>
                </div>
                <div className="mt-4 pt-4 border-t border-[#0D9488]/15 grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                  <div>
                    <span className="text-xs text-slate-500 block">Treatment</span>
                    <span className="font-semibold text-[#0F2942]">{confirmed.serviceName}</span>
                  </div>
                  <div>
                    <span className="text-xs text-slate-500 block">Specialist</span>
                    <span className="font-semibold text-[#0F2942]">{confirmed.doctorName}</span>
                  </div>
                  <div>
                    <span className="text-xs text-slate-500 block">Date & Slot</span>
                    <span className="font-semibold text-[#0F2942] tabular-nums">
                      {confirmed.preferredDate} · {confirmed.preferredSlot}
                    </span>
                  </div>
                  <div>
                    <span className="text-xs text-slate-500 block">0% EMI Requested</span>
                    <span className="font-semibold text-[#0F2942]">
                      {confirmed.emiRequested ? 'Yes — Details at Desk' : 'Standard Consultation'}
                    </span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setConfirmed(null)}
                  className="mt-6 px-5 py-2.5 rounded-xl bg-[#0D9488] text-white text-xs font-semibold hover:bg-[#0F766E] cursor-pointer"
                >
                  Book Another Appointment
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                {errorMsg && (
                  <div
                    role="alert"
                    className="rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700"
                  >
                    {errorMsg}
                  </div>
                )}

                <div>
                  <label htmlFor="contact-service" className="block text-xs font-semibold text-[#0F2942] mb-1.5">
                    Select Treatment Specialty
                  </label>
                  <select
                    id="contact-service"
                    value={serviceSlug}
                    onChange={(e) => setServiceSlug(e.target.value as ServiceSlug)}
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-[#0F2942] bg-white focus:border-[#0D9488] focus:outline-none"
                  >
                    {TREATMENTS.map((t) => (
                      <option key={t.slug} value={t.slug}>
                        {t.shortTitle} — {t.doctorName} (From ₹{t.startingPriceInr.toLocaleString('en-IN')})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-name" className="block text-xs font-semibold text-[#0F2942] mb-1.5">
                      Patient Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={patientName}
                      onChange={(e) => setPatientName(e.target.value)}
                      placeholder="Full Name"
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-[#0F2942] focus:border-[#0D9488] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-phone" className="block text-xs font-semibold text-[#0F2942] mb-1.5">
                      Mobile Number
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      required
                      value={patientPhone}
                      onChange={(e) => setPatientPhone(e.target.value)}
                      placeholder="+91 98450 00000"
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-[#0F2942] focus:border-[#0D9488] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-xs font-semibold text-[#0F2942] mb-1.5">
                    Email Address (For Digital X-Rays & Receipt)
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={patientEmail}
                    onChange={(e) => setPatientEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-[#0F2942] focus:border-[#0D9488] focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-date" className="block text-xs font-semibold text-[#0F2942] mb-1.5">
                      Preferred Date
                    </label>
                    <input
                      id="contact-date"
                      type="date"
                      required
                      min={new Date().toISOString().split('T')[0]}
                      value={preferredDate}
                      onChange={(e) => setPreferredDate(e.target.value)}
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-[#0F2942] tabular-nums focus:border-[#0D9488] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-slot" className="block text-xs font-semibold text-[#0F2942] mb-1.5">
                      Preferred Time Slot
                    </label>
                    <select
                      id="contact-slot"
                      value={preferredSlot}
                      onChange={(e) => setPreferredSlot(e.target.value)}
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-[#0F2942] bg-white focus:border-[#0D9488] focus:outline-none"
                    >
                      {TIME_SLOTS.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-notes" className="block text-xs font-semibold text-[#0F2942] mb-1.5">
                    Symptoms or Specific Questions (Optional)
                  </label>
                  <textarea
                    id="contact-notes"
                    rows={3}
                    maxLength={400}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Share any tooth pain, sensitivity, or previous dental reports..."
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-[#0F2942] focus:border-[#0D9488] focus:outline-none"
                  />
                </div>

                <label className="flex items-start gap-2.5 rounded-xl bg-[#E6F4F1]/60 p-3.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={emiRequested}
                    onChange={(e) => setEmiRequested(e.target.checked)}
                    className="mt-0.5 rounded border-slate-300 text-[#0D9488]"
                  />
                  <span className="text-xs text-[#0F2942]">
                    Include 0% interest EMI eligibility options (6–12 months) in my consultation estimate.
                  </span>
                </label>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl bg-[#0D9488] text-white text-sm font-semibold hover:bg-[#0F766E] transition-colors disabled:opacity-60 cursor-pointer"
                >
                  <CalendarCheck className="w-4 h-4" aria-hidden="true" />
                  {submitting ? 'Confirming Appointment...' : 'Confirm Appointment Slot'}
                </button>
              </form>
            )}
          </div>

          {/* Clinic Details & Embedded Google Map */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
              <h2 className="font-display text-lg font-bold text-[#0F2942]">
                Clinic Address & Access
              </h2>
              <div className="flex items-start gap-3 text-sm">
                <MapPin className="w-4 h-4 text-[#0D9488] shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-[#0F2942]">{CLINIC_INFO.addressLine1}</p>
                  <p className="text-slate-600">{CLINIC_INFO.addressLine2}</p>
                  <p className="text-xs text-slate-500 mt-1">{CLINIC_INFO.landmark}</p>
                </div>
              </div>
              <div className="flex items-start gap-3 text-sm">
                <Car className="w-4 h-4 text-[#0D9488] shrink-0 mt-1" aria-hidden="true" />
                <p className="text-slate-600 text-xs leading-relaxed">{CLINIC_INFO.parking}</p>
              </div>
              <div className="flex items-start gap-3 text-sm">
                <Clock className="w-4 h-4 text-[#0D9488] shrink-0 mt-1" aria-hidden="true" />
                <div className="space-y-1 text-xs">
                  {CLINIC_INFO.timings.map((t) => (
                    <div key={t.days} className="flex items-center gap-4">
                      <span className="font-semibold text-[#0F2942]">{t.days}</span>
                      <span className="text-slate-600 tabular-nums">{t.hours}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="pt-3 border-t border-slate-100 flex flex-wrap gap-4 text-xs">
                <a
                  href={`tel:${CLINIC_INFO.phoneRaw}`}
                  className="inline-flex items-center gap-1.5 font-semibold text-[#0F2942] hover:text-[#0D9488] tabular-nums"
                >
                  <Phone className="w-3.5 h-3.5 text-[#0D9488]" aria-hidden="true" />
                  {CLINIC_INFO.phoneDisplay}
                </a>
                <a
                  href={`mailto:${CLINIC_INFO.email}`}
                  className="inline-flex items-center gap-1.5 font-semibold text-[#0F2942] hover:text-[#0D9488]"
                >
                  <Mail className="w-3.5 h-3.5 text-[#0D9488]" aria-hidden="true" />
                  {CLINIC_INFO.email}
                </a>
              </div>
            </div>

            <ClinicMap heightClass="h-[340px]" />
          </div>
        </div>
      </section>
    </div>
  );
};
