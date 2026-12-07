import { useEffect } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import Home from "./pages/Home";
import TopicSelect from "./pages/TopicSelect";
import Practice from "./pages/Practice";
import { startLenis, stopLenis, getLenis } from "./lib/lenis";
import { ScrollTrigger } from "./lib/gsap";

function ScrollReset() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) return;
    const lenis = getLenis();
    if (lenis) lenis.scrollTo(0, { immediate: true });
    else window.scrollTo(0, 0);
    requestAnimationFrame(() => ScrollTrigger.refresh());
  }, [pathname, hash]);
  return null;
}

export default function App() {
  useEffect(() => {
    startLenis();
    document.fonts?.ready.then(() => ScrollTrigger.refresh());
    return () => stopLenis();
  }, []);

  return (
    <div className="flex min-h-dvh flex-col">
      <ScrollReset />
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/exams/:examId" element={<TopicSelect />} />
          <Route path="/exams/:examId/practice/:topicId" element={<Practice />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
