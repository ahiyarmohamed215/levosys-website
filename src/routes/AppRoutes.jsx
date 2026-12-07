import { lazy, Suspense } from 'react';
import { Route, Routes } from 'react-router-dom';
import { MainLayout } from '../layouts/MainLayout';
import {
  loadAboutPage,
  loadCapabilitiesPage,
  loadContactPage,
  loadFaqPage,
  loadHomePage,
  loadNotFoundPage,
  loadPrivacyPage,
  loadProjectDetailPage,
  loadProjectsPage,
  loadServicesPage,
  loadTeamPage,
  loadTermsPage,
} from './pageLoaders';

const HomePage = lazy(loadHomePage);
const AboutPage = lazy(loadAboutPage);
const ServicesPage = lazy(loadServicesPage);
const CapabilitiesPage = lazy(loadCapabilitiesPage);
const ProjectsPage = lazy(loadProjectsPage);
const ProjectDetailPage = lazy(loadProjectDetailPage);
const TeamPage = lazy(loadTeamPage);
const ContactPage = lazy(loadContactPage);
const FaqPage = lazy(loadFaqPage);
const PrivacyPage = lazy(loadPrivacyPage);
const TermsPage = lazy(loadTermsPage);
const NotFoundPage = lazy(loadNotFoundPage);

function RouteFallback() {
  return (
    <div
      style={{
        minBlockSize: '60svh',
        backgroundColor: 'var(--color-navy-950)',
      }}
      aria-busy="true"
      aria-label="Loading page"
    />
  );
}

export function AppRoutes() {
  return (
    <Suspense fallback={<RouteFallback />}>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/capabilities" element={<CapabilitiesPage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/projects/:slug" element={<ProjectDetailPage />} />
          <Route path="/team" element={<TeamPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/faq" element={<FaqPage />} />
          <Route path="/privacy" element={<PrivacyPage />} />
          <Route path="/terms" element={<TermsPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </Suspense>
  );
}
