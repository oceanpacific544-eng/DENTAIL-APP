import React, { useEffect, useState } from 'react';
import { CalendarCheck, CheckCircle2, Cloud, ShieldCheck, WifiOff, X } from 'lucide-react';
import { useClinic } from '../context/ClinicContext';
import { TREATMENTS } from '../data/clinicData';
import { AppointmentRecord, ServiceSlug } from '../types/clinic';

const TIME_SLOTS = [
  '10:00 AM – 11:00 AM',
  '11:30 AM – 12:30 PM',
  '02:30 PM – 03:30 PM',
  '04:30 PM – 05:30 PM',
  '06:30 PM – 07:30 PM',
];

function getTomorrowIso(): string {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  return d.toISOString().split('T')[0];
}

export const BookingModal: React.FC = () => {
  const {
    isBookingModalOpen,
    bookingPreselectedService,
    closeBookingModal,
    bookAppointment,
    user,
    userProfile,
    signInWithGoogle,
    syncOfflineAppointments,
    isOnline,
  } = useClinic();

  const [serviceSlug, setServiceSlug] = useState<ServiceSlug>(bookingPreselectedService);
  const [patientName, setPatientName] = useState('');
  const [patientPhone, setPatientPhone] = useState('');
  const [patientEmail, setPatientEmail] = useState('');
  const [preferredDate, setPreferredDate] = useState(getTomorrowIso());
  const [preferredSlot, setPreferredSlot] = useState(TIME_SLOTS[0]);
  const [notes, setNotes] = useState('');
  const [emiRequested, setEmiRequested] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [confirmedBooking, setConfirmedBooking] = useState<AppointmentRecord | null>(null);

  useEffect(() => {
    setServiceSlug(bookingPreselectedService);
  }, [bookingPreselectedService]);

  useEffect(() => {
    if (userProfile) {
      if (!patientName) setPatientName(userProfile.displayName || '');
      if (!patientPhone && userProfile.phone) setPatientPhone(userProfile.phone);
      if (!patientEmail) setPatientEmail(userProfile.email || '');
    } else if (user) {
      if (!patientName && user.displayName) setPatientName(user.displayName);
      if (!patientEmail && user.email) setPatientEmail(user.email);
    }
  }, [user, userProfile]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isBookingModalOpen) {
        closeBookingModal();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isBookingModalOpen, closeBookingModal]);

  if (!isBookingModalOpen) return null;

  const selectedTreatment = TREATMENTS.find((t) => t.slug === serviceSlug) || TREATMENTS[0];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (patientName.trim().length < 2) {
      setErrorMsg('Please enter the patient’s full name.');
      return;
    }
    const cleanPhone = patientPhone.replace(/[\s\-+]/g, '');
    if (cleanPhone.length < 10) {
      setErrorMsg('Please enter a valid 10-digit Indian mobile number.');
      return;
    }
    if (!preferredDate) {
      setErrorMsg('Please select a preferred appointment date.');
      return;
    }

    setSubmitting(true);
    try {
      const record = await bookAppointment({
        patientName,
        patientPhone,
        patientEmail,
        serviceSlug,
        preferredDate,
        preferredSlot,
        notes,
        emiRequested,
      });
      setConfirmedBooking(record);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to save booking. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const resetAndClose = () => {
    setConfirmedBooking(null);
    setErrorMsg('');
    closeBookingModal();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F2942]/60 backdrop-blur-xs p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
    >
      <div className="relative w-full max-w-xl max-h-[92vh] overflow-y-auto rounded-2xl bg-white shadow-2xl border border-slate-200">
        <div className="sticky top-0 z-10 flex items-center justify-between px-6 py-4 bg-white border-b border-slate-100">
          <div>
            <h2 id="booking-modal-title" className="font-display text-lg font-bold text-[#0F2942]">
              {confirmedBooking ? 'Appointment Confirmed' : 'Book Your Dental Visit'}
            </h2>
            <p className="text-xs text-slate-500">
              Indiranagar Clinic · Instant slot reservation with {selectedTreatment.doctorName}
            </p>
          </div>
          <button
            type="button"
            onClick={resetAndClose}
            aria-label="Close appointment modal"
            className="w-9 h-9 inline-flex items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {confirmedBooking ? (
          <div className="p-6 space-y-5">
            <div className="rounded-xl bg-[#E6F4F1] p-5 border border-[#0D9488]/20">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-[#0D9488] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-sm font-bold text-[#0F2942]">
                    Slot Reserved for {confirmedBooking.patientName}
                  </p>
                  <p className="text-xs text-slate-600 mt-1">
                    Reference ID: <span className="font-mono">{confirmedBooking.id}</span>
                  </p>
                </div>
              </div>

              <dl className="mt-4 grid grid-cols-2 gap-3 text-sm pt-4 border-t border-[#0D9488]/15">
                <div>
                  <dt className="text-xs text-slate-500">Treatment</dt>
                  <dd className="font-semibold text-[#0F2942]">{confirmedBooking.serviceName}</dd>
                </div>
                <div>
                  <dt className="text-xs text-slate-500">Specialist</dt>
                  <dd className="font-semibold text-[#0F2942]">{confirmedBooking.doctorName}</dd>
                </div>
                <div>
                  <dt className="text-xs text-slate-500">Date & Time</dt>
                  <dd className="font-semibold text-[#0F2942] tabular-nums">
                    {confirmedBooking.preferredDate} · {confirmedBooking.preferredSlot}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-slate-500">Storage Status</dt>
                  <dd className="font-semibold text-[#0D9488] inline-flex items-center gap-1.5">
                    {confirmedBooking.source === 'cloud' ? (
                      <>
                        <Cloud className="w-4 h-4" aria-hidden="true" /> Synced to Cloud Portal
                      </>
                    ) : (
                      <>
                        <WifiOff className="w-4 h-4" aria-hidden="true" /> Saved Locally Offline
                      </>
                    )}
                  </dd>
                </div>
              </dl>
            </div>

            {!user && isOnline && (
              <div className="rounded-xl border border-slate-200 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="text-xs text-slate-600">
                  <strong className="text-[#0F2942] block">Want cloud sync & rescheduling?</strong>
                  Sign in with Google to attach this booking to your Patient Portal.
                </div>
                <button
                  type="button"
                  onClick={async () => {
                    await signInWithGoogle();
                    await syncOfflineAppointments();
                  }}
                  className="px-4 py-2 rounded-lg border border-[#0D9488] text-[#0D9488] text-xs font-semibold hover:bg-[#E6F4F1] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Sync with Google
                </button>
              </div>
            )}

            <button
              type="button"
              onClick={resetAndClose}
              className="w-full py-3 rounded-xl bg-[#0D9488] text-white text-sm font-semibold hover:bg-[#0F766E] transition-colors cursor-pointer"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 space-y-4">
            {errorMsg && (
              <div
                role="alert"
                className="rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700"
              >
                {errorMsg}
              </div>
            )}

            <div>
              <label htmlFor="modal-service" className="block text-xs font-semibold text-[#0F2942] mb-1.5">
                Select Treatment
              </label>
              <select
                id="modal-service"
                value={serviceSlug}
                onChange={(e) => setServiceSlug(e.target.value as ServiceSlug)}
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-[#0F2942] bg-white focus:border-[#0D9488] focus:outline-none"
              >
                {TREATMENTS.map((t) => (
                  <option key={t.slug} value={t.slug}>
                    {t.shortTitle} (From ₹{t.startingPriceInr.toLocaleString('en-IN')})
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="modal-name" className="block text-xs font-semibold text-[#0F2942] mb-1.5">
                  Patient Full Name
                </label>
                <input
                  id="modal-name"
                  type="text"
                  required
                  value={patientName}
                  onChange={(e) => setPatientName(e.target.value)}
                  placeholder="e.g. Rohan Deshpande"
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-[#0F2942] focus:border-[#0D9488] focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="modal-phone" className="block text-xs font-semibold text-[#0F2942] mb-1.5">
                  Mobile Number (WhatsApp)
                </label>
                <input
                  id="modal-phone"
                  type="tel"
                  required
                  value={patientPhone}
                  onChange={(e) => setPatientPhone(e.target.value)}
                  placeholder="+91 98450 00000"
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-[#0F2942] focus:border-[#0D9488] focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="modal-date" className="block text-xs font-semibold text-[#0F2942] mb-1.5">
                  Preferred Date
                </label>
                <input
                  id="modal-date"
                  type="date"
                  required
                  min={new Date().toISOString().split('T')[0]}
                  value={preferredDate}
                  onChange={(e) => setPreferredDate(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-[#0F2942] tabular-nums focus:border-[#0D9488] focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="modal-slot" className="block text-xs font-semibold text-[#0F2942] mb-1.5">
                  Preferred Time Slot
                </label>
                <select
                  id="modal-slot"
                  value={preferredSlot}
                  onChange={(e) => setPreferredSlot(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-[#0F2942] bg-white focus:border-[#0D9488] focus:outline-none"
                >
                  {TIME_SLOTS.map((slot) => (
                    <option key={slot} value={slot}>
                      {slot}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="modal-notes" className="block text-xs font-semibold text-[#0F2942] mb-1.5">
                Concern or Symptoms (Optional)
              </label>
              <textarea
                id="modal-notes"
                rows={2}
                maxLength={400}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="e.g. Sensitivity in lower right molar, or aligner consultation"
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm text-[#0F2942] focus:border-[#0D9488] focus:outline-none"
              />
            </div>

            <label className="flex items-start gap-2.5 rounded-xl bg-[#E6F4F1]/60 p-3 cursor-pointer">
              <input
                type="checkbox"
                checked={emiRequested}
                onChange={(e) => setEmiRequested(e.target.checked)}
                className="mt-0.5 rounded border-slate-300 text-[#0D9488] focus:ring-[#0D9488]"
              />
              <span className="text-xs text-[#0F2942]">
                Share 0% interest EMI options (6–12 months) for Implants, Aligners, or Veneers during my consultation.
              </span>
            </label>

            <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3">
              <div className="inline-flex items-center gap-1.5 text-xs text-slate-500">
                <ShieldCheck className="w-4 h-4 text-[#0D9488]" aria-hidden="true" />
                <span>Zero booking fees · Pay at clinic</span>
              </div>
              <button
                type="submit"
                disabled={submitting}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#0D9488] text-white text-sm font-semibold hover:bg-[#0F766E] transition-colors disabled:opacity-60 cursor-pointer"
              >
                <CalendarCheck className="w-4 h-4" aria-hidden="true" />
                {submitting ? 'Reserving Slot...' : 'Confirm Appointment'}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
