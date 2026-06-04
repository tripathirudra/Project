import { useEffect, useRef, useState } from "react";
import "./styles/global.css";
import "./styles/animations.css";

import StarField from "./components/StarField";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import TomorrowSection from "./components/TomorrowSection";
import ProgressSection from "./components/ProgressSection";
import ServicesSection from "./components/ServicesSection";
import Testimonial from "./components/Testimonial";
import Newsletter from "./components/Newsletter";
import Footer from "./components/Footer";

export default function App() {
  const cursorRef = useRef(null);
  const ringRef = useRef(null);
  const [isLightMode, setIsLightMode] = useState(false);

  useEffect(() => {
    if (isLightMode) {
      document.body.classList.add("light-mode");
    } else {
      document.body.classList.remove("light-mode");
    }
  }, [isLightMode]);

  // Custom cursor
  useEffect(() => {
    const move = (e) => {
      if (cursorRef.current) {
        cursorRef.current.style.left = e.clientX + "px";
        cursorRef.current.style.top = e.clientY + "px";
      }
      if (ringRef.current) {
        // slight lag for ring
        setTimeout(() => {
          if (ringRef.current) {
            ringRef.current.style.left = e.clientX + "px";
            ringRef.current.style.top = e.clientY + "px";
          }
        }, 60);
      }
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  // Intersection Observer for fade-up elements
  useEffect(() => {
    const els = document.querySelectorAll(".fade-up");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(e => {
          if (e.isIntersecting) {
            e.target.style.animationPlayState = "running";
            observer.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    // Pause all animations initially, play on scroll-in
    els.forEach(el => {
      el.style.animationPlayState = "paused";
      observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* Custom cursor */}
      <div className="cursor" ref={cursorRef} />
      <div className="cursor-ring" ref={ringRef} />

      {/* Starfield background */}
      <StarField isLightMode={isLightMode} />

      {/* Page content */}
      <div style={{ position: "relative", zIndex: 1 }}>
        <Navbar isLightMode={isLightMode} setIsLightMode={setIsLightMode} />
        <Hero />
        <TomorrowSection />
        <ProgressSection />
        <ServicesSection />
        <Testimonial />
        <Newsletter />
        <Footer />
      </div>
    </>
  );
}
