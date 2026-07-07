import { useEffect, useRef } from "react";
import gsap from "gsap";

function EyeSvg() {
  return (
    <div className="w-full h-full flex justify-center items-end relative pb-2">
      <div className="w-[48%] h-[140%] relative z-10 transform -rotate-[6deg] origin-bottom-right translate-x-1">
        <svg viewBox="0 0 100 150" className="w-full h-full overflow-visible">
          <g className="origin-center" style={{ animation: "eyeBlink 4s infinite cubic-bezier(0.11, 0, 0.5, 0)", transformOrigin: "center 75px" }}>
            <ellipse cx="50" cy="75" rx="48" ry="70" fill="#F1F1F1" stroke="none" />
            <g style={{ animation: "eyeTrack 5s infinite ease-in-out" }}>
              <circle cx="35" cy="90" r="22" fill="#0B0B0D" />
              <circle cx="45" cy="82" r="6" fill="white" />
            </g>
          </g>
        </svg>
      </div>
      <div className="w-[48%] h-[140%] relative z-0 transform rotate-[8deg] origin-bottom-left -translate-x-1">
        <svg viewBox="0 0 100 150" className="w-full h-full overflow-visible">
          <g className="origin-center" style={{ animation: "eyeBlink 4s infinite cubic-bezier(0.11, 0, 0.5, 0)", transformOrigin: "center 75px", animationDelay: "0.15s" }}>
            <ellipse cx="50" cy="75" rx="48" ry="70" fill="#F1F1F1" stroke="none" />
            <g style={{ animation: "eyeTrack 5s infinite ease-in-out" }}>
              <circle cx="35" cy="90" r="22" fill="#0B0B0D" />
              <circle cx="45" cy="82" r="6" fill="white" />
            </g>
          </g>
        </svg>
      </div>
    </div>
  );
}

function SvgWrap({ children, className = "" }) {
  return (
    <svg width="100%" height="100%" viewBox="0 0 50 50" className={`overflow-visible ${className}`}>
      {children}
    </svg>
  );
}

function EyeWhite() {
  return <ellipse cx="25" cy="25" rx="15" ry="19" fill="white" stroke="black" strokeWidth="2.5" />;
}

function Pupil({ cx = "25", cy = "25" }) {
  return (
    <g>
      <circle cx={cx} cy={cy} r="6.5" fill="black" />
      <circle cx={Number(cx) + 2} cy={Number(cy) - 2} r="2" fill="white" />
    </g>
  );
}

function EmojiFace({ type }) {
  const boxShadow = "0 15px 30px rgba(0,0,0,0.4)";

  if (type === "pink") {
    return (
      <div className="relative w-[120px] h-[75px] md:w-[190px] md:h-[120px] bg-[#FF0055] rounded-xl border-[4px] border-black flex items-center justify-center transform rotate-[6deg]" style={{ boxShadow }}>
        <div className="absolute -top-5 -right-4 md:-top-9 md:-right-7 w-9 h-9 md:w-16 md:h-16 z-20 transform rotate-[15deg]">
          <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-md">
            <path d="M15,60 Q15,15 50,15 Q85,15 85,60 Q85,85 60,85 L25,95 L30,80 Q15,80 15,60" fill="#2D32AA" stroke="white" strokeWidth="4" />
            <text x="50" y="68" fontSize="50" fill="white" textAnchor="middle" fontFamily="Arial" fontWeight="900">?</text>
          </svg>
        </div>
        <div className="flex gap-2 w-[60%] h-[50%] animate-blink-slow mt-2">
          <SvgWrap><EyeWhite /><Pupil cx="20" cy="20" /><path d="M10 12 Q25 5 40 12" fill="none" stroke="black" strokeWidth="2.5" /></SvgWrap>
          <SvgWrap><EyeWhite /><Pupil cx="20" cy="20" /><path d="M10 12 Q25 5 40 12" fill="none" stroke="black" strokeWidth="2.5" /></SvgWrap>
        </div>
      </div>
    );
  }

  if (type === "yellow") {
    return (
      <div className="relative w-[135px] h-[95px] md:w-[215px] md:h-[155px] bg-[#FFE070] rounded-xl border-[4px] border-black flex flex-col items-center justify-center transform -rotate-[5deg]" style={{ boxShadow }}>
        <div className="absolute -top-3 -left-2 bg-[#FF0000] text-white text-[8px] md:text-[11px] px-2 py-1 rounded-md font-barlow font-bold border-2 border-white/40 flex items-center gap-1.5 shadow-sm z-20">
          <div className="w-1.5 h-1.5 md:w-2 md:h-2 bg-white rounded-full animate-pulse" />
          LIVE
        </div>
        <div className="absolute -top-4 -right-3 w-9 h-9 md:w-14 md:h-14 transform -rotate-12 z-20">
          <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-md">
            <path d="M10,50 Q10,10 50,10 Q90,10 90,50 Q90,90 50,90 L20,95 L25,80 Q10,80 10,50" fill="#2D32AA" stroke="white" strokeWidth="4" />
            <circle cx="30" cy="50" r="6" fill="white" />
            <circle cx="50" cy="50" r="6" fill="white" />
            <circle cx="70" cy="50" r="6" fill="white" />
          </svg>
        </div>
        <div className="flex gap-2 w-[50%] h-[40%] mb-2 animate-blink">
          <SvgWrap><EyeWhite /><Pupil cx="25" cy="25" /></SvgWrap>
          <SvgWrap><EyeWhite /><Pupil cx="25" cy="25" /></SvgWrap>
        </div>
        <div className="bg-[#FFC0CB] px-2 py-1 border-[2px] border-black rounded text-[8px] md:text-[10px] font-barlow font-bold tracking-widest text-black uppercase">
          INSTRUCTOR
        </div>
      </div>
    );
  }

  if (type === "lightPink") {
    return (
      <div className="relative w-[95px] h-[65px] md:w-[145px] md:h-[100px] bg-[#FFB6C1] rounded-xl border-[4px] border-black flex items-center justify-center transform -rotate-[4deg] z-30" style={{ boxShadow }}>
        <div className="flex gap-2 w-[60%] h-[55%] animate-blink-slow">
          <SvgWrap><EyeWhite /><Pupil cx="25" cy="28" /><path d="M8 20 Q25 28 42 20" fill="none" stroke="black" strokeWidth="2.5" /></SvgWrap>
          <SvgWrap><EyeWhite /><Pupil cx="25" cy="28" /><path d="M8 20 Q25 28 42 20" fill="none" stroke="black" strokeWidth="2.5" /></SvgWrap>
        </div>
      </div>
    );
  }

  if (type === "blue") {
    return (
      <div className="relative w-[110px] h-[75px] md:w-[170px] md:h-[120px] bg-[#7CD4FD] rounded-xl border-[4px] border-black flex items-center justify-center transform rotate-[6deg]" style={{ boxShadow }}>
        <div className="flex gap-2 w-[60%] h-[50%] animate-blink">
          <SvgWrap><EyeWhite /><Pupil cx="28" cy="25" /><path d="M10 15 Q25 8 40 15" fill="none" stroke="black" strokeWidth="2.5" /></SvgWrap>
          <SvgWrap><EyeWhite /><Pupil cx="28" cy="25" /><path d="M10 15 Q25 8 40 15" fill="none" stroke="black" strokeWidth="2.5" /></SvgWrap>
        </div>
      </div>
    );
  }

  return null;
}

function ScrollIndicator() {
  return (
    <div className="flex flex-col items-center gap-0 opacity-60 animate-scroll">
      <div className="w-[1px] h-10 md:h-16 bg-[#F1F1F1]" />
      <svg width="12" height="8" viewBox="0 0 12 8" fill="none" className="-mt-[1px]">
        <path d="M1 1L6 6L11 1" stroke="#F1F1F1" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
  );
}

export default function Hero() {
  const sectionRef = useRef(null);
  const emojiRefs = useRef([]);
  const textRef = useRef(null);

  useEffect(() => {
    const onScroll = () => {
      const scrollY = window.scrollY;
      emojiRefs.current.forEach((el, i) => {
        if (!el) return;
        const factor = (i + 1) * 0.05;
        const dir = i % 2 === 0 ? -1 : 1;
        gsap.to(el, {
          y: scrollY * factor * dir,
          rotation: scrollY * 0.005 * dir + (i % 2 === 0 ? 6 : -5),
          duration: 0.5,
          ease: "power1.out",
          overwrite: "auto",
        });
      });
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full min-h-screen flex flex-col items-center justify-center overflow-hidden bg-[#0B0B0D] pt-32 pb-20 perspective-1000"
    >
      <div className="relative z-20 mb-6 md:mb-12 text-center">
        <p className="font-barlow font-bold text-[#F1F1F1] tracking-[0.15em] text-xs md:text-sm uppercase bg-[#0B0B0D]/50 backdrop-blur-sm px-4 py-2 rounded-full border border-white/5">
          Hands-on courses on
        </p>
      </div>

      <div className="relative z-10 w-full max-w-[1440px] mx-auto px-6 md:px-10 flex flex-col items-center justify-center">
        <div ref={textRef} className="flex flex-col items-center w-full">
          <div className="flex flex-col items-center text-center font-barlow font-black uppercase leading-[0.85] tracking-tighter text-[#F1F1F1] select-none py-4">
            <h1 className="text-[clamp(50px,16vw,280px)] whitespace-nowrap px-4 py-1" style={{ WebkitTextStroke: "1px #F1F1F1" }}>
              SKILLS YOU
            </h1>
            <h1
              className="text-[clamp(50px,16vw,280px)] whitespace-nowrap text-gradient-purple px-4 py-1 relative z-10"
              style={{ WebkitTextStroke: "1px transparent" }}
            >
              SHOULD HAVE
            </h1>
            <h1 className="text-[clamp(50px,16vw,280px)] whitespace-nowrap px-4 py-1" style={{ WebkitTextStroke: "1px #F1F1F1" }}>
              LEARNED IN
            </h1>
            <div className="flex items-baseline justify-center px-4 py-1 relative w-full">
              <h1 className="text-[clamp(50px,16vw,280px)] whitespace-nowrap" style={{ WebkitTextStroke: "1px #F1F1F1" }}>
                SCH
              </h1>
              <div className="relative w-[15vw] max-w-[300px] h-[4em] md:h-[7em] self-end mb-[0.1em] z-20 mx-4 md:mx-5 transform translate-y-[10%]">
                <EyeSvg />
              </div>
              <h1 className="text-[clamp(50px,16vw,280px)] whitespace-nowrap" style={{ WebkitTextStroke: "1px #F1F1F1" }}>
                L
              </h1>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute inset-0 w-full h-full pointer-events-none z-30">
        <div ref={(el) => { emojiRefs.current[0] = el; }} className="absolute top-[42%] right-[5%] md:right-[15%] lg:right-[18%]">
          <EmojiFace type="pink" />
        </div>
        <div ref={(el) => { emojiRefs.current[1] = el; }} className="absolute top-[20%] left-[0%] md:left-[2%] lg:left-[5%]">
          <EmojiFace type="yellow" />
        </div>
        <div ref={(el) => { emojiRefs.current[2] = el; }} className="absolute top-[5%] right-[2%] md:right-[6%] lg:right-[10%]">
          <EmojiFace type="lightPink" />
        </div>
        <div ref={(el) => { emojiRefs.current[3] = el; }} className="absolute bottom-[2%] right-[1%] md:right-[3%] lg:right-[5%]">
          <EmojiFace type="blue" />
        </div>
      </div>

      <div className="mt-12 md:mt-24 flex flex-col items-center gap-6 z-40">
        <p className="font-barlow font-bold text-[#F1F1F1] tracking-[0.15em] text-xs md:text-sm uppercase opacity-90">
          In small cohorts
        </p>
        <div className="cursor-pointer hover:opacity-100 transition-opacity">
          <ScrollIndicator />
        </div>
      </div>

      <style>{`
        .perspective-1000 { perspective: 1000px; }
        @keyframes eyeBlink {
          0%, 48%, 52%, 100% { transform: scaleY(1); }
          50% { transform: scaleY(0.05); }
        }
        @keyframes eyeTrack {
          0%, 100% { transform: translate(0, 0); }
          25% { transform: translate(-8px, 6px); }
          50% { transform: translate(-12px, 0px); }
          75% { transform: translate(-8px, -6px); }
        }
      `}</style>
    </section>
  );
}