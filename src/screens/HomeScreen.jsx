import React, { useState } from 'react'
import chaitanyaImg from '../assets/chaitanya.png'

// Elegant Script Ribbon Logo Icon matching Reference Image
const RibbonLogoIcon = () => (
  <svg width="30" height="30" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path
      d="M9.5 8C6.5 11 6 15.5 8.5 18.5C11 21.5 15.5 21 18.5 18C21.5 15 25.5 11 28 8.5C25 6 20.5 6.5 17.5 9.5C14.5 12.5 10.5 16.5 8 19C10.5 21.5 15 21 18 18"
      stroke="white"
      strokeWidth="2.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
)

// Minimalist 3-Line Hamburger Menu Icon matching Reference
const HamburgerIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
    <line x1="4" y1="7" x2="20" y2="7" />
    <line x1="4" y1="12" x2="20" y2="12" />
    <line x1="4" y1="17" x2="20" y2="17" />
  </svg>
)

// Up-Right Arrow Icon for the "VIEW WORK" Button
const ArrowUpRightIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round">
    <line x1="7" y1="17" x2="17" y2="7" />
    <polyline points="7 7 17 7 17 17" />
  </svg>
)

export default function HomeScreen() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  // Real client avatars matching reference layout
  const clientAvatars = [
    'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&h=120&q=80',
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&h=120&q=80',
    'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=120&h=120&q=80',
    'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&h=120&q=80',
  ]

  return (
    <div className="relative w-full min-h-screen lg:h-screen bg-[#a93608] flex flex-col lg:flex-row justify-between overflow-hidden font-manrope selection:bg-[#ff5500] selection:text-white">
      
      {/* Exact Ambient Glowing Amber Studio Gradient Mixture - Centered Behind Portrait */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `
            radial-gradient(circle 720px at 38% 50%, #fdb941 0%, #fa6512 36%, #a82e07 72%, #5a1402 100%),
            radial-gradient(circle 520px at 15% 18%, #c43e05 0%, #7d1c04 80%)
          `
        }}
      />

      {/* Faint Organic Abstract Curves matching Reference Image */}
      <div className="absolute -top-20 -left-20 w-[480px] h-[480px] rounded-full border-[42px] border-white/[0.04] blur-sm pointer-events-none" />
      <div className="absolute top-1/3 -right-24 w-[420px] h-[420px] rounded-full bg-[#fdb941]/25 blur-3xl pointer-events-none" />

      {/* ============================================================== */}
      {/* LEFT SECTION: Glowing Amber/Orange Studio Backdrop with CREATE */}
      {/* ============================================================== */}
      <div className="relative flex-1 w-full lg:w-[50%] xl:w-[49%] min-h-[640px] lg:min-h-full flex flex-col justify-between p-6 sm:p-10 md:p-12 lg:p-14 xl:p-16 2xl:p-20 z-10">
        
        {/* Top Brand Logo */}
        <header className="relative z-30 flex items-center gap-3 text-white">
          <span className="text-white hover:opacity-90 transition-opacity">
            <RibbonLogoIcon />
          </span>
          <span className="text-2xl sm:text-3xl font-bold tracking-tight text-white drop-shadow-sm">
            Chaitanya
          </span>
        </header>

        {/* Main Hero Statement: CREATE & Tagline & Glowing Button */}
        <div className="relative z-30 my-auto pt-6 sm:pt-10 pb-6 max-w-xl">
          {/* Giant Bold Condensed Headline: CREATE */}
          <h1 className="font-display-condensed text-[24vw] sm:text-[18vw] md:text-[15vw] lg:text-[8.5rem] xl:text-[10.5rem] 2xl:text-[12.2rem] font-bold text-white tracking-normal leading-[0.86] select-none uppercase drop-shadow-lg">
            CREATE
          </h1>

          {/* Editorial Subtitle */}
          <p className="mt-4 sm:mt-6 text-xl sm:text-2xl lg:text-[1.4rem] font-medium text-white/95 leading-snug tracking-tight">
            Designs that inspire.<br />
            Ideas that connect.
          </p>

          {/* Action Pill Button with Radiant Amber Halo Glow */}
          <div className="mt-8 sm:mt-10 relative inline-block">
            {/* Soft Diffuse Amber Halo Glow Behind Button */}
            <div className="absolute inset-0 bg-[#fdb941] rounded-full blur-2xl opacity-65 scale-125 pointer-events-none" />

            <a
              href="#work"
              className="relative z-10 btn-amber-glow inline-flex items-center gap-3 bg-white hover:bg-neutral-100 text-zinc-950 px-8 sm:px-9 py-4 sm:py-4.5 rounded-full text-xs sm:text-sm font-extrabold tracking-wider uppercase transition-all duration-300 hover:scale-[1.04] active:scale-95 cursor-pointer shadow-xl"
            >
              <span>VIEW WORK</span>
              <ArrowUpRightIcon />
            </a>
          </div>
        </div>

        {/* Bottom Social Proof: Overlapping Avatars & Trust Metric */}
        <div className="relative z-30 mt-auto pt-6 flex flex-col items-start gap-3.5">
          <div className="flex items-center">
            {clientAvatars.map((url, index) => (
              <img
                key={index}
                src={url}
                alt={`Client ${index + 1}`}
                className="w-10 h-10 sm:w-11 sm:h-11 rounded-full border-2 border-[#a82e07] object-cover -ml-2.5 first:ml-0 shadow-lg ring-1 ring-black/10"
              />
            ))}
            <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#f97316]/50 border-2 border-white/50 backdrop-blur-md text-white text-xs sm:text-sm font-bold flex items-center justify-center -ml-2.5 shadow-lg">
              +12
            </div>
          </div>
          <p className="text-xs sm:text-[13.5px] text-white/90 font-medium tracking-normal whitespace-nowrap">
            Trusted by forward-thinking brands worldwide.
          </p>
        </div>
      </div>

      {/* ============================================================== */}
      {/* CENTER SUBJECT LAYER: Chaitanya's Portrait Cutout               */}
      {/* Overlaps Left Amber Side & Right Floating White Box             */}
      {/* ============================================================== */}
      <div className="absolute bottom-0 left-[43%] sm:left-[43%] md:left-[44%] lg:left-[45%] xl:left-[46%] -translate-x-1/2 z-20 pointer-events-none flex items-end justify-center w-full max-w-[920px] h-[72vh] sm:h-[80vh] md:h-[88vh] lg:h-[95vh] xl:h-[98vh] max-h-[1050px]">
        <img
          src={chaitanyaImg}
          alt="Chaitanya"
          className="h-full w-auto object-contain object-bottom filter contrast-[116%] brightness-[96%] drop-shadow-[0_20px_40px_rgba(0,0,0,0.35)]"
        />
      </div>

      {/* ============================================================== */}
      {/* RIGHT SECTION: FLOATING WHITE CARD WITH NAV, STATUS & QUOTE    */}
      {/* ============================================================== */}
      <div className="w-full lg:w-[50%] xl:w-[51%] h-full p-4 sm:p-6 lg:p-7 xl:p-8 flex flex-col relative z-10">
        <div className="w-full h-full bg-white rounded-[28px] sm:rounded-[34px] p-6 sm:p-8 md:p-10 lg:p-10 xl:p-12 flex flex-col justify-between shadow-2xl">
          
          {/* Top Navigation Bar */}
          <nav className="flex items-center justify-between w-full">
            <div className="hidden sm:flex items-center gap-6 md:gap-8 lg:gap-7 xl:gap-9 ml-auto pr-6 sm:pr-8">
              {['WORK', 'ABOUT', 'SERVICES', 'CONTACT'].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="text-xs lg:text-[13px] font-bold tracking-widest text-zinc-700 hover:text-zinc-950 transition-colors uppercase"
                >
                  {item}
                </a>
              ))}
            </div>

            {/* Mobile Nav Text Label */}
            <div className="sm:hidden text-xs font-bold tracking-widest text-zinc-700 uppercase">
              PORTFOLIO
            </div>

            {/* Minimalist Round Hamburger Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-zinc-100 hover:bg-zinc-200 text-zinc-900 flex items-center justify-center transition-all duration-200 cursor-pointer shadow-sm ml-auto sm:ml-0"
              aria-label="Toggle navigation menu"
            >
              <HamburgerIcon />
            </button>
          </nav>

          {/* Middle Availability & Headline */}
          <div className="my-auto py-8 pl-0 sm:pl-20 md:pl-28 lg:pl-28 xl:pl-36">
            <div className="inline-flex items-center gap-2.5">
              <span className="text-xs sm:text-[13px] font-bold tracking-widest text-[#d9581a] uppercase">
                AVAILABLE FOR
              </span>
              <span className="w-2.5 h-2.5 rounded-full bg-[#e85d1a]" />
            </div>

            <h2 className="mt-3 text-4xl sm:text-5xl lg:text-[3.25rem] xl:text-[3.85rem] font-extrabold text-zinc-900 tracking-tight leading-[1.06]">
              Freelance<br />
              Projects
            </h2>
          </div>

          {/* Bottom Client Testimonial Card */}
          <div className="ml-auto w-full max-w-[440px] bg-zinc-50/80 border border-zinc-100 rounded-3xl p-6 sm:p-7 shadow-[0_12px_36px_rgba(0,0,0,0.05)]">
            <div className="text-[#e85d1a] mb-2">
              <svg width="22" height="18" viewBox="0 0 24 20" fill="currentColor" aria-hidden="true">
                <path d="M9.5 11.2C9.5 14.9 6.9 18 3.2 19.2L2.1 17.1C4.5 16.2 6 14.3 6.2 11.8H2.2V2.5H10.5V11.2H9.5ZM21.5 11.2C21.5 14.9 18.9 18 15.2 19.2L14.1 17.1C16.5 16.2 18 14.3 18.2 11.8H14.2V2.5H22.5V11.2H21.5Z" />
              </svg>
            </div>

            <p className="text-sm sm:text-[15px] text-zinc-700 font-medium leading-relaxed">
              Chaitanya delivered outstanding work that exceeded our expectations.
            </p>

            <div className="border-t border-zinc-200/80 my-4" />

            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-xs font-extrabold tracking-wider text-zinc-900 uppercase">
                  JAMES CARTER
                </p>
                <p className="text-[11px] font-semibold tracking-wider text-zinc-400 uppercase mt-0.5">
                  FOUNDER, BRIXO
                </p>
              </div>
              <img
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&h=120&q=80"
                alt="James Carter"
                className="w-11 h-11 rounded-full object-cover border border-zinc-200 shadow-sm shrink-0"
              />
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}
