import { lazy, Suspense } from "react";
import { Routes, Route } from "react-router-dom";
import Home from "@/pages/Home";
import CaseStudyPage from "@/pages/CaseStudyPage";
import HackathonsPage from "@/pages/HackathonsPage";
import ResumePage from "@/pages/ResumePage";
import NotFound from "@/pages/NotFound";
import ScrollToTop from "@/components/ScrollToTop";
import Layout from "@/components/Layout";

// The older project write-ups carry charts and code highlighting; load them only when visited.
const NewshiPage = lazy(() => import("@/pages/NewshiPage"));
const IntrepidBuildPage = lazy(() => import("@/pages/IntrepidBuildPage"));
const E2SPage = lazy(() => import("@/pages/E2SPage"));
const AirPolPage = lazy(() => import("@/pages/AirPolPage"));
const LuxuryPage = lazy(() => import("@/pages/LuxuryPage"));
const ECommerceAnalyticsPage = lazy(() => import("@/pages/ECommerceAnalyticsPage"));

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Suspense fallback={<Layout>{null}</Layout>}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/work/:slug" element={<CaseStudyPage />} />
          <Route path="/hackathons" element={<HackathonsPage />} />
          <Route path="/resume" element={<ResumePage />} />
          <Route path="/projects/newshi" element={<NewshiPage />} />
          <Route path="/projects/intrepid" element={<IntrepidBuildPage />} />
          <Route path="/projects/e2s" element={<E2SPage />} />
          <Route path="/projects/airpol" element={<AirPolPage />} />
          <Route path="/projects/luxury" element={<LuxuryPage />} />
          <Route path="/projects/ecom" element={<ECommerceAnalyticsPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </>
  );
}
