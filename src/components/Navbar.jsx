export default function Navbar() {
  return (
    <nav className="absolute top-0 left-0 w-full z-50 py-6 md:py-8 flex justify-center text-[#F1F1F1]">
      <div className="w-full max-w-[1440px] mx-auto px-6 md:px-10 flex justify-between items-start md:items-center">
        <div className="flex flex-col leading-[0.8] font-barlow font-black tracking-wide select-none transform origin-top-left cursor-pointer">
          <span className="text-2xl md:text-3xl uppercase block">Skill</span>
          <span className="text-2xl md:text-3xl uppercase block">Shrek</span>
        </div>
        <div className="hidden md:flex items-center gap-10 font-inter font-bold text-[11px] tracking-[0.15em] uppercase">
          <a
            href="#problem"
            className="hover:text-[#C89BFF] transition-colors"
          >
            The Trap
          </a>
          <a
            href="#instructors"
            className="hover:text-[#C89BFF] transition-colors"
          >
            Instructors
          </a>
          <button className="bg-[#2D32AA] hover:bg-[#3d42cc] text-white text-[11px] font-bold tracking-[0.1em] px-8 py-3 rounded-full transition-all duration-300 transform hover:scale-105 active:scale-95 shadow-[0_0_15px_rgba(45,50,170,0.4)]">
            GET UPDATES
          </button>
        </div>
        <div className="md:hidden mt-1">
          <div className="space-y-1.5 cursor-pointer">
            <div className="w-6 h-0.5 bg-white"></div>
            <div className="w-6 h-0.5 bg-white"></div>
            <div className="w-6 h-0.5 bg-white"></div>
          </div>
        </div>
      </div>
    </nav>
  );
}
