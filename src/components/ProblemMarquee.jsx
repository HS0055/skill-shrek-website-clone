import { useEffect, useRef, useState } from "react";

export default function ProblemMarquee() {
  const [scrollY, setScrollY] = useState(0);
  const sectionRef = useRef(null);

  useEffect(() => {
    const update = () => {
      if (sectionRef.current) {
        const rect = sectionRef.current.getBoundingClientRect();
        setScrollY(window.innerHeight - rect.top);
      }
    };
    window.addEventListener("scroll", update);
    return () => window.removeEventListener("scroll", update);
  }, []);

  const MarqueeText = ({ text, outline = false }) => (
    <span
      className="mx-2 md:mx-4 font-barlow font-black text-[70px] md:text-[110px] uppercase tracking-tighter leading-none whitespace-nowrap"
      style={{
        color: outline ? "transparent" : "inherit",
        WebkitTextStroke: outline ? "2px #F1F1F1" : "none",
      }}
    >
      {text}
    </span>
  );

  return (
    <section
      ref={sectionRef}
      className="w-full bg-[#0B0B0D] py-24 overflow-hidden relative z-10 flex flex-col items-center"
    >
      {/* Heading */}
      <div className="text-center mb-16">
        <p className="font-barlow font-black text-2xl md:text-3xl uppercase tracking-wide text-white">
          This is <span className="text-gradient-purple">Caused</span> By
        </p>
      </div>

      {/* Marquee 1: PROCRASTINATION on blue */}
      <div className="w-[120%] bg-[#0029FF] py-2 transform -rotate-1 mb-6 shadow-lg overflow-hidden flex relative border-y-2 border-white/10">
        <div
          className="flex whitespace-nowrap text-white will-change-transform items-center"
          style={{ transform: `translateX(${-scrollY * 0.2}px)` }}
        >
          {Array.from({ length: 30 }).map((_, r) => (
            <MarqueeText key={r} text="PROCRASTINATION" outline={r % 2 !== 0} />
          ))}
        </div>
      </div>

      {/* Marquee 2: TOO BUSY on pink */}
      <div className="w-[120%] bg-[#FFB6C1] py-2 transform rotate-1 mb-6 shadow-lg overflow-hidden flex relative z-10 border-y-2 border-black/10">
        <div
          className="flex whitespace-nowrap text-black will-change-transform items-center"
          style={{ transform: `translateX(${-800 + scrollY * 0.3}px)` }}
        >
          {Array.from({ length: 40 }).map((_, r) => (
            <span
              key={r}
              className="mx-2 md:mx-4 font-barlow font-black text-[70px] md:text-[110px] uppercase tracking-tighter leading-none whitespace-nowrap"
            >
              TOO BUSY
            </span>
          ))}
        </div>
      </div>

      {/* Marquee 3: NO FOCUS on blue */}
      <div className="w-[120%] bg-[#0029FF] py-2 transform -rotate-2 shadow-lg overflow-hidden flex relative border-y-2 border-white/10">
        <div
          className="flex whitespace-nowrap text-white will-change-transform items-center"
          style={{ transform: `translateX(${-400 + scrollY * 0.4}px)` }}
        >
          {Array.from({ length: 100 }).map((_, r) => (
            <MarqueeText key={r} text="NO FOCUS" outline={r % 2 !== 0} />
          ))}
        </div>
      </div>
    </section>
  );
}
