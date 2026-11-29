import React from 'react';
import { MessageCircle, WifiOff } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';
import { useClinic } from '../context/ClinicContext';

export const FloatingActions: React.FC = () => {
  const { isOnline, trackEvent } = useClinic();
  const whatsappUrl = `https://wa.me/${CLINIC_INFO.whatsappNumber}?text=${encodeURIComponent(
    'Hello Bengaluru Dental Care, I would like to enquire about a dental appointment.'
  )}`;

  return (
    <>
      {!isOnline && (
        <div
          role="status"
          className="fixed bottom-4 left-4 z-40 inline-flex items-center gap-2 rounded-lg bg-[#0F2942] px-3.5 py-2 text-xs font-medium text-white shadow-lg border border-white/15"
        >
          <WifiOff className="w-3.5 h-3.5 text-[#F97316]" aria-hidden="true" />
          <span>Offline Mode — Cached clinic data & bookings active</span>
        </div>
      )}

      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackEvent('cta_click', 'WhatsApp Quick Chat')}
        aria-label="Chat with Bengaluru Dental Care on WhatsApp"
        className="fixed bottom-4 right-4 z-40 inline-flex items-center gap-2 rounded-xl bg-[#0D9488] px-4 py-3 text-sm font-semibold text-white shadow-lg hover:bg-[#0F766E] transition-colors whitespace-nowrap shrink-0"
      >
        <MessageCircle className="w-4 h-4" aria-hidden="true" />
        <span className="hidden sm:inline">WhatsApp Clinic</span>
      </a>
    </>
  );
};
