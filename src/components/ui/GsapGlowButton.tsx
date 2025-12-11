// GsapGlowButton.tsx
import React, { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { Button } from "@/components/ui/button";

const GsapGlowButton: React.FC = () => {
  const btnRef = useRef<HTMLButtonElement | null>(null);
  const shineRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    if (!btnRef.current || !shineRef.current) return;

    // Entrance animation
    gsap.from(btnRef.current, {
      y: 20,
      opacity: 0,
      duration: 0.7,
      ease: "power3.out",
    });

    // Infinite shine sweep
    gsap.fromTo(
      shineRef.current,
      { x: "-150%" },
      {
        x: "150%",
        duration: 1.2,
        repeat: -1,
        repeatDelay: 1.8,
        ease: "power2.inOut",
      }
    );
  }, []);

  const handleMouseEnter = () => {
    if (!btnRef.current) return;

    gsap.to(btnRef.current, {
      scale: 1.06,
      boxShadow: "0 0 25px rgba(139, 92, 246, 0.8)",
      duration: 0.25,
      ease: "power3.out",
    });
  };

  const handleMouseLeave = () => {
    if (!btnRef.current) return;

    gsap.to(btnRef.current, {
      scale: 1,
      boxShadow: "0 0 0 rgba(0,0,0,0)",
      duration: 0.3,
      ease: "power3.out",
    });
  };

  return (
    <Button
      ref={btnRef}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="
        relative overflow-hidden 
        rounded-full px-8 py-3 
        font-semibold text-white
        bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500
        transition-colors duration-300
      "
    >
      {/* Moving shine layer (GSAP animates x) */}
      <span
        ref={shineRef}
        className="
          pointer-events-none
          absolute inset-0
          bg-white/20
          skew-x-12
          w-1/3
          -translate-x-full
        "
      />
      {/* Text stays above shine */}
      <span className="relative z-10">Get Started</span>
    </Button>
  );
};

export default GsapGlowButton;
