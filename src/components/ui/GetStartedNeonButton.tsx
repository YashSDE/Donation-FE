"use client";
import { useRef, useEffect } from "react";
import gsap from "gsap";

const GetStartedNeonButton = () => {
  const btnRef = useRef<HTMLButtonElement | null>(null);
  const rippleRef = useRef<HTMLSpanElement | null>(null);

  // ---------- Hover Loop Animation ----------
  useEffect(() => {
    if (!btnRef.current) return;

    // subtle shine passing across the button forever
    gsap.to(".btn-shine", {
      x: "140%",
      opacity: 1,
      duration: 2,
      repeat: -1,
      ease: "power2.inOut",
      delay: 0.5,
    });

    // floating neon pulse
    gsap.to(btnRef.current, {
      boxShadow: `
        0 0 25px hsla(var(--gradient-start), 0.6),
        0 0 45px hsla(var(--gradient-end), 0.4)
      `,
      duration: 2,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });
  }, []);

  // ---------- Click Animation ----------
  const handleClick = () => {
    if (!btnRef.current || !rippleRef.current) return;

    const tl = gsap.timeline();

    // elastic press
    tl.to(btnRef.current, {
      scale: 0.88,
      duration: 0.12,
      ease: "power2.out",
    });

    // neon blast + rebound
    tl.to(btnRef.current, {
      scale: 1.12,
      duration: 0.3,
      boxShadow: `
        0 0 35px hsla(var(--gradient-start), 0.9),
        0 0 70px hsla(var(--gradient-end), 0.8)
      `,
      ease: "elastic.out(1, 0.45)",
    });

    // Ripple burst
    gsap.fromTo(
      rippleRef.current,
      { scale: 0, opacity: 0.7 },
      {
        scale: 3,
        opacity: 0,
        duration: 0.65,
        ease: "power2.out",
      }
    );
  };

  return (
    <button
      ref={btnRef}
      onClick={handleClick}
      className="
        relative px-8 py-3 rounded-full font-semibold text-white
        bg-gradient-to-r from-[hsl(var(--gradient-start))] to-[hsl(var(--gradient-end))]
        overflow-hidden select-none
        shadow-[0_0_20px_hsl(var(--primary)/0.4)]
      "
    >
      {/* Ripple Burst */}
      <span
        ref={rippleRef}
        className="absolute inset-0 rounded-full bg-white/30 pointer-events-none scale-0"
      />

      {/* Shine layer */}
      <span
        className="btn-shine absolute inset-0 bg-white/20 blur-md transform -translate-x-full"
      />

      {/* Button Text */}
      <span className="relative z-10 tracking-wide">Get Started</span>

      {/* Neon Orbit Rings */}
      <span className="absolute inset-0 border border-[hsla(var(--gradient-start),0.5)] rounded-full animate-ping opacity-20"></span>
      <span className="absolute inset-0 border border-[hsla(var(--gradient-end),0.4)] rounded-full animate-pulse opacity-30"></span>
    </button>
  );
};

export default GetStartedNeonButton;
