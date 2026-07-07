import { useEffect, useRef, useState } from "react";

export default function ComparisonSection() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
        else setIsVisible(false);
      },
      { threshold: 0.4 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const itemHeight = 160;
  const offset = 120;
  const items = Array.from({ length: 16 }, (_, i) => i);

  return (
    <section
      ref={sectionRef}
      className="w-full bg-[#0B0B0D] py-24 md:py-32 flex justify-center items-center overflow-hidden border-t border-white/5"
    >
      <div className="w-full max-w-[1440px] mx-auto px-6 md:px-10">
        <div className="flex flex-col md:flex-row items-center justify-center gap-12 md:gap-32">
          {/* Left: Number scroller */}
          <div className="flex items-center gap-4 select-none transform scale-90 md:scale-100">
            <div className="relative h-[400px] w-[140px] md:w-[180px] overflow-hidden mask-fade-vertical">
              <div
                className="flex flex-col items-center will-change-transform"
                style={{
                  transition: isVisible
                    ? "transform 2.5s cubic-bezier(0.1, 0.9, 0.2, 1)"
                    : "none",
                  transform: isVisible
                    ? `translateY(-${9 * itemHeight - offset}px)`
                    : `translateY(-${14 * itemHeight - offset}px)`,
                }}
              >
                {items.map((i) => (
                  <div
                    key={i}
                    className="h-[160px] flex items-center justify-center font-barlow font-black text-[140px] md:text-[180px] leading-none transition-all duration-500"
                    style={{
                      color: i === 9 ? "#FFFFFF" : "transparent",
                      WebkitTextStroke: i === 9 ? "0px" : "2px #333",
                      opacity: i === 9 ? 1 : 0.5,
                    }}
                  >
                    {i}
                  </div>
                ))}
              </div>
            </div>
            <div className="flex flex-col h-[400px] justify-center">
              <div className="flex items-baseline gap-2 md:gap-4">
                <span className="font-barlow font-bold text-sm md:text-xl uppercase tracking-widest text-gray-500">
                  OUT OF
                </span>
                <span className="font-barlow font-black text-[140px] md:text-[180px] leading-none text-white">
                  10
                </span>
              </div>
            </div>
          </div>

          {/* Right: Headline */}
          <div className="max-w-lg text-center md:text-left">
            <h2 className="font-barlow font-black text-4xl md:text-6xl uppercase leading-[0.9]">
              <span className="text-gradient-purple block mb-2">
                NEVER COMPLETE
              </span>
              <span className="text-white">THE ONLINE CLASSES</span>
              <br />
              <span className="text-white">THEY STARTED.</span>
            </h2>
          </div>
        </div>
      </div>

      <style>{`
        .mask-fade-vertical {
          mask-image: linear-gradient(to bottom, transparent 0%, black 20%, black 80%, transparent 100%);
          -webkit-mask-image: linear-gradient(to bottom, transparent 0%, black 20%, black 80%, transparent 100%);
        }
      `}</style>
    </section>
  );
}
