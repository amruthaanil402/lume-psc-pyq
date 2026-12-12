import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Hero from "../components/sections/Hero";
import ExamList from "../components/sections/ExamList";
import { scrollToTarget } from "../lib/lenis";

export default function Home() {
  const { hash, key } = useLocation();

  // "See all exams" and the navbar's "Exams" link go to /#exams. Each click is a new location key,
  // so the page glides to the exam list every time, even when the hash is already #exams.
  useEffect(() => {
    if (!hash) return;
    const id = setTimeout(() => scrollToTarget(hash, { duration: 1.2, offset: 0 }), 50);
    return () => clearTimeout(id);
  }, [hash, key]);

  return (
    <>
      <Hero />
      <ExamList />
    </>
  );
}
