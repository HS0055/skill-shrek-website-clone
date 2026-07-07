import { useEffect, useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";
import Scene3D from "./ThreeDBackground.jsx";

export default function ProblemIntro() {
  const sectionRef = useRef(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    let rafId = 0;
    const update = () => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const totalHeight = window.innerHeight + rect.height;
      const visible = window.innerHeight - rect.top;
      const progress = Math.max(0, Math.min(1, visible / totalHeight));
      setScrollProgress((prev) =>
        Math.abs(prev - progress) < 0.001 ? prev : progress
      );
    };
    const handleRAF = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", handleRAF, { passive: true });
    window.addEventListener("resize", handleRAF);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", handleRAF);
      window.removeEventListener("resize", handleRAF);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="problem"
      className="relative w-full min-h-[88vh] md:min-h-screen bg-[#0B0B0D] overflow-hidden border-t border-white/5 flex items-center justify-center"
    >
      {/* 3D Background */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <Canvas
          camera={{ position: [0, 0, 10], fov: 45 }}
          gl={{ antialias: true, alpha: true }}
        >
          <Scene3D scrollProgress={scrollProgress} />
        </Canvas>
      </div>

      {/* Gradient overlays */}
      <div className="absolute inset-0 z-10 bg-gradient-to-b from-[#0B0B0D]/25 via-transparent to-[#0B0B0D]/85 pointer-events-none" />
      <div className="absolute inset-0 z-20 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(11,11,13,0.6)_100%)] pointer-events-none" />
      <div className="absolute bottom-0 w-full h-32 bg-gradient-to-t from-[#0B0B0D] to-transparent z-20 pointer-events-none" />

      {/* Center text */}
      <div className="absolute inset-0 z-30 flex items-center justify-center pointer-events-none">
        <div className="w-full max-w-[1440px] px-6 md:px-10 text-center">
          <h2 className="font-barlow font-black text-4xl sm:text-6xl md:text-8xl lg:text-9xl uppercase leading-[0.9] text-[#F1F1F1] tracking-tighter drop-shadow-[0_8px_32px_rgba(0,0,0,0.95)]">
            How many online courses have you started{" "}
            <br />
            <span className="text-gradient-purple">
              but never completed?
            </span>
          </h2>
        </div>
      </div>
    </section>
  );
}
