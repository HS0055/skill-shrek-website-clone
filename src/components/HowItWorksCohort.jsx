import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const courses = [
  {
    title: "HOW TO THINK LIKE A PHILOSOPHER",
    rating: "4.7",
    count: "33",
    basedOn: "AN INTRODUCTION TO PHILOSOPHICAL THINKING",
    platform: "Udemy",
    instructor: "HAKUNO",
    image: "https://images.unsplash.com/photo-1505664194779-8beaceb93744?q=80&w=800&auto=format&fit=crop",
  },
  {
    title: "PHILOSOPHY FOR NORMAL PEOPLE",
    rating: "4.9",
    count: "19",
    basedOn: "AN INTRODUCTION TO PHILOSOPHICAL THINKING",
    platform: "Udemy",
    instructor: "SKYLAR",
    image: "https://images.unsplash.com/photo-1455390582262-044cdead277a?q=80&w=800&auto=format&fit=crop",
  },
  {
    title: "PHILOSOPHY IN ANCIENT GREECE",
    rating: "4.6",
    count: "12",
    basedOn: "CRASH COURSE PHILOSOPHY",
    platform: "YouTube",
    instructor: "ROOKIE",
    image: "https://images.unsplash.com/photo-1525127752301-99b0b6379811?q=80&w=800&auto=format&fit=crop",
  },
];

function InstructorBadge({ name }) {
  return (
    <div className="absolute -bottom-6 -left-6 z-30 flex flex-col items-center group-hover:scale-110 transition-transform duration-300">
      <div className="flex -space-x-1 relative z-10 filter drop-shadow-[0_4px_0_rgba(0,0,0,1)]">
        <div className="w-14 h-14 bg-white rounded-full border-[3px] border-black flex items-center justify-center relative">
          <div className="w-6 h-6 bg-black rounded-full absolute bottom-3 right-2" />
          <div className="w-2 h-2 bg-white rounded-full absolute bottom-5 right-3" />
        </div>
        <div className="w-14 h-14 bg-white rounded-full border-[3px] border-black flex items-center justify-center relative transform -rotate-6">
          <div className="w-6 h-6 bg-black rounded-full absolute bottom-3 left-2" />
          <div className="w-2 h-2 bg-white rounded-full absolute bottom-5 left-3" />
        </div>
      </div>
      <div className="bg-black border-2 border-white px-4 py-1 rounded-lg -mt-3 relative z-20 flex flex-col items-center shadow-[4px_4px_0_rgba(255,255,255,0.2)] min-w-[90px] transform -rotate-2">
        <span className="text-gray-400 text-[8px] font-bold uppercase tracking-widest leading-none mb-0.5">
          INSTRUCTOR
        </span>
        <span className="text-white text-[14px] font-black uppercase tracking-widest leading-none font-barlow">
          {name}
        </span>
      </div>
    </div>
  );
}

function CourseCard({ course }) {
  return (
    <div className="relative w-full max-w-[380px] aspect-[5/7] rounded-2xl overflow-visible group mx-auto my-6">
      <div className="relative w-full h-full rounded-3xl overflow-hidden border border-white/10 bg-[#161616] shadow-2xl group-hover:border-white/30 transition-all duration-300 transform group-hover:-translate-y-2">
        <img
          src={course.image}
          alt={course.title}
          className="absolute inset-0 w-full h-full object-cover opacity-50 group-hover:opacity-70 group-hover:scale-105 transition-all duration-700 grayscale group-hover:grayscale-0"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent" />
        <InstructorBadge name={course.instructor} />
        <div className="absolute inset-0 p-8 flex flex-col justify-between z-10">
          <div className="mt-6">
            <h3 className="font-barlow font-black text-3xl md:text-5xl uppercase leading-[0.85] text-white mb-4 drop-shadow-lg tracking-tight">
              {course.title}
            </h3>
            <div className="flex items-center gap-2 font-inter text-sm font-bold text-white/90">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" fill="#FFE070" />
              </svg>
              {course.rating} · {course.count}k+ enrolled
            </div>
          </div>
          <div className="flex flex-col gap-2">
            <span className="text-white/60 text-[10px] font-inter uppercase tracking-wider">
              Based on:{" "}
              <span className="text-white">{course.basedOn}</span>
            </span>
            <span className="inline-block bg-[#2D32AA]/80 text-white text-[10px] px-3 py-1 rounded-full font-bold uppercase tracking-wider w-fit">
              {course.platform} · {course.instructor}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

function StepNumber({ number }) {
  return (
    <div className="flex-shrink-0">
      <span
        className="font-barlow font-black text-[64px] sm:text-[92px] md:text-[150px] lg:text-[180px] leading-[0.8] block transform translate-y-[-5px] md:translate-y-[-10px]"
        style={{ WebkitTextStroke: "2px #555", color: "transparent" }}
      >
        {number}
      </span>
    </div>
  );
}

function EyeBlock({ bgColor, eyeType = "a" }) {
  // eyeType: a = default, b = looking left, c = with eyelid, d = centered
  return (
    <div className="flex gap-1 transform group-hover/card:scale-110 transition-transform">
      {[1, 2].map((i) => {
        let pupilClass = "";
        if (eyeType === "a") pupilClass = "translate-x-1";
        else if (eyeType === "b") pupilClass = "-translate-x-1";
        else if (eyeType === "c") return null; // handled below
        else if (eyeType === "d") pupilClass = "";

        if (eyeType === "c") {
          return (
            <div
              key={i}
              className="eye-blink eye-blink-c w-8 h-10 bg-white border-[3px] border-black rounded-[50%] flex items-center justify-center relative overflow-hidden"
            >
              <div className="absolute top-0 w-full h-1/2 bg-white border-b-[3px] border-black z-10" />
              <div className="w-3 h-3 bg-black rounded-full translate-y-2" />
            </div>
          );
        }

        return (
          <div
            key={i}
            className={`eye-blink eye-blink-${eyeType} w-8 h-10 bg-white border-[3px] border-black rounded-[50%] flex items-center justify-center`}
          >
            <div className={`w-3 h-3 bg-black rounded-full ${pupilClass}`} />
          </div>
        );
      })}
    </div>
  );
}

export default function HowItWorksCohort() {
  const step3Ref = useRef(null);

  useEffect(() => {
    if (!step3Ref.current) return;
    const ctx = gsap.context(() => {
      const cards = step3Ref.current.querySelectorAll(".eye-block-card");
      gsap.fromTo(
        cards,
        { opacity: 0, y: 40, scale: 0.9 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.8,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: step3Ref.current,
            start: "top 80%",
            end: "top 40%",
            scrub: 1.2,
          },
        }
      );
    }, step3Ref);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="how-it-works"
      className="w-full bg-[#0B0B0D] pt-20 md:pt-24 pb-28 md:pb-48 relative overflow-hidden flex flex-col items-center"
    >
      {/* Background HOW IT WORKS text */}
      <div className="w-full flex flex-col items-center leading-[0.85] select-none pointer-events-none text-[#222] relative z-0">
        <h1
          data-how-bg
          className="font-barlow font-black text-[25vw] md:text-[24vw] tracking-tighter whitespace-nowrap"
        >
          HOW IT
        </h1>
        <h1
          data-how-bg
          className="font-barlow font-black text-[25vw] md:text-[24vw] tracking-tighter whitespace-nowrap -mt-[3vw]"
        >
          WORKS
        </h1>
      </div>

      <div className="w-full max-w-[1440px] mx-auto px-6 md:px-10 relative z-10 -mt-[5vw]">
        {/* Step 1: PICK A COHORT COURSE */}
        <div data-how-step className="mb-28 md:mb-48">
          <div className="flex flex-nowrap items-start gap-4 sm:gap-6 lg:gap-10">
            <div data-how-point className="shrink-0">
              <StepNumber number="1" />
            </div>
            <div data-how-point className="flex-1 min-w-0 flex flex-col">
              <div className="pt-2 md:pt-4 max-w-2xl">
                <h2 className="font-barlow font-black text-4xl sm:text-5xl md:text-7xl lg:text-8xl text-white uppercase leading-[0.9] tracking-tight mb-6 md:mb-8">
                  PICK A <span className="text-[#C89BFF]">COHORT</span> COURSE
                </h2>
                <div className="space-y-5 md:space-y-6 font-inter text-gray-400 text-base sm:text-lg md:text-xl leading-[1.8]">
                  <p>
                    We curate the best online video courses from around the
                    web (
                    <strong className="text-white">
                      Udemy, YouTube, Skillshare, Coursera
                    </strong>{" "}
                    etc) for all the skills you should have learned in school.
                  </p>
                  <p>
                    Once you know what skill you want to develop or
                    specifically which course you wish to take, you can select
                    between different cohort programs from different
                    instructors.
                  </p>
                  <p className="text-white font-bold text-sm md:text-base uppercase tracking-wider mt-4 border-l-4 border-[#C89BFF] pl-4">
                    You get to pick what matches your calendar and learning
                    preferences.
                  </p>
                </div>
              </div>
              <div data-how-visual className="mt-8 md:mt-10 w-full">
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8 justify-items-center w-full">
                  {courses.map((course, i) => (
                    <CourseCard key={i} course={course} />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Step 2: CONFIRMATION & ACCESS */}
        <div data-how-step className="mb-28 md:mb-48">
          <div className="flex flex-nowrap items-start gap-4 sm:gap-6 lg:gap-10">
            <div data-how-point className="shrink-0">
              <StepNumber number="2" />
            </div>
            <div data-how-point className="flex-1 min-w-0 flex flex-col">
              <div className="pt-2 md:pt-4 max-w-2xl">
                <h2 className="font-barlow font-black text-4xl sm:text-5xl md:text-7xl lg:text-8xl text-white uppercase leading-[0.9] tracking-tight mb-6 md:mb-8">
                  CONFIRMATION & <br />
                  <span className="text-[#00FF94]">ACCESS</span>
                </h2>
                <div className="space-y-5 md:space-y-6 font-inter text-gray-400 text-base sm:text-lg md:text-xl leading-[1.8]">
                  <p>
                    When minimum number of learners is hit, the program
                    starting date is confirmed! The Cohort Lounge is now
                    unlocked. From there you can connect with the rest of the
                    cohort, check the detailed session plan, access
                    recordings, group chat links and add the sessions to your
                    calendar and you are ready to go!
                  </p>
                </div>
              </div>
              <div data-how-visual className="mt-8 md:mt-10 w-full">
                <div className="w-full relative z-10 bg-[#0C0C0C] border border-white/10 rounded-xl p-4 md:p-6 shadow-2xl overflow-x-auto">
                  <div className="min-w-[620px] lg:min-w-0 flex flex-col">
                    <div className="flex border-b border-white/10 pb-4 mb-4 pl-[30px]">
                      {["Monday 12", "Tuesday 13", "Wednesday 14", "Thursday 15", "Friday 16", "Saturday 17", "Sunday 18"].map((day) => (
                        <div key={day} className="flex-1 text-center border-r border-white/5 last:border-r-0">
                          <span className="text-[10px] md:text-xs font-bold text-gray-400 uppercase tracking-wider block">
                            {day}
                          </span>
                        </div>
                      ))}
                    </div>
                    <div className="flex relative h-[520px] md:h-[640px]">
                      <div className="w-[30px] flex flex-col justify-between text-[8px] text-gray-600 font-mono pr-2 py-2">
                        {[10, 11, 12, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((h) => (
                          <div key={h}>{h}</div>
                        ))}
                      </div>
                      <div className="flex-1 grid grid-cols-7 grid-rows-12 gap-1 md:gap-2 relative">
                        <div className="absolute inset-0 grid grid-cols-7 pointer-events-none">
                          {Array.from({ length: 7 }).map((_, i) => (
                            <div key={i} className="border-r border-white/5 h-full" />
                          ))}
                        </div>
                        <div className="absolute inset-0 grid grid-rows-12 pointer-events-none">
                          {Array.from({ length: 12 }).map((_, i) => (
                            <div key={i} className="border-b border-white/5 w-full" />
                          ))}
                        </div>
                        <div className="col-start-1 row-start-2 row-end-5 bg-[#333] rounded" />
                        <div className="col-start-1 row-start-9 row-end-12 bg-[#333] rounded" />
                        <div className="col-start-2 row-start-2 row-end-6 bg-[#333] rounded" />
                        {/* Philosophy */}
                        <div className="col-start-2 row-start-7 row-end-10 bg-[#CFCE98] rounded border border-black p-2 flex flex-col justify-between relative group hover:scale-105 transition-transform z-10">
                          <div className="absolute -top-4 -right-4 w-12 h-12 z-20 flex items-center justify-center filter drop-shadow-lg">
                            <svg viewBox="0 0 100 100" className="w-full h-full" style={{ animation: "spin-slow 4s linear infinite" }}>
                              <polygon points="50,0 63,25 90,10 75,35 100,50 75,65 90,90 63,75 50,100 37,75 10,90 25,65 0,50 25,35 10,10 37,25" fill="#001AFF" />
                            </svg>
                            <span className="absolute inset-0 flex items-center justify-center text-white text-[8px] font-black">NEW</span>
                          </div>
                          <span className="font-inter font-bold text-[8px] text-black/60">15:00</span>
                          <span className="font-barlow font-black text-sm leading-none text-black uppercase">PHILOSOPHY</span>
                        </div>
                        <div className="col-start-2 row-start-10 row-end-13 bg-[#333] rounded" />
                        {/* Debate Club */}
                        <div className="col-start-3 row-start-2 row-end-3 bg-[#FFB6C1] rounded border border-black p-1 flex items-center justify-center relative group hover:scale-105 transition-transform z-10">
                          <span className="font-inter font-bold text-[7px] text-black/60 mr-1">11:00</span>
                          <span className="font-barlow font-black text-[9px] leading-none text-black uppercase">DEBATE CLUB</span>
                        </div>
                        <div className="col-start-3 row-start-4 row-end-6 bg-[#333] rounded" />
                        <div className="col-start-3 row-start-6 row-end-7 bg-[#333] rounded" />
                        {/* Growing Veggies */}
                        <div className="col-start-3 row-start-7 row-end-9 bg-[#FFE070] rounded border border-black p-2 flex flex-col justify-between relative group hover:scale-105 transition-transform z-10">
                          <span className="font-inter font-bold text-[7px] text-black/60">12:00</span>
                          <span className="font-barlow font-black text-[10px] leading-none text-black uppercase">
                            GROWING VEGGIES
                            <br />
                            ON YOUR BALCONY
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Step 3: JOIN SESSIONS */}
        <div data-how-step ref={step3Ref} className="mb-8 md:mb-0">
          <div className="flex flex-nowrap items-start gap-4 sm:gap-6 lg:gap-10">
            <div data-how-point className="shrink-0">
              <StepNumber number="3" />
            </div>
            <div data-how-point className="flex-1 min-w-0 flex flex-col">
              <div className="pt-2 md:pt-4 max-w-xl">
                <h2 className="font-barlow font-black text-4xl sm:text-5xl md:text-7xl lg:text-8xl text-white uppercase leading-[0.9] tracking-tight mb-6 md:mb-8">
                  JOIN <br />
                  <span className="text-[#6C3BFF]">SESSIONS</span>
                </h2>
                <div className="space-y-5 md:space-y-6 font-inter text-gray-400 text-base sm:text-lg md:text-xl leading-[1.8]">
                  <p>
                    During sessions, the instructor offers a mix of hands-off
                    lecture-style teaching of the course and hands-on
                    activities like practical projects, group debates,
                    pair-assignments, critiques with the instructor,
                    deliberate practice sprints and so on.
                  </p>
                  <p>
                    All cohorts have a minimum of such{" "}
                    <strong className="text-white">
                      40% hands-on component
                    </strong>{" "}
                    which not only enhances your engagement but the quality of
                    your learning. No more snoozing over passive lectures.
                  </p>
                </div>
              </div>

              {/* Visual: Instructor Card + Curriculum Panel */}
              <div data-how-visual className="mt-8 md:mt-10 w-full">
                <div className="w-full relative group select-none">
                  {/* Top badges: LIVE vs PRE-RECORDED + POPULAR COURSES */}
                  <div className="absolute inset-0 px-3 lg:px-6 xl:px-8 pointer-events-none z-30 hidden lg:block overflow-visible">
                    {/* LIVE badge */}
                    <div className="absolute -top-10 left-4 xl:left-6 transform -rotate-3">
                      <div className="flex flex-col items-center">
                        <h3 className="font-barlow font-black text-3xl text-white uppercase leading-none drop-shadow-md">
                          LIVE
                        </h3>
                        <div className="relative">
                          <h3 className="font-barlow font-black text-2xl text-gray-600 uppercase leading-none line-through decoration-gray-600 decoration-2 opacity-50">
                            PRE-RECORDED
                          </h3>
                        </div>
                      </div>
                      <svg
                        className="absolute top-full left-1/2 w-12 h-12 text-gray-500"
                        viewBox="0 0 50 50"
                      >
                        <path
                          d="M10,0 Q20,20 40,30"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                        />
                      </svg>
                    </div>
                    {/* POPULAR COURSES sticker */}
                    <div className="absolute -top-14 right-4 xl:right-6 transform rotate-2">
                      <div className="flex flex-col items-center relative">
                        <span className="font-hand font-bold text-white text-xs absolute -top-4 left-0">
                          SAME
                        </span>
                        <div className="relative px-3 py-1">
                          <h3 className="font-barlow font-black text-2xl text-white uppercase leading-none text-center relative z-10">
                            POPULAR
                            <br />
                            COURSES
                          </h3>
                          <svg
                            className="absolute inset-0 w-full h-full overflow-visible -z-0"
                            viewBox="0 0 100 60"
                            preserveAspectRatio="none"
                          >
                            <path
                              d="M12,8 L88,8 C94,8 98,12 98,18 L98,42 C98,48 94,52 88,52 L12,52 C6,52 2,48 2,42 L2,18 C2,12 6,8 12,8 Z"
                              fill="#2D32AA"
                              stroke="white"
                              strokeWidth="2"
                              strokeDasharray="4 2"
                            />
                          </svg>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Main visual panel */}
                  <div className="bg-[#0C0C0C] border border-white/10 rounded-xl p-3 md:p-4 lg:p-6 shadow-2xl">
                    <div className="flex flex-col lg:flex-row gap-4">
                      {/* Left: Instructor Video Card */}
                      <div className="flex-1 min-w-0 max-w-full lg:max-w-[65%]">
                        <div className="bg-[#1A1A1A] rounded-xl overflow-hidden border border-white/10">
                          {/* Video thumbnail */}
                          <div className="relative w-full aspect-video bg-gradient-to-br from-[#161616] to-[#222] flex items-center justify-center overflow-hidden">
                            <img
                              src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=800&auto=format&fit=crop"
                              alt="Instructor session"
                              className="absolute inset-0 w-full h-full object-cover opacity-30"
                            />
                            {/* Eye emoji on video */}
                            <div className="relative z-10 flex flex-col items-center">
                              <div className="flex gap-2 mb-2">
                                <svg width="50" height="50" viewBox="0 0 50 50" className="overflow-visible">
                                  <ellipse cx="25" cy="25" rx="20" ry="24" fill="white" stroke="black" strokeWidth="3" />
                                  <circle cx="25" cy="25" r="7" fill="black" />
                                  <circle cx="27" cy="23" r="2.5" fill="white" />
                                  <path d="M8 15 Q25 5 42 15" fill="none" stroke="black" strokeWidth="2.5" strokeLinecap="round" />
                                </svg>
                                <svg width="50" height="50" viewBox="0 0 50 50" className="overflow-visible">
                                  <ellipse cx="25" cy="25" rx="20" ry="24" fill="white" stroke="black" strokeWidth="3" />
                                  <circle cx="25" cy="25" r="7" fill="black" />
                                  <circle cx="27" cy="23" r="2.5" fill="white" />
                                  <path d="M8 15 Q25 5 42 15" fill="none" stroke="black" strokeWidth="2.5" strokeLinecap="round" />
                                </svg>
                              </div>
                              <div className="bg-[#FF0055] text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest flex items-center gap-1.5 border border-white/20">
                                <span className="w-1.5 h-1.5 bg-white rounded-full animate-pulse" />
                                LIVE
                              </div>
                            </div>
                          </div>
                          {/* Bottom: INSTRUCTED badge */}
                          <div className="p-3 flex items-center gap-3">
                            <div className="flex items-center gap-1">
                              {[1, 2, 3].map((i) => (
                                <div key={i} className="w-8 h-10 bg-white border-[2px] border-black rounded-full flex items-center justify-center relative">
                                  <div className="w-3 h-4 bg-black rounded-full absolute bottom-1.5" />
                                </div>
                              ))}
                            </div>
                            <div className="h-6 w-full relative flex-1">
                              <div className="absolute inset-0 flex flex-wrap">
                                {Array.from({ length: 16 }).map((_, i) => (
                                  <div
                                    key={i}
                                    className={`w-1/4 h-1/2 ${(Math.floor(i / 4) % 2 + i % 2) % 2 === 0 ? "bg-black" : "bg-white"}`}
                                  />
                                ))}
                              </div>
                              <div className="absolute inset-0 flex items-center justify-center">
                                <span className="bg-black text-white text-[8px] font-bold px-1.5 py-0.5 uppercase tracking-widest border border-white relative z-10">
                                  INSTRUCTOR
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Right: Curriculum Panel */}
                      <div className="flex-1 hidden md:grid grid-rows-5 gap-2 min-w-[200px] h-full">
                        {/* RECAP */}
                        <div className="h-full bg-[#1A1A1A] border border-white/10 p-3 rounded flex items-center justify-between">
                          <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">
                            RECAP
                          </span>
                          <div className="w-1.5 h-1.5 rounded-full bg-gray-600" />
                        </div>
                        {/* Q&A */}
                        <div className="h-full bg-[#1A1A1A] border border-white/10 p-3 rounded flex items-center justify-between">
                          <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">
                            Q&A
                          </span>
                          <div className="w-1.5 h-1.5 rounded-full bg-gray-600" />
                        </div>
                        {/* VIDEO LECTURE */}
                        <div className="h-full bg-[#1A1A1A] border border-white/10 p-3 rounded flex flex-col justify-center gap-2">
                          <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">
                            VIDEO LECTURE
                          </span>
                          <div className="h-1 w-full bg-gray-700 rounded-full overflow-hidden">
                            <div className="h-full w-2/3 bg-gray-400" />
                          </div>
                        </div>
                        {/* DISCUSSION - highlighted */}
                        <div className="h-full relative border border-[#FF0055] bg-[#FF0055]/10 p-3 rounded flex flex-col justify-center gap-1 shadow-[0_0_15px_rgba(255,0,85,0.2)]">
                          <div className="absolute -top-2 left-2 bg-white text-black text-[8px] font-black px-1.5 rounded uppercase border border-black shadow-sm">
                            NOW
                          </div>
                          <span className="text-xs text-white font-bold uppercase mt-1 tracking-wider">
                            DISCUSSION
                          </span>
                        </div>
                        {/* GROUP EXERCISE */}
                        <div className="h-full bg-[#1A1A1A] border border-white/10 p-3 rounded flex items-center justify-between opacity-50">
                          <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">
                            GROUP EXERCISE
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Bottom: 4 Emoji Eye Blocks */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 mt-4 eye-blocks-row">
                      {/* Blue block */}
                      <div className="eye-block-card h-20 sm:h-24 bg-[#0029FF] rounded-xl border-[3px] border-black flex items-center justify-center relative overflow-hidden group/card shadow-[4px_4px_0_black] hover:translate-y-1 hover:shadow-none transition-all">
                        <div className="flex gap-1 transform group-hover/card:scale-110 transition-transform">
                          <div className="eye-blink w-8 h-10 bg-white border-[3px] border-black rounded-[50%] flex items-center justify-center">
                            <div className="w-3 h-3 bg-black rounded-full translate-x-1" />
                          </div>
                          <div className="eye-blink w-8 h-10 bg-white border-[3px] border-black rounded-[50%] flex items-center justify-center">
                            <div className="w-3 h-3 bg-black rounded-full translate-x-1" />
                          </div>
                        </div>
                      </div>
                      {/* Green block */}
                      <div className="eye-block-card h-20 sm:h-24 bg-[#00FF94] rounded-xl border-[3px] border-black flex items-center justify-center relative overflow-hidden group/card shadow-[4px_4px_0_black] hover:translate-y-1 hover:shadow-none transition-all">
                        <div className="flex gap-1 transform group-hover/card:scale-110 transition-transform">
                          <div className="eye-blink w-8 h-10 bg-white border-[3px] border-black rounded-[50%] flex items-center justify-center">
                            <div className="w-3 h-3 bg-black rounded-full -translate-x-1" />
                          </div>
                          <div className="eye-blink w-8 h-10 bg-white border-[3px] border-black rounded-[50%] flex items-center justify-center">
                            <div className="w-3 h-3 bg-black rounded-full -translate-x-1" />
                          </div>
                        </div>
                      </div>
                      {/* Pink block */}
                      <div className="eye-block-card h-20 sm:h-24 bg-[#FFB6C1] rounded-xl border-[3px] border-black flex items-center justify-center relative overflow-hidden group/card shadow-[4px_4px_0_black] hover:translate-y-1 hover:shadow-none transition-all">
                        <div className="flex gap-1 transform group-hover/card:scale-110 transition-transform">
                          {[1, 2].map((i) => (
                            <div key={i} className="eye-blink w-8 h-10 bg-white border-[3px] border-black rounded-[50%] flex items-center justify-center relative overflow-hidden">
                              <div className="absolute top-0 w-full h-1/2 bg-white border-b-[3px] border-black z-10" />
                              <div className="w-3 h-3 bg-black rounded-full translate-y-2" />
                            </div>
                          ))}
                        </div>
                      </div>
                      {/* Purple block */}
                      <div className="eye-block-card h-20 sm:h-24 bg-[#6C3BFF] rounded-xl border-[3px] border-black flex items-center justify-center relative overflow-hidden group/card shadow-[4px_4px_0_black] hover:translate-y-1 hover:shadow-none transition-all">
                        <div className="flex gap-1 transform group-hover/card:scale-110 transition-transform">
                          <div className="eye-blink w-8 h-10 bg-white border-[3px] border-black rounded-[50%] flex items-center justify-center">
                            <div className="w-3 h-3 bg-black rounded-full" />
                          </div>
                          <div className="eye-blink w-8 h-10 bg-white border-[3px] border-black rounded-[50%] flex items-center justify-center">
                            <div className="w-3 h-3 bg-black rounded-full" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </section>
  );
}
