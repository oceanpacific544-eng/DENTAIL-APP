import React from 'react';
import { Mail, MapPin, Phone, ShieldCheck } from 'lucide-react';
import { CLINIC_INFO, TREATMENTS } from '../data/clinicData';
import { useClinic } from '../context/ClinicContext';
import { PageRoute } from '../types/clinic';
import { PWAInstallButton } from './PWAInstallButton';

export const Footer: React.FC = () => {
  const { navigate, openBookingModal } = useClinic();

  const linkBtn = (label: string, route: PageRoute) => (
    <li key={route}>
      <a
        href={route}
        onClick={(e) => {
          e.preventDefault();
          navigate(route);
        }}
        className="text-sm text-slate-300 hover:text-white transition-colors"
      >
        {label}
      </a>
    </li>
  );

  return (
    <footer className="bg-[#0F2942] text-white border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Column 1: Clinic Identity & Licensing */}
          <div>
            <h2 className="font-display text-xl font-bold tracking-tight text-white">
              {CLINIC_INFO.name}
            </h2>
            <p className="mt-3 text-sm text-slate-300 leading-relaxed">
              Multi-specialty dental & implant centre in Indiranagar, Bengaluru led by{' '}
              <span className="text-white font-medium">{CLINIC_INFO.chiefDoctor}</span> (MDS).
            </p>

            <div className="mt-5 pt-4 border-t border-white/10 space-y-1.5 text-xs text-slate-300">
              <div className="flex items-center gap-2 text-[#5EEAD4] font-medium">
                <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Verified Clinical Licensing</span>
              </div>
              <p>{CLINIC_INFO.kpmeReg}</p>
              <p>{CLINIC_INFO.idaReg}</p>
              <p>{CLINIC_INFO.aerbReg}</p>
            </div>

            <div className="mt-5">
              <PWAInstallButton />
            </div>
          </div>

          {/* Column 2: Treatments (6 Service Pages + Overview) */}
          <div>
            <h3 className="font-display text-sm font-semibold text-white mb-4">
              Treatments & Specialties
            </h3>
            <ul className="space-y-2.5">
              {linkBtn('All Treatments Overview', '/treatments')}
              {TREATMENTS.map((t) => linkBtn(t.shortTitle, t.route))}
            </ul>
          </div>

          {/* Column 3: Clinic & Patient Pages */}
          <div>
            <h3 className="font-display text-sm font-semibold text-white mb-4">
              Clinic & Patient Resources
            </h3>
            <ul className="space-y-2.5">
              {linkBtn('Home', '/')}
              {linkBtn('About Us & Sterilization', '/about')}
              {linkBtn('Meet the Doctor & Team', '/team')}
              {linkBtn('Smile Gallery (Before & After)', '/smile-gallery')}
              {linkBtn('Patient FAQs & Insurance', '/resources')}
              {linkBtn('Dental Health Blog', '/blog')}
              {linkBtn('Book Appointment & Contact', '/contact')}
              {linkBtn('Patient Portal & 2FA Profile', '/portal')}
              {linkBtn('Clinic Analytics Dashboard', '/analytics')}
            </ul>
          </div>

          {/* Column 4: Contact, Emergency & Hours */}
          <div>
            <h3 className="font-display text-sm font-semibold text-white mb-4">
              Visit Indiranagar Clinic
            </h3>
            <ul className="space-y-3 text-sm text-slate-300">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#5EEAD4] shrink-0 mt-1" aria-hidden="true" />
                <span>
                  {CLINIC_INFO.addressLine1}, {CLINIC_INFO.addressLine2}
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#5EEAD4] shrink-0" aria-hidden="true" />
                <a href={`tel:${CLINIC_INFO.phoneRaw}`} className="hover:text-white tabular-nums">
                  {CLINIC_INFO.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#5EEAD4] shrink-0" aria-hidden="true" />
                <a href={`mailto:${CLINIC_INFO.email}`} className="hover:text-white">
                  {CLINIC_INFO.email}
                </a>
              </li>
            </ul>

            <div className="mt-4 p-3.5 rounded-xl bg-white/5 border border-white/10">
              <div className="text-xs font-semibold text-[#F97316]">
                Emergency Dental Helpline (24x7)
              </div>
              <a
                href={`tel:${CLINIC_INFO.emergencyDisplay.replace(/\s+/g, '')}`}
                className="mt-1 inline-block text-sm font-bold text-white tabular-nums hover:underline"
              >
                {CLINIC_INFO.emergencyDisplay}
              </a>
            </div>

            <div className="mt-4 flex items-center gap-4 text-xs text-slate-300">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white underline underline-offset-4"
              >
                Instagram
              </a>
              <span aria-hidden="true">·</span>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white underline underline-offset-4"
              >
                YouTube
              </a>
              <span aria-hidden="true">·</span>
              <button
                type="button"
                onClick={() => openBookingModal()}
                className="hover:text-white underline underline-offset-4 cursor-pointer"
              >
                Book Slot
              </button>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            © {new Date().getFullYear()} {CLINIC_INFO.name}. All rights reserved. Healthcare facility registered under Karnataka Private Medical Establishments Act.
          </p>
          <p className="tabular-nums">Mon–Sat 9:30 AM – 8:30 PM · Sun 10:00 AM – 2:00 PM</p>
        </div>
      </div>
    </footer>
  );
};
