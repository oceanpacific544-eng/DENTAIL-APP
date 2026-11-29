import React from 'react';
import { ClinicProvider, useClinic } from './context/ClinicContext';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { BookingModal } from './components/BookingModal';
import { FloatingActions } from './components/FloatingActions';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { TeamPage } from './pages/TeamPage';
import { TreatmentsOverviewPage } from './pages/TreatmentsOverviewPage';
import { ServiceDetailPage } from './pages/ServiceDetailPage';
import { SmileGalleryPage } from './pages/SmileGalleryPage';
import { ResourcesFaqPage } from './pages/ResourcesFaqPage';
import { BlogPage } from './pages/BlogPage';
import { ContactBookingPage } from './pages/ContactBookingPage';
import { PatientPortalPage } from './pages/PatientPortalPage';
import { AnalyticsDashboardPage } from './pages/AnalyticsDashboardPage';

const ClinicRouterView: React.FC = () => {
  const { currentRoute, gmpQuotaExceeded } = useClinic();

  const renderPage = () => {
    switch (currentRoute) {
      case '/':
        return <HomePage />;
      case '/about':
        return <AboutPage />;
      case '/team':
        return <TeamPage />;
      case '/treatments':
        return <TreatmentsOverviewPage />;
      case '/treatments/dental-implants':
        return <ServiceDetailPage slug="dental-implants" />;
      case '/treatments/root-canal':
        return <ServiceDetailPage slug="root-canal" />;
      case '/treatments/orthodontics':
        return <ServiceDetailPage slug="orthodontics" />;
      case '/treatments/cosmetic-dentistry':
        return <ServiceDetailPage slug="cosmetic-dentistry" />;
      case '/treatments/pediatric-dentistry':
        return <ServiceDetailPage slug="pediatric-dentistry" />;
      case '/treatments/general-dentistry':
        return <ServiceDetailPage slug="general-dentistry" />;
      case '/smile-gallery':
        return <SmileGalleryPage />;
      case '/resources':
        return <ResourcesFaqPage />;
      case '/blog':
        return <BlogPage />;
      case '/contact':
        return <ContactBookingPage />;
      case '/portal':
        return <PatientPortalPage />;
      case '/analytics':
        return <AnalyticsDashboardPage />;
      default:
        return <HomePage />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0F2942]">
      {gmpQuotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}
      <Navbar />
      <main id="main-content" className="flex-1">
        {renderPage()}
      </main>
      <Footer />
      <BookingModal />
      <FloatingActions />
    </div>
  );
};

export default function App() {
  return (
    <ErrorBoundary>
      <ClinicProvider>
        <ClinicRouterView />
      </ClinicProvider>
    </ErrorBoundary>
  );
}
