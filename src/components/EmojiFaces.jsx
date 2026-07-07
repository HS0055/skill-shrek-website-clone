function SvgWrapper({ children, className = "" }) {
  return (
    <svg
      width="100%"
      height="100%"
      viewBox="0 0 50 50"
      className={`overflow-visible ${className}`}
    >
      {children}
    </svg>
  );
}

function EyeShape() {
  return (
    <ellipse cx="25" cy="25" rx="15" ry="19" fill="white" stroke="black" strokeWidth="2.5" />
  );
}

function Pupil({ cx = "25", cy = "25" }) {
  return (
    <g>
      <circle cx={cx} cy={cy} r="6.5" fill="black" />
      <circle cx={Number(cx) + 2} cy={Number(cy) - 2} r="2" fill="white" />
    </g>
  );
}

export default function EmojiCard({ type }) {
  const boxShadow = "0 15px 30px rgba(0,0,0,0.4)";

  if (type === "pink") {
    return (
      <div
        className="relative w-[120px] h-[75px] md:w-[190px] md:h-[120px] bg-[#FF0055] rounded-xl border-[4px] border-black flex items-center justify-center transform rotate-[6deg]"
        style={{ boxShadow }}
      >
        <div className="absolute -top-5 -right-4 md:-top-9 md:-right-7 w-9 h-9 md:w-16 md:h-16 z-20 transform rotate-[15deg]">
          <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-md">
            <path
              d="M15,60 Q15,15 50,15 Q85,15 85,60 Q85,85 60,85 L25,95 L30,80 Q15,80 15,60"
              fill="#2D32AA"
              stroke="white"
              strokeWidth="4"
            />
            <text
              x="50"
              y="68"
              fontSize="50"
              fill="white"
              textAnchor="middle"
              fontFamily="Arial"
              fontWeight="900"
            >
              ?
            </text>
          </svg>
        </div>
        <div className="flex gap-2 w-[60%] h-[50%] animate-blink-slow mt-2">
          <SvgWrapper>
            <EyeShape />
            <Pupil cx="20" cy="20" />
            <path d="M10 12 Q25 5 40 12" fill="none" stroke="black" strokeWidth="2.5" />
          </SvgWrapper>
          <SvgWrapper>
            <EyeShape />
            <Pupil cx="20" cy="20" />
            <path d="M10 12 Q25 5 40 12" fill="none" stroke="black" strokeWidth="2.5" />
          </SvgWrapper>
        </div>
      </div>
    );
  }

  if (type === "yellow") {
    return (
      <div
        className="relative w-[135px] h-[95px] md:w-[215px] md:h-[155px] bg-[#FFE070] rounded-xl border-[4px] border-black flex flex-col items-center justify-center transform -rotate-[5deg]"
        style={{ boxShadow }}
      >
        <div className="absolute -top-3 -left-2 bg-[#FF0000] text-white text-[8px] md:text-[11px] px-2 py-1 rounded-md font-barlow font-bold border-2 border-white/40 flex items-center gap-1.5 shadow-sm z-20">
          <div className="w-1.5 h-1.5 md:w-2 md:h-2 bg-white rounded-full animate-pulse" />
          LIVE
        </div>
        <div className="absolute -top-4 -right-3 w-9 h-9 md:w-14 md:h-14 transform -rotate-12 z-20">
          <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-md">
            <path
              d="M10,50 Q10,10 50,10 Q90,10 90,50 Q90,90 50,90 L20,95 L25,80 Q10,80 10,50"
              fill="#2D32AA"
              stroke="white"
              strokeWidth="4"
            />
            <circle cx="30" cy="50" r="6" fill="white" />
            <circle cx="50" cy="50" r="6" fill="white" />
            <circle cx="70" cy="50" r="6" fill="white" />
          </svg>
        </div>
        <div className="flex gap-2 w-[50%] h-[40%] mb-2 animate-blink">
          <SvgWrapper>
            <EyeShape />
            <Pupil cx="25" cy="25" />
          </SvgWrapper>
          <SvgWrapper>
            <EyeShape />
            <Pupil cx="25" cy="25" />
          </SvgWrapper>
        </div>
        <div className="bg-[#FFC0CB] px-2 py-1 border-[2px] border-black rounded text-[8px] md:text-[10px] font-barlow font-bold tracking-widest text-black uppercase">
          INSTRUCTOR
        </div>
      </div>
    );
  }

  if (type === "lightPink") {
    return (
      <div
        className="relative w-[95px] h-[65px] md:w-[145px] md:h-[100px] bg-[#FFB6C1] rounded-xl border-[4px] border-black flex items-center justify-center transform -rotate-[4deg] z-30"
        style={{ boxShadow }}
      >
        <div className="flex gap-2 w-[60%] h-[55%] animate-blink-slow">
          <SvgWrapper>
            <EyeShape />
            <Pupil cx="25" cy="28" />
            <path d="M8 20 Q25 28 42 20" fill="none" stroke="black" strokeWidth="2.5" />
          </SvgWrapper>
          <SvgWrapper>
            <EyeShape />
            <Pupil cx="25" cy="28" />
            <path d="M8 20 Q25 28 42 20" fill="none" stroke="black" strokeWidth="2.5" />
          </SvgWrapper>
        </div>
      </div>
    );
  }

  if (type === "blue") {
    return (
      <div
        className="relative w-[110px] h-[75px] md:w-[170px] md:h-[120px] bg-[#7CD4FD] rounded-xl border-[4px] border-black flex items-center justify-center transform rotate-[6deg]"
        style={{ boxShadow }}
      >
        <div className="flex gap-2 w-[60%] h-[50%] animate-blink">
          <SvgWrapper>
            <EyeShape />
            <Pupil cx="28" cy="25" />
            <path d="M10 15 Q25 8 40 15" fill="none" stroke="black" strokeWidth="2.5" />
          </SvgWrapper>
          <SvgWrapper>
            <EyeShape />
            <Pupil cx="28" cy="25" />
            <path d="M10 15 Q25 8 40 15" fill="none" stroke="black" strokeWidth="2.5" />
          </SvgWrapper>
        </div>
      </div>
    );
  }

  return null;
}
