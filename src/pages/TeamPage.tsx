import React, { useState } from 'react';
import {
  ArrowRight,
  Award,
  CalendarCheck,
  GraduationCap,
  ShieldCheck,
  Stethoscope,
} from 'lucide-react';
import { CLINIC_INFO, DOCTORS } from '../data/clinicData';
import { useClinic } from '../context/ClinicContext';
import { ClinicImage } from '../components/ClinicImage';

const SPECIALIST_FILTERS = [
  'All Specialists',
  'Endodontics',
  'Orthodontics',
  'Implantology',
  'Pediatric',
] as const;

export const TeamPage: React.FC = () => {
  const { navigate, openBookingModal } = useClinic();
  const [specialtyFilter, setSpecialtyFilter] =
    useState<(typeof SPECIALIST_FILTERS)[number]>('All Specialists');

  const chief = DOCTORS[0];
  const visitingSpecialists = DOCTORS.slice(1);
  const filteredSpecialists =
    specialtyFilter === 'All Specialists'
      ? visitingSpecialists
      : visitingSpecialists.filter((doc) => doc.specialtyGroup === specialtyFilter);

  return (
    <div className="bg-white">
      <section className="bg-[#E6F4F1]/50 border-b border-slate-200/70 py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold text-[#0D9488]">
            MDS Specialist Panel · Indiranagar, Bengaluru
          </p>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0F2942] mt-2 tracking-tight text-balance">
            Meet the Doctors Caring for Your Smile
          </h1>
          <p className="mt-3 text-base text-slate-600 max-w-2xl">
            Every root canal, implant, aligner plan, and pediatric visit at Bengaluru Dental Care is performed directly by a postgraduate MDS specialist—never handed off to unverified trainees.
          </p>
        </div>
      </section>

      {/* Chief Dentist Profile */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-5 min-h-[340px]">
              <ClinicImage
                src={CLINIC_INFO.images.heroDoctor}
                alt={`${chief.name}, ${chief.role}`}
                className="w-full h-full object-cover object-top"
              />
            </div>
            <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-between">
              <div>
                <div className="text-xs text-slate-500 flex flex-wrap items-center gap-2">
                  <span className="font-semibold text-[#0D9488]">{chief.role}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{chief.experienceYears}+ Years Experience</span>
                  <span aria-hidden="true">·</span>
                  <span>{chief.registrationNo}</span>
                </div>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0F2942] mt-2">
                  {chief.name}
                </h2>
                <p className="text-sm font-semibold text-slate-700 mt-1">{chief.credentials}</p>
                <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed">{chief.bio}</p>

                <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                  <div className="rounded-xl bg-slate-50 p-4 border border-slate-200/70">
                    <div className="inline-flex items-center gap-2 font-semibold text-[#0F2942]">
                      <GraduationCap className="w-4 h-4 text-[#0D9488]" aria-hidden="true" />
                      Education Highlights
                    </div>
                    <ul className="mt-2 space-y-1.5 text-xs text-slate-600 leading-relaxed">
                      {chief.educationHighlights.map((edu) => (
                        <li key={edu}>{edu}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="rounded-xl bg-slate-50 p-4 border border-slate-200/70">
                    <div className="inline-flex items-center gap-2 font-semibold text-[#0F2942]">
                      <Award className="w-4 h-4 text-[#0D9488]" aria-hidden="true" />
                      Honors & Fellowships
                    </div>
                    <ul className="mt-2 space-y-1.5 text-xs text-slate-600 leading-relaxed">
                      {chief.awards.map((award) => (
                        <li key={award}>{award}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-6 pt-5 border-t border-slate-100">
                  <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#0F2942]">
                    <Stethoscope className="w-4 h-4 text-[#0D9488]" aria-hidden="true" />
                    Clinical Focus Areas
                  </div>
                  <div className="mt-3 grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {chief.clinicalFocusDetails.map((focus) => (
                      <div key={focus.area}>
                        <div className="text-xs font-bold text-[#0F2942]">{focus.area}</div>
                        <p className="mt-1 text-xs text-slate-600 leading-relaxed">{focus.detail}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
                <div className="text-xs text-slate-500 space-y-0.5">
                  <div>OPD Hours: {chief.consultationDays}</div>
                  <div>Languages: {chief.languages.join(', ')}</div>
                </div>
                <button
                  type="button"
                  onClick={() => openBookingModal(chief.serviceSlug)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0D9488] text-white text-sm font-semibold hover:bg-[#0F766E] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <CalendarCheck className="w-4 h-4" aria-hidden="true" />
                  Consult {chief.name}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Visiting & Consultant MDS Specialists */}
      <section className="py-16 bg-slate-50 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-10">
            <div className="lg:col-span-6">
              <p className="text-xs font-semibold text-[#0D9488]">
                Collaborative Specialist Care
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0F2942] mt-1">
                Visiting & Consultant MDS Specialists
              </h2>
              <p className="mt-2.5 text-sm sm:text-base text-slate-600 leading-relaxed">
                Our Orthodontist, Micro-Endodontist, Oral & Maxillofacial Implantologist, and Pediatric Dentist review complex cases jointly so your root canal, alignment, and restoration follow one coordinated clinical plan.
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {SPECIALIST_FILTERS.map((filter) => (
                  <button
                    key={filter}
                    type="button"
                    onClick={() => setSpecialtyFilter(filter)}
                    className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      specialtyFilter === filter
                        ? 'bg-[#0F2942] text-white'
                        : 'bg-white border border-slate-200 text-slate-600 hover:text-[#0F2942]'
                    }`}
                  >
                    {filter}
                  </button>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="h-64 sm:h-72 rounded-2xl overflow-hidden border border-slate-200 bg-white">
                <ClinicImage
                  src={CLINIC_INFO.images.teamPortrait}
                  alt="Bengaluru Dental Care specialist doctors portrait"
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {filteredSpecialists.map((doc) => (
              <article
                key={doc.id}
                className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-7 flex flex-col justify-between"
              >
                <div>
                  <div className="text-xs text-slate-500 flex flex-wrap items-center gap-2">
                    <span className="font-semibold text-[#0D9488]">{doc.role}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{doc.experienceYears}+ Years Experience</span>
                    <span aria-hidden="true">·</span>
                    <span>{doc.registrationNo}</span>
                  </div>

                  <h3 className="font-display text-2xl font-bold text-[#0F2942] mt-2">
                    {doc.name}
                  </h3>
                  <p className="text-xs font-semibold text-slate-700 mt-0.5">{doc.credentials}</p>

                  <p className="mt-3.5 text-sm text-slate-600 leading-relaxed">{doc.bio}</p>

                  {/* Education Highlights & Honors */}
                  <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div className="rounded-xl bg-slate-50 p-4 border border-slate-200/70">
                      <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0F2942]">
                        <GraduationCap className="w-4 h-4 text-[#0D9488]" aria-hidden="true" />
                        Education Highlights
                      </div>
                      <ul className="mt-2 space-y-1.5 text-xs text-slate-600 leading-relaxed">
                        {doc.educationHighlights.map((edu) => (
                          <li key={edu}>{edu}</li>
                        ))}
                      </ul>
                    </div>

                    <div className="rounded-xl bg-slate-50 p-4 border border-slate-200/70">
                      <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0F2942]">
                        <Award className="w-4 h-4 text-[#0D9488]" aria-hidden="true" />
                        Credentials & Milestones
                      </div>
                      <ul className="mt-2 space-y-1.5 text-xs text-slate-600 leading-relaxed">
                        {doc.awards.map((award) => (
                          <li key={award}>{award}</li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Clinical Focus Areas */}
                  <div className="mt-5 pt-5 border-t border-slate-100">
                    <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0F2942]">
                      <ShieldCheck className="w-4 h-4 text-[#0D9488]" aria-hidden="true" />
                      Clinical Focus Areas
                    </div>
                    <div className="mt-3 space-y-2.5">
                      {doc.clinicalFocusDetails.map((focus) => (
                        <div key={focus.area} className="text-xs leading-relaxed">
                          <span className="font-semibold text-[#0F2942]">{focus.area}: </span>
                          <span className="text-slate-600">{focus.detail}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                  <div className="text-xs text-slate-500 space-y-0.5">
                    <div>OPD: {doc.consultationDays}</div>
                    <div>Languages: {doc.languages.join(', ')}</div>
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    <button
                      type="button"
                      onClick={() => navigate(doc.treatmentRoute)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600 hover:text-[#0F2942] whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      View Specialty
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => openBookingModal(doc.serviceSlug)}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#0D9488] text-white text-xs font-semibold hover:bg-[#0F766E] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <CalendarCheck className="w-3.5 h-3.5" aria-hidden="true" />
                      Book Slot
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
