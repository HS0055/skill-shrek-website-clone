export default function FoundingMembers() {
  const benefits = [
    "Direct Slack channel with the course creators and senior mentors",
    "Grandfathered pricing: Pay once, get all future cohorts for free",
    "Priority code reviews on all your capstone projects",
    "Exclusive 'Founding Member' badge on your profile and certificates",
    "Monthly closed-door workshops on career negotiation and salary",
  ];

  return (
    <section
      id="instructors"
      className="relative w-full bg-[#0B0B0D] py-24 md:py-32 overflow-hidden flex flex-col items-center justify-start min-h-[120vh] md:min-h-[140vh]"
    >
      {/* Background "BUILD TOGETHER" text */}
      <div className="absolute top-24 md:top-32 left-0 w-full z-0 select-none opacity-100">
        <div className="w-full max-w-[1440px] mx-auto px-6 md:px-10 flex flex-col items-center justify-start leading-[0.85]">
          <h1
            data-inst-bg-line
            className="font-barlow font-black text-[clamp(68px,16vw,230px)] text-[#1A1A1A] text-center uppercase whitespace-nowrap"
          >
            BUILD
          </h1>
          <h1
            data-inst-bg-line
            className="font-barlow font-black text-[clamp(68px,16vw,230px)] text-[#1A1A1A] text-center uppercase whitespace-nowrap -mt-2 md:-mt-6"
          >
            TOGETHER
          </h1>
        </div>
      </div>

      {/* Main card */}
      <div className="w-full max-w-[1440px] mx-auto px-6 md:px-10 relative z-10 flex flex-col items-center">
        <div
          data-inst-card
          className="relative w-full max-w-[700px] bg-[#1A1A1A]/95 backdrop-blur-xl rounded-2xl border border-white/10 p-6 sm:p-8 md:p-12 shadow-[0_50px_100px_rgba(0,0,0,0.9)] z-30 mt-[32vh] md:mt-[45vh]"
        >
          {/* MEMBERS heading */}
          <div className="absolute -top-14 md:-top-20 left-0 right-0 px-3 pointer-events-none z-20">
            <h2
              className="font-barlow font-black text-[clamp(42px,9vw,96px)] text-transparent tracking-tighter opacity-60 text-left whitespace-nowrap overflow-hidden"
              style={{ WebkitTextStroke: "2px #444" }}
            >
              MEMBERS
            </h2>
          </div>

          {/* 50 slots sticker */}
          <div
            data-inst-sticker
            className="absolute -top-6 -right-6 md:-right-10 bg-[#EBE0C8] text-black px-4 py-2 md:px-6 md:py-3 transform rotate-[6deg] shadow-xl z-40 flex items-baseline gap-2 border border-black/10 group hover:rotate-0 transition-transform duration-300"
          >
            <span className="font-barlow font-black text-3xl md:text-4xl">
              50
            </span>
            <span className="font-hand font-bold text-xl md:text-2xl lowercase">
              slots
            </span>
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-16 h-6 bg-white/30 transform -rotate-2 backdrop-blur-sm" />
          </div>

          {/* Heading */}
          <div className="mb-8">
            <h3
              data-inst-heading
              className="font-anton text-4xl md:text-5xl text-white uppercase mb-4 tracking-wide"
            >
              Founding Member Access
            </h3>
            <div className="flex gap-3 flex-wrap">
              <span className="bg-[#2D2D50] text-[#7C7CFD] px-4 py-1 rounded-full text-[10px] md:text-xs font-bold uppercase tracking-widest border border-[#7C7CFD]/30">
                Lifetime Access
              </span>
              <span className="bg-[#2D2D50] text-[#7C7CFD] px-4 py-1 rounded-full text-[10px] md:text-xs font-bold uppercase tracking-widest border border-[#7C7CFD]/30">
                VIP Support
              </span>
            </div>
          </div>

          {/* Description */}
          <div className="font-inter text-gray-400 text-xs md:text-sm leading-relaxed space-y-4 mb-8">
            <p>
              We are opening the doors for a small batch of founding members
              who want more than just a course. This is your chance to shape
              the product, get direct access to our engineering team, and lock
              in lifetime benefits before we scale to the masses.
            </p>
            <p>
              You aren't just a student number to us. You are a co-builder.
              Your feedback will directly influence the curriculum, the
              platform features, and the community roadmap.
            </p>

            {/* Benefits list */}
            <ul data-inst-benefits className="space-y-2 mt-6">
              {benefits.map((benefit, i) => (
                <li
                  key={i}
                  data-inst-benefit
                  className="flex items-start gap-2"
                >
                  <span className="text-gray-500 mt-1.5 text-[8px]">●</span>
                  <span className="text-gray-300">{benefit}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Icons grid */}
          <div
            data-inst-icons
            className="grid grid-cols-3 gap-4 mb-10"
          >
            {/* Icon 1: Exclusive Merch */}
            <div
              data-inst-icon
              className="bg-[#262626] rounded-xl p-4 flex flex-col items-center justify-center relative border border-white/5 h-28 shadow-inner group cursor-pointer hover:bg-[#333] transition-colors"
            >
              <div className="bg-black border border-white/20 text-white text-[9px] font-bold px-2 py-0.5 rounded-sm transform -rotate-3 mb-2 shadow-lg z-10 group-hover:rotate-0 transition-transform">
                EXCLUSIVE MERCH
              </div>
              <div className="transform group-hover:scale-110 transition-transform duration-300">
                <svg
                  width="40"
                  height="40"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="white"
                  strokeWidth="1.5"
                >
                  <path d="M20.38 3.46L16 2l-4 1.6L8 2 3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z" />
                </svg>
              </div>
            </div>

            {/* Icon 2: Community */}
            <div
              data-inst-icon
              className="bg-[#262626] rounded-xl p-4 flex items-center justify-center border border-white/5 h-28 shadow-inner group cursor-pointer hover:bg-[#333] transition-colors"
            >
              <div className="transform group-hover:scale-110 transition-transform duration-300">
                <svg
                  width="40"
                  height="40"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="white"
                  strokeWidth="1.5"
                >
                  <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                  <circle cx="9" cy="7" r="4" />
                  <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                  <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                </svg>
              </div>
            </div>

            {/* Icon 3: Gift */}
            <div
              data-inst-icon
              className="bg-[#262626] rounded-xl p-4 flex items-center justify-center border border-white/5 h-28 shadow-inner group cursor-pointer hover:bg-[#333] transition-colors"
            >
              <div className="flex flex-col items-center">
                <div className="transform group-hover:scale-110 transition-transform duration-300">
                  <svg
                    width="32"
                    height="32"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="white"
                    strokeWidth="1.5"
                  >
                    <polyline points="20 12 20 22 4 22 4 12" />
                    <rect x="2" y="7" width="20" height="5" />
                    <line x1="12" y1="22" x2="12" y2="7" />
                    <path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z" />
                    <path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z" />
                  </svg>
                </div>
                <span className="text-white text-[8px] font-bold uppercase tracking-wider mt-1">
                  Gift a Membership?
                </span>
              </div>
            </div>
          </div>

          {/* CTA */}
          <div
            data-inst-action
            className="flex justify-between items-center group"
          >
            <h4 className="font-barlow font-black text-3xl md:text-4xl text-white uppercase">
              Secure Spot
            </h4>
            <div className="relative shrink-0">
              <button className="bg-[#2D32AA] hover:bg-[#3d42cc] text-white font-black font-barlow text-sm md:text-base px-6 py-3 rounded-full uppercase tracking-wider transition-all hover:scale-105 shadow-[0_0_20px_rgba(45,50,170,0.5)]">
                Join Now
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
