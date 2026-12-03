import { useEffect } from "react";
import "@/App.css";
import Lenis from "lenis";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { ThemeProvider } from "@/context/ThemeContext";

import Layout from "@/components/Layout";
import HomePage from "@/pages/HomePage";
import FeaturesPage from "@/pages/FeaturesPage";
import PickleballPage from "@/pages/features/PickleballPage";
import PadelPage from "@/pages/features/PadelPage";
import TennisPage from "@/pages/features/TennisPage";
import BadmintonPage from "@/pages/features/BadmintonPage";
import HowItWorksPage from "@/pages/HowItWorksPage";
import PricingPage from "@/pages/PricingPage";
import BlogPage from "@/pages/BlogPage";
import VideoPage from "@/pages/VideoPage";
import FaqPage from "@/pages/FaqPage";
import ContactPage from "@/pages/ContactPage";
import AboutPage from "@/pages/AboutPage";
import PrivacyPolicyPage from "@/pages/PrivacyPolicyPage";
import TermsOfServicePage from "@/pages/TermsOfServicePage";

import AdminPanel from "@/components/AdminPanel";
import BlogDetail from "@/components/BlogDetail";


function App() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smooth: true,
      smoothTouch: false,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    return () => lenis.destroy();
  }, []);

  return (
    <ThemeProvider>
    <div className="App">
      <BrowserRouter>
        <Routes>
          {/* Main layout with shared navbar */}
          <Route element={<Layout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/features" element={<FeaturesPage />} />
            <Route path="/features/pickleball" element={<PickleballPage />} />
            <Route path="/features/padel" element={<PadelPage />} />
            <Route path="/features/tennis" element={<TennisPage />} />
            <Route path="/features/badminton" element={<BadmintonPage />} />
            <Route path="/products/how-it-works" element={<HowItWorksPage />} />
            <Route path="/pricing" element={<PricingPage />} />
            <Route path="/resources/blog" element={<BlogPage />} />
            <Route path="/products/video" element={<VideoPage />} />
            <Route path="/resources/faq" element={<FaqPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
            <Route path="/terms-of-service" element={<TermsOfServicePage />} />
            <Route path="/blog/:slug" element={<BlogDetail />} />
            <Route path="/plan/:planId" element={<Navigate to="/pricing" replace />} />
          </Route>

          {/* Admin panel without shared navbar */}
          <Route path="/admin" element={<AdminPanel />} />
        </Routes>
      </BrowserRouter>
    </div>
    </ThemeProvider>
  );
}

export default App;
