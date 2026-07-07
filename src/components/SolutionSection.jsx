export default function SolutionSection() {
  const globalGridData = [
    { bg: "#FFB6C1" }, { bg: "#FFE070" }, { bg: "#7CD4FD" },
    { bg: "#C89BFF" }, { bg: "#FFB6C1" }, { bg: "#7CD4FD" },
    { bg: "#FFE070" }, { bg: "#C89BFF" }, { bg: "#FFB6C1" },
  ];

  return (
    <section className="w-full bg-[#0B0B0D] py-24 md:py-40 relative overflow-hidden border-t border-white/5">
      <div className="w-full max-w-[1440px] mx-auto px-6 md:px-10 relative z-10">
        {/* Header */}
        <div className="mb-20 md:mb-28 text-center flex flex-col items-center">
          <div
            data-sol-badge
            className="inline-block bg-[#00FF94] text-black font-barlow font-bold text-sm tracking-[0.2em] px-4 py-1 uppercase mb-8 transform -rotate-1 shadow-[0_0_20px_rgba(0,255,148,0.4)]"
          >
            The Solution
          </div>
          <h2
            data-sol-headline
            className="font-barlow font-black text-6xl md:text-9xl uppercase text-white leading-[0.8] tracking-tighter"
          >
            SCHOOL MISSED IT. <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-500 to-white">
              WE TEACH IT LIVE.
            </span>
          </h2>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:grid-rows-[340px_340px]">
          {/* Pink Card - LEARN REAL-LIFE SKILLS (spans 2 rows) */}
          <div
            data-sol-card
            className="lg:row-span-2 bg-[#FFC0CB] rounded-[2.5rem] p-8 relative overflow-hidden group transition-all duration-700 hover:shadow-[0_0_50px_rgba(255,192,203,0.2)] border-4 border-black/5 flex flex-col justify-between transform"
          >
            <div className="relative z-20 pointer-events-none">
              <h3 className="font-barlow font-black text-6xl md:text-7xl text-[#1A1A1A] leading-[0.85] mb-4 tracking-tighter mix-blend-multiply">
                LEARN
                <br />
                REAL-LIFE
                <br />
                SKILLS
              </h3>
              <p className="font-inter text-[#1A1A1A] text-xs font-bold uppercase tracking-widest max-w-[180px] leading-relaxed opacity-80">
                No passive lectures. <br />
                Practice in live cohorts.
              </p>
            </div>
            <div className="relative z-20">
              <div className="bg-black/10 backdrop-blur-md border border-black/10 text-black px-6 py-3 rounded-full text-xs font-bold uppercase tracking-widest w-max">
                Hands-On Every Week
              </div>
            </div>
            {/* Eyes SVG */}
            <div className="absolute bottom-[-10%] right-[-10%] w-[300px] h-[300px] pointer-events-none transform rotate-[-15deg] group-hover:rotate-0 transition-transform duration-700">
              <svg viewBox="0 0 200 150" className="w-full h-full">
                <g transform="translate(50, 75)">
                  <ellipse cx="0" cy="0" rx="45" ry="55" fill="white" stroke="black" strokeWidth="4" />
                  <circle cx="15" cy="15" r="15" fill="black" className="group-hover:translate-x-[-10px] transition-transform duration-500" />
                  <circle cx="20" cy="10" r="5" fill="white" className="group-hover:translate-x-[-10px] transition-transform duration-500" />
                </g>
                <g transform="translate(140, 60)">
                  <ellipse cx="0" cy="0" rx="45" ry="55" fill="white" stroke="black" strokeWidth="4" />
                  <circle cx="15" cy="15" r="15" fill="black" className="group-hover:translate-x-[-10px] transition-transform duration-500" />
                  <circle cx="20" cy="10" r="5" fill="white" className="group-hover:translate-x-[-10px] transition-transform duration-500" />
                </g>
              </svg>
            </div>
          </div>

          {/* WE BUILD LIFE SKILLS (spans 2 cols) */}
          <div
            data-sol-card
            data-sol-title
            className="lg:col-span-2 flex items-center justify-center p-6 text-center relative group transform transition-all duration-700"
          >
            <h2 className="font-barlow font-black text-5xl sm:text-6xl md:text-8xl lg:text-9xl text-white uppercase leading-[0.8] tracking-tighter drop-shadow-2xl group-hover:scale-105 transition-transform duration-500">
              <span data-sol-title-word className="inline-block">WE</span>{" "}
              <span data-sol-title-word className="inline-block">BUILD</span>{" "}
              <br />
              <span
                data-sol-title-word
                className="font-barlow font-black text-transparent inline-block"
                style={{ WebkitTextStroke: "2px #00FF94" }}
              >
                LIFE
              </span>{" "}
              <br />
              <span
                data-sol-title-word
                className="bg-[#6C3BFF] text-white px-4 inline-block transform -rotate-2"
              >
                SKILLS
              </span>
            </h2>
          </div>

          {/* White Card - The new standard for growth */}
          <div
            data-sol-card
            className="bg-[#E6E6E6] rounded-[2.5rem] relative overflow-hidden group border-4 border-black transition-colors transform duration-700 flex flex-col items-center justify-center py-6 px-4"
          >
            <div
              className="absolute inset-0 opacity-[0.05] pointer-events-none"
              style={{
                backgroundImage:
                  'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noise%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noise)%22 opacity=%221%22/%3E%3C/svg%3E")',
              }}
            />
            <div className="relative z-10 flex flex-col items-center leading-[0.85] w-full">
              <h3 className="font-barlow font-black text-5xl lg:text-6xl text-black uppercase tracking-tight relative z-0">
                The new
              </h3>
              {/* Image with play button */}
              <div className="relative w-full h-20 lg:h-24 my-3 flex items-center justify-center z-10">
                <div className="absolute w-[160px] lg:w-[200px] h-[90px] lg:h-[110px] bg-[#7CD4FD] rotate-[-3deg] rounded-xl overflow-hidden border-[3px] border-black shadow-[4px_4px_0px_rgba(0,0,0,1)] group-hover:rotate-0 transition-transform duration-300 group-hover:scale-105">
                  <img
                    src="https://images.unsplash.com/photo-1556157382-97eda2d62296?q=80&w=400&auto=format&fit=crop"
                    alt="Skill workshop"
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                  />
                </div>
                {/* Play button */}
                <div className="absolute left-[15%] lg:left-[20%] -top-3 bg-[#FF5F56] text-white w-10 h-10 lg:w-12 lg:h-12 rounded-full border-[3px] border-black shadow-[2px_2px_0px_black] rotate-[-12deg] z-20 flex items-center justify-center group-hover:rotate-[-20deg] transition-transform">
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="transform -scale-x-100"
                  >
                    <path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z" />
                  </svg>
                  <span className="absolute text-[8px] font-black top-2.5 right-3 text-black">
                    ...
                  </span>
                </div>
                {/* REAL PROGRESS badge */}
                <div className="absolute right-[10%] lg:right-[15%] -bottom-1 bg-white px-2 py-1 lg:px-3 lg:py-1.5 rounded-lg border-[3px] border-black shadow-[3px_3px_0px_black] rotate-[6deg] z-20 group-hover:rotate-[12deg] transition-transform">
                  <div className="flex items-center gap-1.5">
                    <div className="w-1.5 h-1.5 lg:w-2 lg:h-2 rounded-full bg-[#00FF94] animate-pulse" />
                    <span className="font-bold text-[10px] lg:text-xs font-mono uppercase text-black tracking-tighter">
                      REAL PROGRESS
                    </span>
                  </div>
                </div>
              </div>
              <h3 className="font-barlow font-black text-5xl lg:text-6xl text-black uppercase tracking-tight relative z-20">
                standard
              </h3>
              <h3 className="font-barlow font-black text-5xl lg:text-6xl text-black uppercase tracking-tight relative z-20">
                for growth
              </h3>
            </div>
          </div>

          {/* Blue Mentor Card - Sarah Jenkins */}
          <div
            data-sol-card
            className="lg:col-span-2 bg-[#D0E3FF] rounded-[2.5rem] p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-8 md:gap-0 relative overflow-hidden group border-4 border-white/5 hover:border-white/20 transition-colors transform duration-700"
          >
            <div className="relative z-10 flex flex-col justify-center h-full max-w-full md:max-w-[70%]">
              {/* Mentor badge */}
              <div className="bg-[#A46745] rounded-full pl-2 pr-6 py-2 flex items-center gap-4 w-max mb-6 shadow-xl transform transition-transform group-hover:scale-105 origin-left">
                <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-white/30 relative">
                  <img
                    src="https://images.unsplash.com/photo-1531123897727-8f129e1688ce?q=80&w=200&auto=format&fit=crop"
                    alt="Mentor"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex flex-col leading-none text-white">
                  <span className="font-barlow font-bold uppercase text-sm">
                    Sarah Jenkins
                  </span>
                  <span className="font-inter text-[9px] opacity-80 uppercase tracking-wider">
                    Skill Mentor
                  </span>
                </div>
              </div>

              {/* Headline */}
              <h3 className="font-barlow font-black text-5xl md:text-6xl text-[#1A1A1A] uppercase leading-[0.85] tracking-tighter mix-blend-multiply">
                MENTOR
                <br />
                EYES ON
                <br />
                SKILLS
              </h3>
            </div>

            {/* EYE SVG */}
            <div className="relative w-[200px] h-[250px] shrink-0 mx-auto md:mx-0 overflow-hidden pointer-events-none">
              <svg
                viewBox="0 0 300 300"
                className="w-full h-full text-[#2D32AA] opacity-60"
              >
                <defs>
                  <radialGradient id="eyeGlow">
                    <stop offset="0%" stopColor="white" stopOpacity="0.8" />
                    <stop offset="100%" stopColor="white" stopOpacity="0" />
                  </radialGradient>
                </defs>
                <ellipse cx="100" cy="170" rx="50" ry="70" fill="white" stroke="black" strokeWidth="5" />
                <circle cx="115" cy="150" r="22" fill="black" />
                <circle cx="122" cy="142" r="7" fill="white" />
                <path d="M45,100 Q100,60 155,100" fill="none" stroke="black" strokeWidth="4" strokeLinecap="round" />

                <ellipse cx="200" cy="170" rx="50" ry="70" fill="white" stroke="black" strokeWidth="5" />
                <circle cx="215" cy="150" r="22" fill="black" />
                <circle cx="222" cy="142" r="7" fill="white" />
                <path d="M145,100 Q200,60 255,100" fill="none" stroke="black" strokeWidth="4" strokeLinecap="round" />
              </svg>
            </div>

            {/* Coin stickers */}
            <div className="absolute right-[5%] top-[10%] w-[100px] h-[100px] pointer-events-none opacity-30">
              <svg viewBox="0 0 100 100" className="w-full h-full animate-pulse">
                <circle cx="50" cy="50" r="40" fill="#FFE070" stroke="#D4A843" strokeWidth="3" />
                <circle cx="50" cy="50" r="25" fill="#FFD700" />
                <text x="50" y="58" textAnchor="middle" fontSize="20" fontWeight="bold" fill="#B8860B" fontFamily="serif">$</text>
              </svg>
            </div>
          </div>

          {/* Global Connect - 3x3 Grid */}
          <div
            data-sol-card
            className="bg-[#161616] rounded-[2.5rem] p-6 relative overflow-hidden border border-white/10 flex flex-col items-center justify-center"
          >
            <h3 className="font-barlow font-black text-3xl md:text-4xl text-white uppercase leading-[0.85] tracking-tight mb-4">
              GLOBAL
              <br />
              <span className="text-[#FFE070]">CONNECT</span>
            </h3>
            <div className="grid grid-cols-3 gap-1.5 w-full max-w-[200px] mx-auto">
              {globalGridData.map((cell, i) => (
                <div
                  key={i}
                  className="aspect-square rounded-md flex items-center justify-center"
                  style={{ backgroundColor: cell.bg }}
                >
                  <svg
                    width="60%"
                    height="60%"
                    viewBox="0 0 50 50"
                    className="overflow-visible"
                  >
                    <ellipse cx="25" cy="25" rx="15" ry="19" fill="white" stroke="black" strokeWidth="2" />
                    <circle cx="25" cy="25" r="6" fill="black" />
                  </svg>
                </div>
              ))}
            </div>
            <p className="font-inter text-[10px] text-gray-500 uppercase tracking-widest mt-4">
              {">"} 500+ MEMBERS
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
