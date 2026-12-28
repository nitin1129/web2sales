import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Navigate, Routes, Route, useLocation, useParams } from 'react-router-dom';
import { AuthProvider } from '@/contexts/AuthContext.jsx';
import MainLayout from '@/layouts/MainLayout.jsx';
import HomePage from '@/pages/HomePage.jsx';
import ScrollToTop from '@/components/ScrollToTop.jsx';
import RequireAuth from '@/components/RequireAuth.jsx';
import AppLoader from '@/components/AppLoader.jsx';
import RouteLoader from '@/components/RouteLoader.jsx';
import { REDIRECTS, redirectFor } from '@/lib/redirects.js';

// Everything but the home page loads on demand, so the first visit stays light.
const ServicesPage = lazy(() => import('@/pages/ServicesPage.jsx'));
const ServicePage = lazy(() => import('@/pages/ServicePage.jsx'));
const PricingPage = lazy(() => import('@/pages/PricingPage.jsx'));
const CheckoutPage = lazy(() => import('@/pages/CheckoutPage.jsx'));
const ThankYouPage = lazy(() => import('@/pages/ThankYouPage.jsx'));
const ContactPage = lazy(() => import('@/pages/ContactPage.jsx'));
const BlogPage = lazy(() => import('@/pages/BlogPage.jsx'));
const BlogDetailPage = lazy(() => import('@/pages/BlogDetailPage.jsx'));
const AboutPage = lazy(() => import('@/pages/AboutPage.jsx'));
const ProcessPage = lazy(() => import('@/pages/ProcessPage.jsx'));
const IndustriesPage = lazy(() => import('@/pages/IndustriesPage.jsx'));
const IndustryPage = lazy(() => import('@/pages/IndustryPage.jsx'));
const ClinicsPage = lazy(() => import('@/pages/ClinicsPage.jsx'));
const WorkPage = lazy(() => import('@/pages/WorkPage.jsx'));
const CaseStudyPage = lazy(() => import('@/pages/CaseStudyPage.jsx'));
const TestimonialsPage = lazy(() => import('@/pages/TestimonialsPage.jsx'));
const ResourcesPage = lazy(() => import('@/pages/ResourcesPage.jsx'));
const GuidesPage = lazy(() => import('@/pages/GuidesPage.jsx'));
const VideosPage = lazy(() => import('@/pages/VideosPage.jsx'));
const ReferralProgramPage = lazy(() => import('@/pages/ReferralProgramPage.jsx'));
const PartnerAgreementPage = lazy(() => import('@/pages/PartnerAgreementPage.jsx'));
const PrivacyPage = lazy(() => import('@/pages/PrivacyPage.jsx'));
const TermsPage = lazy(() => import('@/pages/TermsPage.jsx'));
const RefundPolicyPage = lazy(() => import('@/pages/RefundPolicyPage.jsx'));
const CookiePolicyPage = lazy(() => import('@/pages/CookiePolicyPage.jsx'));
const NotFoundPage = lazy(() => import('@/pages/NotFoundPage.jsx'));

const AdminLayout = lazy(() => import('@/layouts/AdminLayout.jsx'));
const AdminLoginPage = lazy(() => import('@/pages/admin/AdminLoginPage.jsx'));
const AdminDashboardPage = lazy(() => import('@/pages/admin/AdminDashboardPage.jsx'));
const AdminEditorPage = lazy(() => import('@/pages/admin/AdminEditorPage.jsx'));
const AdminVideosPage = lazy(() => import('@/pages/admin/AdminVideosPage.jsx'));
const AdminVideoEditorPage = lazy(() => import('@/pages/admin/AdminVideoEditorPage.jsx'));
const AdminWebinarsPage = lazy(() => import('@/pages/admin/AdminWebinarsPage.jsx'));
const AdminWebinarEditorPage = lazy(() => import('@/pages/admin/AdminWebinarEditorPage.jsx'));
const AdminPartnersPage = lazy(() => import('@/pages/admin/AdminPartnersPage.jsx'));

/** Old address clicked inside the site. The live server handles direct visits with a 301. */
const Moved = () => <Navigate to={redirectFor(useLocation().pathname) || '/'} replace />;

/** Guides live at /blog/:slug; this keeps redirected guide addresses working. */
const GuideRedirect = () => <Navigate to={`/blog/${useParams().slug}`} replace />;

function App() {
  return (
    <AuthProvider>
      <AppLoader />
      <BrowserRouter>
        <ScrollToTop />
        <RouteLoader />
        <Suspense fallback={<div className="min-h-screen" />}>
          <Routes>
            <Route path="/" element={<MainLayout />}>
              <Route index element={<HomePage />} />
              <Route path="services" element={<ServicesPage />} />
              <Route path="services/:slug" element={<ServicePage />} />
              <Route path="pricing" element={<PricingPage />} />
              <Route path="checkout/thank-you" element={<ThankYouPage />} />
              <Route path="checkout/:serviceId" element={<CheckoutPage />} />
              <Route path="contact" element={<ContactPage />} />
              <Route path="blogs" element={<BlogPage />} />
              <Route path="blog/:id" element={<BlogDetailPage />} />
              <Route path="about" element={<AboutPage />} />
              <Route path="process" element={<ProcessPage />} />
              <Route path="industries" element={<IndustriesPage />} />
              <Route path="industries/healthcare/clinics" element={<ClinicsPage />} />
              <Route path="industries/:slug" element={<IndustryPage />} />
              <Route path="work" element={<WorkPage />} />
              <Route path="work/testimonials" element={<TestimonialsPage />} />
              <Route path="work/:slug" element={<CaseStudyPage />} />
              <Route path="resources" element={<ResourcesPage />} />
              <Route path="resources/guides" element={<GuidesPage />} />
              <Route path="resources/guides/:slug" element={<GuideRedirect />} />
              {REDIRECTS.map((r) => (
                <Route key={r.from} path={r.from.slice(1)} element={<Moved />} />
              ))}
              <Route path="resources/seo-guides/:slug" element={<Moved />} />
              <Route path="resources/optimisation-tips/:slug" element={<Moved />} />
              <Route path="videos" element={<VideosPage />} />
              <Route path="referral-program" element={<ReferralProgramPage />} />
              <Route path="partner-agreement" element={<PartnerAgreementPage />} />
              <Route path="privacy" element={<PrivacyPage />} />
              <Route path="terms" element={<TermsPage />} />
              <Route path="refund-policy" element={<RefundPolicyPage />} />
              <Route path="cookies" element={<CookiePolicyPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Route>

            <Route path="/admin/login" element={<AdminLoginPage />} />
            <Route
              path="/admin"
              element={
                <RequireAuth>
                  <AdminLayout />
                </RequireAuth>
              }
            >
              <Route index element={<AdminDashboardPage />} />
              <Route path="new" element={<AdminEditorPage />} />
              <Route path="edit/:slug" element={<AdminEditorPage />} />
              <Route path="videos" element={<AdminVideosPage />} />
              <Route path="videos/new" element={<AdminVideoEditorPage />} />
              <Route path="videos/edit/:slug" element={<AdminVideoEditorPage />} />
              <Route path="webinars" element={<AdminWebinarsPage />} />
              <Route path="webinars/new" element={<AdminWebinarEditorPage />} />
              <Route path="webinars/edit/:slug" element={<AdminWebinarEditorPage />} />
              <Route path="partners" element={<AdminPartnersPage />} />
            </Route>
          </Routes>
        </Suspense>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
