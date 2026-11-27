import { lazy, Suspense } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { MotionConfig } from 'motion/react';
import { MainLayout } from './layouts/MainLayout';
import { HomePage } from './pages/HomePage';

const PortfolioPage = lazy(() =>
  import('./pages/PortfolioPage').then((m) => ({ default: m.PortfolioPage }))
);
const ProjectDetailPage = lazy(() =>
  import('./pages/ProjectDetailPage').then((m) => ({ default: m.ProjectDetailPage }))
);
const StudioPage = lazy(() =>
  import('./pages/StudioPage').then((m) => ({ default: m.StudioPage }))
);
const ServicesPage = lazy(() =>
  import('./pages/ServicesPage').then((m) => ({ default: m.ServicesPage }))
);
const ContactPage = lazy(() =>
  import('./pages/ContactPage').then((m) => ({ default: m.ContactPage }))
);
const PrivacyPage = lazy(() =>
  import('./pages/PrivacyPage').then((m) => ({ default: m.PrivacyPage }))
);
const NotFoundPage = lazy(() =>
  import('./pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage }))
);

function RouteFallback() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center bg-[#F5F1E9] pt-24">
      <div className="h-[1px] w-24 animate-pulse bg-[#A58B63]" />
    </div>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <MainLayout>
          <Suspense fallback={<RouteFallback />}>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/work" element={<PortfolioPage key="all" initialCategory="all" />} />
              <Route path="/work/:slug" element={<ProjectDetailPage />} />
              <Route
                path="/weddings"
                element={<PortfolioPage key="weddings" initialCategory="weddings" />}
              />
              <Route
                path="/pre-weddings"
                element={<PortfolioPage key="pre-weddings" initialCategory="pre-weddings" />}
              />
              <Route
                path="/portraits"
                element={<PortfolioPage key="portraits" initialCategory="portraits" />}
              />
              <Route
                path="/fashion"
                element={<PortfolioPage key="fashion" initialCategory="fashion" />}
              />
              <Route
                path="/commercial"
                element={<PortfolioPage key="commercial" initialCategory="commercial" />}
              />
              <Route path="/studio" element={<StudioPage />} />
              <Route path="/services" element={<ServicesPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/privacy" element={<PrivacyPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </Suspense>
        </MainLayout>
      </BrowserRouter>
    </MotionConfig>
  );
}
