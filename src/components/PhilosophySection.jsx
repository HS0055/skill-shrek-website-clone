import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

function TrapLabel({ text, rotate = "rotate-0", color = "bg-[#F0E68C]" }) {
  return (
    <div
      className={`absolute -right-4 md:-right-24 top-0 md:top-2 transform ${rotate} z-10 group-hover:scale-110 transition-transform duration-300 cursor-help drop-shadow-2xl`}
    >
      <div className={`relative px-4 py-2 md:px-8 md:py-3 ${color} shadow-lg overflow-hidden`}>
        <div className="absolute inset-0 border-l-2 border-r-2 border-white/20 pointer-events-none" />
        <div className="absolute inset-0 opacity-20 bg-noise pointer-events-none" />
        <span className="relative z-10 font-hand font-black text-lg md:text-4xl text-black uppercase tracking-widest leading-none">
          {text}
        </span>
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-gradient-to-r from-transparent via-white/30 to-transparent pointer-events-none" />
      </div>
    </div>
  );
}

function XpText({ text }) {
  const ref = useRef(null);

  useEffect(() => {
    if (!ref.current) return;
    const chars = ref.current.querySelectorAll(".char");
    gsap.set(chars, {
      color: "transparent",
      webkitTextStroke: "1px #444",
    });
    gsap.to(chars, {
      color: "#FFFFFF",
      webkitTextStroke: "1px #FFFFFF",
      duration: 1,
      stagger: 0.05,
      ease: "power2.out",
      scrollTrigger: {
        trigger: ref.current,
        start: "top 85%",
        end: "center 45%",
        scrub: 1,
      },
    });
  }, []);

  return (
    <h3
      ref={ref}
      className="font-barlow font-black text-6xl md:text-8xl lg:text-9xl uppercase tracking-tighter"
      aria-label={text}
    >
      {text.split("").map((char, i) => (
        <span
          key={i}
          className="char inline-block min-w-[0.2em]"
        >
          {char === " " ? "\u00A0" : char}
        </span>
      ))}
    </h3>
  );
}

export default function PhilosophySection() {
  const sectionRef = useRef(null);
  const impactRef = useRef(null);

  useEffect(() => {
    if (!impactRef.current) return;

    const ctx = gsap.context(() => {
      const words = gsap.utils.toArray(".impact-word");
      const cores = gsap.utils.toArray(".impact-core");
      const auras = gsap.utils.toArray(".impact-aura");

      gsap.set(words, {
        opacity: 0,
        yPercent: 36,
        scale: 0.88,
        z: 120,
        rotationX: -55,
        rotationY: 12,
        transformOrigin: "50% 100%",
        filter: "blur(12px)",
      });

      gsap.set(cores, { color: "#F1F1F1" });
      gsap.set(auras, { opacity: 0 });

      gsap.to(words, {
        opacity: 1,
        yPercent: 0,
        scale: 1,
        z: 0,
        rotationX: 0,
        rotationY: 0,
        filter: "blur(0px)",
        duration: 2.2,
        ease: "power3.out",
        stagger: 0.38,
        scrollTrigger: {
          trigger: impactRef.current,
          start: "top 75%",
          end: "top 15%",
          scrub: 2,
        },
      });

      gsap.to(cores, {
        color: "#F1F1F1",
        duration: 1.8,
        ease: "power2.out",
        scrollTrigger: {
          trigger: impactRef.current,
          start: "top 75%",
          end: "top 15%",
          scrub: 2,
        },
      });

      gsap.to(auras, {
        opacity: 1,
        duration: 2,
        ease: "power2.out",
        scrollTrigger: {
          trigger: impactRef.current,
          start: "top 75%",
          end: "top 15%",
          scrub: 2,
        },
      });
    }, impactRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="w-full bg-[#0B0B0D] py-32 md:py-48 flex flex-col items-center relative overflow-hidden border-t border-white/5"
    >
      {/* Background glow */}
      <div className="absolute top-[20%] left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-[radial-gradient(ellipse_at_center,rgba(45,50,170,0.1)_0%,transparent_70%)] pointer-events-none z-0 blur-3xl" />

      <div className="w-full max-w-[1440px] mx-auto px-6 md:px-10 relative z-10">
        {/* Problem list with traplabels */}
        <div className="flex flex-col items-center text-center mb-32 md:mb-48 space-y-4 md:space-y-12 relative">
          <XpText text="Passive Watching" />
          <div className="relative group inline-block">
            <XpText text="Learning in Isolation" />
            <TrapLabel text="A TRAP" rotate="-rotate-3" color="bg-[#FFBD2E]" />
          </div>
          <XpText text="False Confidence" />
          <div className="relative group inline-block">
            <XpText text="Waiting to Feel Ready" />
            <TrapLabel text="A LIE" rotate="rotate-2" color="bg-[#FF0055]" />
          </div>
          <XpText text="Zero Real-World Skills" />
        </div>

        {/* Impact words with GSAP ScrollTrigger */}
        <div
          ref={impactRef}
          className="relative mb-24 text-center perspective-1000"
        >
          <h2 className="font-barlow font-black text-[14vw] md:text-[9rem] leading-[0.8] text-[#F1F1F1] uppercase tracking-tighter drop-shadow-2xl flex flex-col md:block">
            <span className="impact-word impact-word-clarity inline-block origin-bottom transform-style-3d">
              <span className="impact-core inline-block">Context.</span>
              <span className="impact-aura" />
            </span>{" "}
            <br className="md:hidden" />
            <span className="impact-word impact-word-reps inline-block origin-bottom transform-style-3d">
              <span className="impact-core impact-core-reps inline-block">
                Practice.
              </span>
              <span className="impact-aura" />
            </span>{" "}
            <br className="md:hidden" />
            <span className="impact-word impact-word-receipts inline-block origin-bottom transform-style-3d">
              <span className="impact-core impact-core-receipts inline-block">
                Confidence.
              </span>
              <span className="impact-aura" />
            </span>
          </h2>

          {/* Floating annotation */}
          <div className="absolute -top-32 right-[5%] md:right-[15%] hidden md:flex flex-col items-center w-64 pointer-events-none">
            <p className="font-hand text-white text-xl font-bold uppercase tracking-widest text-center leading-tight mb-2 transform -rotate-6 text-shadow-md">
              The Antidote to <br />
              "School-Only Learning"
            </p>
            <svg
              width="100"
              height="100"
              viewBox="0 0 100 100"
              className="overflow-visible text-white transform -rotate-12"
            >
              <defs>
                <marker
                  id="arrow-phil"
                  markerWidth="10"
                  markerHeight="10"
                  refX="9"
                  refY="3"
                  orient="auto"
                >
                  <path d="M0,0 L0,6 L9,3 z" fill="currentColor" />
                </marker>
              </defs>
              <path
                d="M70,0 Q30,40 20,90"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
                markerEnd="url(#arrow-phil)"
              />
            </svg>
          </div>
        </div>

        {/* CTA */}
        <div className="flex flex-col items-center justify-center gap-6">
          <button className="bg-[#2D32AA] hover:bg-[#3d42cc] text-white font-barlow font-black text-xl md:text-2xl px-12 py-5 rounded-full uppercase tracking-wider transition-all hover:scale-105 shadow-[0_0_40px_rgba(45,50,170,0.6)] border border-white/10">
            JOIN LIVE COHORT
          </button>
          <button className="text-gray-500 font-barlow font-bold uppercase tracking-widest hover:text-white transition-colors text-sm md:text-base border-b border-transparent hover:border-white pb-1">
            OR JUST GET UPDATES
          </button>
        </div>
      </div>

      <style>{`
        .bg-noise {
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='1'/%3E%3C/svg%3E");
        }
        .perspective-1000 {
          perspective: 1000px;
        }
        .transform-style-3d {
          transform-style: preserve-3d;
        }
        .text-shadow-md {
          text-shadow: 0 4px 10px rgba(0,0,0,0.5);
        }
        .impact-word {
          position: relative;
          display: inline-flex;
          align-items: center;
          margin: 0 0.08em;
          will-change: transform, opacity, filter;
        }
        .impact-core {
          position: relative;
          z-index: 2;
          will-change: transform;
        }
        .impact-aura {
          position: absolute;
          left: 0;
          right: 0;
          bottom: 0.16em;
          height: 0.14em;
          border-radius: 999px;
          z-index: 1;
          pointer-events: none;
        }
        .impact-word-clarity .impact-aura {
          background: rgba(255, 255, 255, 0.65);
        }
        .impact-core-reps {
          color: #0b0b0d;
          background: #ffe070;
          border: 3px solid #0b0b0d;
          border-radius: 0.16em;
          padding: 0.05em 0.2em;
          box-shadow: 0 8px 0 #0b0b0d;
          transform: rotate(-2deg);
        }
        .impact-word-reps .impact-aura {
          background: rgba(255, 224, 112, 0.85);
        }
        .impact-core-receipts {
          background: linear-gradient(90deg, #c89bff, #6c3bff 45%, #7cd4fd);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          color: transparent;
          text-shadow: 0 0 24px rgba(108, 59, 255, 0.35);
          animation: receipts-glow 2.2s ease-in-out infinite;
        }
        .impact-word-receipts .impact-aura {
          background: rgba(108, 59, 255, 0.8);
        }
        @keyframes receipts-glow {
          0%, 100% { filter: drop-shadow(0 0 0 rgba(108, 59, 255, 0)); }
          50% { filter: drop-shadow(0 0 18px rgba(108, 59, 255, 0.4)); }
        }
      `}</style>
    </section>
  );
}
