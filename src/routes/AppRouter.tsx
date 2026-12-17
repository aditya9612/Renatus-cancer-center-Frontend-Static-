import { lazy, Suspense } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { PageLoader } from '@/components/common/PageLoader';
import { MainLayout } from '@/layouts/MainLayout';

const HomePage = lazy(() => import('@/pages/home/HomePage'));
const AboutPage = lazy(() => import('@/pages/about/AboutPage'));
const MissionVisionPage = lazy(() => import('@/pages/about/MissionVisionPage'));
const FacilitiesPage = lazy(() => import('@/pages/about/FacilitiesPage'));

const TreatmentsPage = lazy(() => import('@/pages/treatments/TreatmentsPage'));
const TreatmentDetailPage = lazy(() => import('@/pages/treatments/TreatmentDetailPage'));
const SupportiveCarePage = lazy(() => import('@/pages/treatments/SupportiveCarePage'));
const CancerPreventionPage = lazy(() => import('@/pages/treatments/CancerPreventionPage'));

const ExpertsPage = lazy(() => import('@/pages/doctors/ExpertsPage'));
const DoctorDetailPage = lazy(() => import('@/pages/doctors/DoctorDetailPage'));

const BlogsPage = lazy(() => import('@/pages/blogs/BlogsPage'));
const BlogDetailPage = lazy(() => import('@/pages/blogs/BlogDetailPage'));

const EventsPage = lazy(() => import('@/pages/events/EventsPage'));
const EventDetailPage = lazy(() => import('@/pages/events/EventDetailPage'));

const PatientStoriesPage = lazy(() => import('@/pages/stories/PatientStoriesPage'));

const ContactPage = lazy(() => import('@/pages/contact/ContactPage'));
const BookAppointmentPage = lazy(() => import('@/pages/contact/NewBookAppointmentPage'));
const FaqPage = lazy(() => import('@/pages/contact/FaqPage'));
const SearchPage = lazy(() => import('@/pages/contact/SearchPage'));

const PrivacyPolicyPage = lazy(() => import('@/pages/legal/PrivacyPolicyPage'));
const TermsPage = lazy(() => import('@/pages/legal/TermsPage'));
const NotFoundPage = lazy(() => import('@/pages/legal/NotFoundPage'));

export function AppRouter() {
  return (
    <BrowserRouter>
      <Suspense fallback={<PageLoader />}>
        <Routes>
          <Route element={<MainLayout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/mission-and-vision" element={<MissionVisionPage />} />
            <Route path="/facilities" element={<FacilitiesPage />} />

            <Route path="/treatments" element={<TreatmentsPage />} />
            <Route
              path="/treatments/medical-oncology"
              element={<TreatmentDetailPage treatmentId="medical-oncology" />}
            />
            <Route
              path="/treatments/breast-cancer"
              element={<TreatmentDetailPage treatmentId="breast-cancer" />}
            />
            <Route
              path="/treatments/breast-surgery"
              element={<TreatmentDetailPage treatmentId="breast-surgery" />}
            />
            <Route
              path="/treatments/nutrition-and-supportive-care"
              element={<SupportiveCarePage />}
            />
            <Route path="/cancer-prevention" element={<CancerPreventionPage />} />

            <Route path="/experts" element={<ExpertsPage />} />
            <Route path="/experts/:slug" element={<DoctorDetailPage />} />

            <Route path="/blogs" element={<BlogsPage />} />
            <Route path="/blogs/:slug" element={<BlogDetailPage />} />

            <Route path="/events" element={<EventsPage />} />
            <Route path="/events/:slug" element={<EventDetailPage />} />

            <Route path="/patient-stories" element={<PatientStoriesPage />} />

            <Route path="/contact" element={<ContactPage />} />
            <Route path="/book-appointment" element={<BookAppointmentPage />} />
            <Route path="/faq" element={<FaqPage />} />
            <Route path="/search" element={<SearchPage />} />

            <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
            <Route path="/terms-and-conditions" element={<TermsPage />} />

            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}
