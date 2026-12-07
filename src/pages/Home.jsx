import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Hero from "../components/sections/Hero";
import ExamList from "../components/sections/ExamList";
import { scrollToTarget } from "../lib/lenis";

export default function Home() {
  const { hash } = useLocation();

  useEffect(() => {
    if (!hash) return;
    const id = setTimeout(() => scrollToTarget(hash), 50);
    return () => clearTimeout(id);
  }, [hash]);

  return (
    <>
      <Hero />
      <ExamList />
    </>
  );
}
