import React from 'react';
import { ArrowRight, CheckCircle2, Microscope, ShieldCheck, Sparkles } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';
import { useClinic } from '../context/ClinicContext';
import { ClinicImage } from '../components/ClinicImage';

const STERILIZATION_STEPS = [
  { step: '01', title: 'Enzymatic Soak', detail: 'Used instruments are immediately immersed in medical-grade proteolytic disinfectant solution.' },
  { step: '02', title: 'Ultrasonic Cavitation', detail: 'High-frequency ultrasonic bath dislodges microscopic debris from hinged burs and files.' },
  { step: '03', title: 'Thermal Wash & Dry', detail: 'Distilled water rinsing and lint-free drying prior to sterilization packaging.' },
  { step: '04', title: 'Individual Pouch Sealing', detail: 'Every instrument set is heat-sealed in sterile pouches with Class-4 chemical indicator strips.' },
  { step: '05', title: 'Class-B Vacuum Autoclave', detail: 'Pre-vacuum steam sterilization at 134°C removes trapped air inside hollow dental handpieces.' },
  { step: '06', title: 'UV Sterile Storage', detail: 'Sealed pouches rest in ultraviolet sterile cabinets until your chairside appointment.' },
];

const EQUIPMENT_LIST = [
  {
    name: '3D CBCT & Low-Dose Digital OPG',
    detail: 'Pinpoint bone volume and nerve mapping for safe keyhole dental implants and impacted wisdom teeth.',
  },
  {
    name: 'Carl Zeiss 25x Dental Microscope',
    detail: 'High-magnification coaxial LED vision for single-sitting root canals and micro-restorations.',
  },
  {
    name: 'Digital 3D Intraoral Optical Scanner',
    detail: 'Replaces gag-inducing putty molds with comfortable 4-minute 3D scans for aligners and zirconia crowns.',
  },
  {
    name: 'Diode Soft-Tissue Dental Laser',
    detail: 'Bloodless, suture-free gum contouring, ulcer healing, and laser pocket disinfection.',
  },
];

export const AboutPage: React.FC = () => {
  const { navigate, openBookingModal } = useClinic();

  return (
    <div className="bg-white">
      <section className="bg-[#E6F4F1]/50 border-b border-slate-200/70 py-14 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-xs font-semibold text-[#0D9488]">
                About Bengaluru Dental Care · Established 2012
              </p>
              <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0F2942] mt-2 tracking-tight text-balance">
                Clinical Precision Delivered with Unhurried Warmth
              </h1>
              <p className="mt-4 text-base text-slate-600 leading-relaxed">
                Founded by Dr. Priya Sharma (MDS) in Indiranagar, Bengaluru Dental Care was built on a clear promise: explain every X-ray honestly on screen, never push unnecessary crowns or procedures, and uphold European hospital sterilization standards for every single patient.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => openBookingModal()}
                  className="px-5 py-3 rounded-xl bg-[#0D9488] text-white text-sm font-semibold hover:bg-[#0F766E] transition-colors cursor-pointer"
                >
                  Schedule Clinic Tour & Visit
                </button>
                <button
                  type="button"
                  onClick={() => navigate('/team')}
                  className="inline-flex items-center gap-1.5 px-5 py-3 rounded-xl border border-slate-300 bg-white text-sm font-semibold text-[#0F2942] hover:bg-slate-50 transition-colors cursor-pointer"
                >
                  Meet Our Specialists
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
            <div className="lg:col-span-6">
              <div className="h-72 sm:h-96 lg:h-full rounded-2xl overflow-hidden border border-slate-200 bg-white">
                <ClinicImage
                  src={CLINIC_INFO.images.sterilizationSuite}
                  alt="Modern sterilized dental operatory and Class-B autoclave suite"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Class-B Sterilization Protocol */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#0D9488]">
              <ShieldCheck className="w-4 h-4" aria-hidden="true" />
              Zero-Compromise Infection Control
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0F2942] mt-2">
              6-Stage Class-B Autoclave Sterilization Workflow
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-600">
              Patients are always welcome to step into our glass-walled sterilization bay and see our autoclave validation logs firsthand.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {STERILIZATION_STEPS.map((item) => (
              <div key={item.step} className="rounded-2xl border border-slate-200 p-6 bg-white">
                <div className="font-mono text-xs font-semibold text-[#0D9488]">
                  Stage {item.step}
                </div>
                <h3 className="font-display text-lg font-bold text-[#0F2942] mt-2">{item.title}</h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Modern Equipment & Patient Philosophy */}
      <section className="py-16 bg-slate-50 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#0D9488]">
                <Microscope className="w-4 h-4" aria-hidden="true" />
                Digital Diagnostics & Technology
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0F2942] mt-2">
                Technology That Eliminates Guesswork & Discomfort
              </h2>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {EQUIPMENT_LIST.map((eq) => (
                  <div key={eq.name} className="rounded-2xl border border-slate-200 bg-white p-5">
                    <h3 className="font-display text-base font-bold text-[#0F2942]">{eq.name}</h3>
                    <p className="mt-2 text-sm text-slate-600 leading-relaxed">{eq.detail}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 rounded-2xl border border-slate-200 bg-white p-7 flex flex-col justify-between">
              <div>
                <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#0D9488]">
                  <Sparkles className="w-4 h-4" aria-hidden="true" />
                  Our Patient-First Charter
                </div>
                <h3 className="font-display text-xl font-bold text-[#0F2942] mt-2">
                  Three Promises We Never Break
                </h3>
                <ul className="mt-5 space-y-4 text-sm text-slate-700">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#0D9488] shrink-0 mt-1" aria-hidden="true" />
                    <span>
                      <strong>Written Cost Estimates Upfront:</strong> You approve an itemized INR treatment plan before any procedure begins.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#0D9488] shrink-0 mt-1" aria-hidden="true" />
                    <span>
                      <strong>Conservative Dentistry First:</strong> We preserve natural enamel and roots whenever biologically viable.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#0D9488] shrink-0 mt-1" aria-hidden="true" />
                    <span>
                      <strong>Zero-Rush Scheduling:</strong> Dedicated 30–60 minute slots mean minimal waiting room delays.
                    </span>
                  </li>
                </ul>
              </div>

              <div className="mt-6 pt-5 border-t border-slate-100 text-xs text-slate-500">
                {CLINIC_INFO.kpmeReg} · {CLINIC_INFO.aerbReg}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
