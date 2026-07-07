export default function Footer() {
  return (
    <footer className="w-full bg-[#050506] pt-24 pb-12 text-[#F1F1F1] border-t border-white/10">
      <div className="w-full max-w-[1440px] mx-auto px-6 md:px-10 grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
        {/* Brand */}
        <div
          data-footer-col
          className="flex flex-col items-start col-span-1 md:col-span-1"
        >
          <div className="flex flex-col leading-[0.8] font-barlow font-black tracking-wide select-none mb-6">
            <span className="text-3xl uppercase block">Skill</span>
            <span className="text-3xl uppercase block text-[#FF0055]">
              Shrek
            </span>
          </div>
          <p className="font-inter text-xs text-gray-500 leading-relaxed max-w-[200px]">
            We kill tutorial hell. Hard skills for engineers who want to ship
            products, not just watch videos.
          </p>
        </div>

        {/* Platform */}
        <div data-footer-col className="flex flex-col gap-4">
          <h4 className="font-barlow font-bold text-sm uppercase tracking-widest text-white mb-2">
            Platform
          </h4>
          <a
            href="#"
            className="font-inter text-xs text-gray-400 hover:text-white transition-colors uppercase tracking-wider"
          >
            Curriculum
          </a>
          <a
            href="#"
            className="font-inter text-xs text-gray-400 hover:text-white transition-colors uppercase tracking-wider"
          >
            Instructors
          </a>
          <a
            href="#"
            className="font-inter text-xs text-gray-400 hover:text-white transition-colors uppercase tracking-wider"
          >
            Pricing
          </a>
          <a
            href="#"
            className="font-inter text-xs text-gray-400 hover:text-white transition-colors uppercase tracking-wider"
          >
            Login
          </a>
        </div>

        {/* Resources */}
        <div data-footer-col className="flex flex-col gap-4">
          <h4 className="font-barlow font-bold text-sm uppercase tracking-widest text-white mb-2">
            Resources
          </h4>
          <a
            href="#"
            className="font-inter text-xs text-gray-400 hover:text-white transition-colors uppercase tracking-wider"
          >
            Blog
          </a>
          <a
            href="#"
            className="font-inter text-xs text-gray-400 hover:text-white transition-colors uppercase tracking-wider"
          >
            Manifesto
          </a>
          <a
            href="#"
            className="font-inter text-xs text-gray-400 hover:text-white transition-colors uppercase tracking-wider"
          >
            Community
          </a>
          <a
            href="#"
            className="font-inter text-xs text-gray-400 hover:text-white transition-colors uppercase tracking-wider"
          >
            FAQ
          </a>
        </div>

        {/* Connect */}
        <div data-footer-col className="flex flex-col gap-4">
          <h4 className="font-barlow font-bold text-sm uppercase tracking-widest text-white mb-2">
            Connect
          </h4>
          <a
            href="#"
            className="font-inter text-xs text-gray-400 hover:text-[#00FF94] transition-colors uppercase tracking-wider flex items-center gap-2"
          >
            Twitter{" "}
            <span className="text-[8px]">↗</span>
          </a>
          <a
            href="#"
            className="font-inter text-xs text-gray-400 hover:text-[#00FF94] transition-colors uppercase tracking-wider flex items-center gap-2"
          >
            YouTube{" "}
            <span className="text-[8px]">↗</span>
          </a>
          <a
            href="#"
            className="font-inter text-xs text-gray-400 hover:text-[#00FF94] transition-colors uppercase tracking-wider flex items-center gap-2"
          >
            LinkedIn{" "}
            <span className="text-[8px]">↗</span>
          </a>
          <a
            href="#"
            className="font-inter text-xs text-gray-400 hover:text-[#00FF94] transition-colors uppercase tracking-wider flex items-center gap-2"
          >
            GitHub{" "}
            <span className="text-[8px]">↗</span>
          </a>
        </div>
      </div>

      {/* Bottom */}
      <div
        data-footer-bottom
        className="w-full max-w-[1440px] mx-auto px-6 md:px-10 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 opacity-50"
      >
        <p className="font-inter text-[10px] text-gray-500 tracking-widest uppercase">
          © 2024 Skill Shrek Inc. All rights reserved.
        </p>
        <div className="flex gap-6">
          <a
            href="#"
            className="font-inter text-[10px] text-gray-500 hover:text-white transition-colors uppercase tracking-widest"
          >
            Privacy
          </a>
          <a
            href="#"
            className="font-inter text-[10px] text-gray-500 hover:text-white transition-colors uppercase tracking-widest"
          >
            Terms
          </a>
        </div>
      </div>
    </footer>
  );
}
