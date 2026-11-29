import React, { useEffect, useRef, useState } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import { useClinic } from '../context/ClinicContext';
import { TREATMENTS } from '../data/clinicData';
import { PageRoute } from '../types/clinic';
import { PWAInstallButton } from './PWAInstallButton';

export const Navbar: React.FC = () => {
  const { currentRoute, navigate, openBookingModal, user } = useClinic();
  const [openMenu, setOpenMenu] = useState<'about' | 'treatments' | 'resources' | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, []);

  const handleNav = (route: PageRoute) => {
    setOpenMenu(null);
    setMobileOpen(false);
    navigate(route);
  };

  const isActiveGroup = (prefixes: string[]) =>
    prefixes.some((p) => (p === '/' ? currentRoute === '/' : currentRoute.startsWith(p)));

  return (
    <header
      ref={navRef}
      className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            handleNav('/');
          }}
          className="font-display text-lg sm:text-xl font-bold tracking-tight text-[#0F2942] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#0D9488] rounded"
        >
          Bengaluru Dental Care
        </a>

        {/* Zone 2: 5 Concise Single-Line Nav Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-7 text-sm font-medium text-slate-600"
        >
          {/* About Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setOpenMenu('about')}
            onMouseLeave={() => setOpenMenu(null)}
          >
            <button
              type="button"
              aria-expanded={openMenu === 'about'}
              onClick={() => setOpenMenu(openMenu === 'about' ? null : 'about')}
              className={`inline-flex items-center gap-1 py-2 whitespace-nowrap shrink-0 transition-colors hover:text-[#0F2942] cursor-pointer ${
                isActiveGroup(['/about', '/team']) ? 'text-[#0D9488] font-semibold' : ''
              }`}
            >
              About
              <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
            </button>

            {openMenu === 'about' && (
              <div className="absolute left-0 top-full pt-1 w-64">
                <div className="rounded-xl bg-white border border-slate-200 shadow-lg p-2">
                  <button
                    type="button"
                    onClick={() => handleNav('/about')}
                    className="w-full text-left px-3.5 py-2.5 rounded-lg hover:bg-[#E6F4F1]/60 transition-colors cursor-pointer"
                  >
                    <div className="text-sm font-semibold text-[#0F2942]">Clinic Story & Hygiene</div>
                    <div className="text-xs text-slate-500 mt-0.5">Class-B sterilization & philosophy</div>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleNav('/team')}
                    className="w-full text-left px-3.5 py-2.5 rounded-lg hover:bg-[#E6F4F1]/60 transition-colors cursor-pointer"
                  >
                    <div className="text-sm font-semibold text-[#0F2942]">Meet Dr. Priya & Team</div>
                    <div className="text-xs text-slate-500 mt-0.5">MDS Prosthodontist & specialists</div>
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Treatments Mega-Menu */}
          <div
            className="relative"
            onMouseEnter={() => setOpenMenu('treatments')}
            onMouseLeave={() => setOpenMenu(null)}
          >
            <button
              type="button"
              aria-expanded={openMenu === 'treatments'}
              onClick={() => setOpenMenu(openMenu === 'treatments' ? null : 'treatments')}
              className={`inline-flex items-center gap-1 py-2 whitespace-nowrap shrink-0 transition-colors hover:text-[#0F2942] cursor-pointer ${
                isActiveGroup(['/treatments']) ? 'text-[#0D9488] font-semibold' : ''
              }`}
            >
              Treatments
              <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
            </button>

            {openMenu === 'treatments' && (
              <div className="absolute left-1/2 -translate-x-1/2 top-full pt-1 w-[540px]">
                <div className="rounded-2xl bg-white border border-slate-200 shadow-xl p-4">
                  <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
                    <div>
                      <div className="text-sm font-bold text-[#0F2942]">All Dental Specialties</div>
                      <div className="text-xs text-slate-500">Transparent INR pricing & 0% EMI plans</div>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleNav('/treatments')}
                      className="text-xs font-semibold text-[#0D9488] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      View Overview
                    </button>
                  </div>
                  <div className="grid grid-cols-2 gap-1.5">
                    {TREATMENTS.map((item) => (
                      <button
                        key={item.slug}
                        type="button"
                        onClick={() => handleNav(item.route)}
                        className="text-left p-2.5 rounded-xl hover:bg-[#E6F4F1]/60 transition-colors cursor-pointer"
                      >
                        <div className="text-sm font-semibold text-[#0F2942]">{item.shortTitle}</div>
                        <div className="text-xs text-slate-500 mt-0.5 tabular-nums">
                          From ₹{item.startingPriceInr.toLocaleString('en-IN')}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          <a
            href="/smile-gallery"
            onClick={(e) => {
              e.preventDefault();
              handleNav('/smile-gallery');
            }}
            className={`py-2 whitespace-nowrap shrink-0 transition-colors hover:text-[#0F2942] hover:underline underline-offset-4 ${
              currentRoute === '/smile-gallery' ? 'text-[#0D9488] font-semibold' : ''
            }`}
          >
            Smile Gallery
          </a>

          {/* Resources Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setOpenMenu('resources')}
            onMouseLeave={() => setOpenMenu(null)}
          >
            <button
              type="button"
              aria-expanded={openMenu === 'resources'}
              onClick={() => setOpenMenu(openMenu === 'resources' ? null : 'resources')}
              className={`inline-flex items-center gap-1 py-2 whitespace-nowrap shrink-0 transition-colors hover:text-[#0F2942] cursor-pointer ${
                isActiveGroup(['/resources', '/blog', '/portal', '/analytics'])
                  ? 'text-[#0D9488] font-semibold'
                  : ''
              }`}
            >
              Resources
              <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
            </button>

            {openMenu === 'resources' && (
              <div className="absolute left-0 top-full pt-1 w-64">
                <div className="rounded-xl bg-white border border-slate-200 shadow-lg p-2">
                  <button
                    type="button"
                    onClick={() => handleNav('/resources')}
                    className="w-full text-left px-3.5 py-2.5 rounded-lg hover:bg-[#E6F4F1]/60 transition-colors cursor-pointer"
                  >
                    <div className="text-sm font-semibold text-[#0F2942]">Patient FAQs & Insurance</div>
                    <div className="text-xs text-slate-500 mt-0.5">0% EMI, OPD claims & care guides</div>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleNav('/blog')}
                    className="w-full text-left px-3.5 py-2.5 rounded-lg hover:bg-[#E6F4F1]/60 transition-colors cursor-pointer"
                  >
                    <div className="text-sm font-semibold text-[#0F2942]">Dental Health Blog</div>
                    <div className="text-xs text-slate-500 mt-0.5">Doctor-authored hygiene & aligner guides</div>
                  </button>
                  <div className="my-1.5 border-t border-slate-100" />
                  <button
                    type="button"
                    onClick={() => handleNav('/portal')}
                    className="w-full text-left px-3.5 py-2.5 rounded-lg hover:bg-[#E6F4F1]/60 transition-colors cursor-pointer"
                  >
                    <div className="text-sm font-semibold text-[#0F2942]">
                      {user ? 'My Patient Portal' : 'Patient Sign In & 2FA'}
                    </div>
                    <div className="text-xs text-slate-500 mt-0.5">Profile, MFA & booking history</div>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleNav('/analytics')}
                    className="w-full text-left px-3.5 py-2.5 rounded-lg hover:bg-[#E6F4F1]/60 transition-colors cursor-pointer"
                  >
                    <div className="text-sm font-semibold text-[#0F2942]">Clinic Analytics</div>
                    <div className="text-xs text-slate-500 mt-0.5">Conversion & patient engagement metrics</div>
                  </button>
                </div>
              </div>
            )}
          </div>

          <a
            href="/contact"
            onClick={(e) => {
              e.preventDefault();
              handleNav('/contact');
            }}
            className={`py-2 whitespace-nowrap shrink-0 transition-colors hover:text-[#0F2942] hover:underline underline-offset-4 ${
              currentRoute === '/contact' ? 'text-[#0D9488] font-semibold' : ''
            }`}
          >
            Contact
          </a>
        </nav>

        {/* Zone 3: 1 Primary CTA + Mobile Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => openBookingModal('dental-implants')}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2.5 rounded-lg bg-[#0D9488] text-white text-sm font-semibold hover:bg-[#0F766E] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D9488]"
          >
            Book Appointment
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-slate-200 text-[#0F2942] hover:bg-slate-50 cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Full Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white max-h-[82vh] overflow-y-auto px-4 py-5 space-y-5">
          <div className="flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                openBookingModal('dental-implants');
              }}
              className="flex-1 py-3 px-4 rounded-xl bg-[#0D9488] text-white text-sm font-semibold text-center"
            >
              Book Appointment
            </button>
            <PWAInstallButton />
          </div>

          <div className="space-y-1">
            <p className="text-xs font-semibold text-slate-400 px-2 pb-1">Clinic & Specialists</p>
            <button
              type="button"
              onClick={() => handleNav('/')}
              className="block w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium text-[#0F2942] hover:bg-[#E6F4F1]/60"
            >
              Home
            </button>
            <button
              type="button"
              onClick={() => handleNav('/about')}
              className="block w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium text-[#0F2942] hover:bg-[#E6F4F1]/60"
            >
              About Us & Sterilization
            </button>
            <button
              type="button"
              onClick={() => handleNav('/team')}
              className="block w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium text-[#0F2942] hover:bg-[#E6F4F1]/60"
            >
              Meet Dr. Priya Sharma & Team
            </button>
          </div>

          <div className="space-y-1">
            <p className="text-xs font-semibold text-slate-400 px-2 pb-1">Dental Treatments</p>
            <button
              type="button"
              onClick={() => handleNav('/treatments')}
              className="block w-full text-left px-3 py-2.5 rounded-lg text-sm font-semibold text-[#0D9488] hover:bg-[#E6F4F1]/60"
            >
              All Treatments Overview
            </button>
            {TREATMENTS.map((item) => (
              <button
                key={item.slug}
                type="button"
                onClick={() => handleNav(item.route)}
                className="block w-full text-left px-3 py-2 rounded-lg text-sm text-slate-700 hover:bg-[#E6F4F1]/60"
              >
                {item.shortTitle}
              </button>
            ))}
          </div>

          <div className="space-y-1">
            <p className="text-xs font-semibold text-slate-400 px-2 pb-1">Patient Center</p>
            <button
              type="button"
              onClick={() => handleNav('/smile-gallery')}
              className="block w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium text-[#0F2942] hover:bg-[#E6F4F1]/60"
            >
              Smile Gallery (Before & After)
            </button>
            <button
              type="button"
              onClick={() => handleNav('/resources')}
              className="block w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium text-[#0F2942] hover:bg-[#E6F4F1]/60"
            >
              FAQs, Care Guides & Insurance
            </button>
            <button
              type="button"
              onClick={() => handleNav('/blog')}
              className="block w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium text-[#0F2942] hover:bg-[#E6F4F1]/60"
            >
              Dental Health Blog
            </button>
            <button
              type="button"
              onClick={() => handleNav('/contact')}
              className="block w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium text-[#0F2942] hover:bg-[#E6F4F1]/60"
            >
              Contact & Location Map
            </button>
            <button
              type="button"
              onClick={() => handleNav('/portal')}
              className="block w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium text-[#0F2942] hover:bg-[#E6F4F1]/60"
            >
              Patient Portal & 2FA Profile
            </button>
            <button
              type="button"
              onClick={() => handleNav('/analytics')}
              className="block w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium text-[#0F2942] hover:bg-[#E6F4F1]/60"
            >
              Clinic Analytics Dashboard
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
