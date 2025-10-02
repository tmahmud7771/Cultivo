"use client";

import { useState } from "react";

export default function HeroSection() {
  const [activeNav, setActiveNav] = useState("home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleGetStarted = () => {
    const bookingSection = document.getElementById("booking");
    if (bookingSection) {
      bookingSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleNavClick = (nav, sectionId) => {
    setActiveNav(nav);
    setMobileMenuOpen(false);
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div id="hero" className="bg-[#f1f1f1] relative w-full min-h-screen overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Decorative blur circles - hidden on mobile */}
        <div className="hidden md:block absolute left-[601px] top-[-73px] w-[146px] h-[928px] rotate-[30deg] opacity-30">
          <div className="w-full h-full bg-gradient-radial from-purple-300 to-transparent blur-3xl" />
        </div>
        <div className="hidden md:block absolute left-[1000px] top-[13px] w-[146px] h-[866px] rotate-[30deg] opacity-30">
          <div className="w-full h-full bg-gradient-radial from-blue-300 to-transparent blur-3xl" />
        </div>
        <div className="hidden md:block absolute left-[108px] top-[22px] w-[146px] h-[904px] rotate-[30deg] opacity-30">
          <div className="w-full h-full bg-gradient-radial from-pink-300 to-transparent blur-3xl" />
        </div>
        <div className="hidden md:block absolute left-[-149px] top-[-17px] w-[146px] h-[708px] rotate-[30deg] opacity-30">
          <div className="w-full h-full bg-gradient-radial from-yellow-300 to-transparent blur-3xl" />
        </div>

        {/* Decorative stars - hidden on mobile */}
        <div className="hidden md:block absolute left-[129px] top-[183px] w-[50px] h-[50px]">
          <svg viewBox="0 0 50 50" className="w-full h-full">
            <path d="M25 0 L27 23 L50 25 L27 27 L25 50 L23 27 L0 25 L23 23 Z" fill="#22282b" opacity="0.6" />
          </svg>
        </div>
      </div>

      {/* Navigation */}
      <nav className="relative z-10 flex items-center justify-between px-4 md:px-[40px] pt-[24px] pb-[24px]">
        {/* Logo */}
        <div className="flex items-center gap-[6px] cursor-pointer">
          <div className="w-[40px] h-[38px] md:w-[50px] md:h-[48px] flex items-center justify-center">
            <svg viewBox="0 0 50 48" className="w-full h-full">
              <rect x="5" y="5" width="15" height="15" rx="3" fill="#22282b" />
              <rect x="25" y="5" width="15" height="15" rx="3" fill="#22282b" />
              <rect x="5" y="25" width="15" height="15" rx="3" fill="#22282b" />
              <rect x="25" y="25" width="15" height="15" rx="3" fill="#22282b" />
            </svg>
          </div>
          <p className="capitalize font-bold text-[20px] md:text-[24px] text-[#22282b] tracking-[-0.48px]">
            Cultivo
          </p>
        </div>

        {/* Desktop Navigation Links */}
        <div className="hidden lg:flex bg-[#22282b] border border-[rgba(255,255,255,0.08)] rounded-[100px] p-[4px]">
          <div className="flex items-center gap-[8px]">
            <button
              onClick={() => handleNavClick("home", "hero")}
              className={`flex items-center gap-[8px] px-[12px] py-[10px] rounded-[100px] transition-all ${
                activeNav === "home" ? "bg-white text-[#22282b]" : "text-white"
              }`}
            >
              <svg className="w-[20px] h-[20px]" viewBox="0 0 20 20" fill="none">
                <path d="M2.5 7.5L10 2.5L17.5 7.5V16.25C17.5 16.5815 17.3683 16.8995 17.1339 17.1339C16.8995 17.3683 16.5815 17.5 16.25 17.5H3.75C3.41848 17.5 3.10054 17.3683 2.86612 17.1339C2.6317 16.8995 2.5 16.5815 2.5 16.25V7.5Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <span className="font-medium text-[16px] tracking-[-0.16px]">Home</span>
            </button>
            <button onClick={() => handleNavClick("about", "services")} className="px-[16px] py-[10px] font-medium text-[16px] tracking-[-0.16px] text-white capitalize transition-all hover:opacity-80">About Us</button>
            <button onClick={() => handleNavClick("reviews", "showcase")} className="px-[16px] py-[10px] font-medium text-[16px] tracking-[-0.16px] text-white capitalize transition-all hover:opacity-80">Reviews</button>
            <button onClick={() => handleNavClick("products", "farming")} className="px-[16px] py-[10px] font-medium text-[16px] tracking-[-0.16px] text-white capitalize transition-all hover:opacity-80">Products</button>
            <button onClick={() => handleNavClick("blog", "newsletter")} className="px-[16px] py-[10px] font-medium text-[16px] tracking-[-0.16px] text-white capitalize transition-all hover:opacity-80">Blog</button>
          </div>
        </div>

        {/* Auth Buttons - Desktop */}
        <div className="hidden md:flex items-center gap-[16px]">
          <button className="font-semibold text-[14px] text-[#22282b] hover:opacity-70 transition-opacity">Sign In</button>
          <button className="border border-[#22282b] px-[24px] py-[13px] rounded-[100px] font-semibold text-[14px] text-[#22282b] hover:bg-[#22282b] hover:text-white transition-all">Sign up Free</button>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden w-10 h-10 flex items-center justify-center"
        >
          <svg className="w-6 h-6" fill="none" stroke="#22282b" viewBox="0 0 24 24">
            {mobileMenuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </nav>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden absolute top-[80px] left-0 right-0 z-50 bg-white shadow-lg mx-4 rounded-[20px] p-4">
          <div className="flex flex-col gap-2">
            <button onClick={() => handleNavClick("home", "hero")} className="text-left px-4 py-3 rounded-lg hover:bg-gray-100 text-[#22282b] font-medium">Home</button>
            <button onClick={() => handleNavClick("about", "services")} className="text-left px-4 py-3 rounded-lg hover:bg-gray-100 text-[#22282b] font-medium">About Us</button>
            <button onClick={() => handleNavClick("reviews", "showcase")} className="text-left px-4 py-3 rounded-lg hover:bg-gray-100 text-[#22282b] font-medium">Reviews</button>
            <button onClick={() => handleNavClick("products", "farming")} className="text-left px-4 py-3 rounded-lg hover:bg-gray-100 text-[#22282b] font-medium">Products</button>
            <button onClick={() => handleNavClick("blog", "newsletter")} className="text-left px-4 py-3 rounded-lg hover:bg-gray-100 text-[#22282b] font-medium">Blog</button>
            <div className="border-t pt-2 mt-2 flex flex-col gap-2">
              <button className="px-4 py-3 font-semibold text-[#22282b]">Sign In</button>
              <button className="px-4 py-3 bg-[#22282b] text-white rounded-lg font-semibold">Sign up Free</button>
            </div>
          </div>
        </div>
      )}

      {/* Hero Content */}
      <div className="relative z-10 flex flex-col items-center px-4 md:px-[40px] pt-[60px] md:pt-[140px] pb-[60px] md:pb-[100px]">
        {/* Badge */}
        <div className="flex items-center gap-[6px] mb-[16px] md:mb-[24px]">
          <div className="w-[8px] h-[8px] rounded-full bg-gradient-to-br from-green-400 to-green-600" />
          <p className="capitalize text-[12px] md:text-[14px] text-[#22282b] font-semibold tracking-[-0.5px]">
            top notch webinar platform
          </p>
        </div>

        {/* Main Heading */}
        <h1 className="capitalize font-bold text-[32px] sm:text-[48px] md:text-[64px] lg:text-[72px] text-[#22282b] text-center tracking-[-2.16px] leading-[1.1] md:leading-[0.95] max-w-[90%] md:max-w-[687px] mb-[12px] md:mb-[16px]">
          Bring Fresh Growth to Agriculture.
        </h1>

        {/* Description */}
        <p className="font-semibold text-[14px] md:text-[16px] text-[#22282b] opacity-80 text-center max-w-[90%] md:max-w-[429px] leading-[1.5] mb-[24px] md:mb-[40px]">
          Experience the ultimate golfing journey with expert tips, premium gear, and professional insights.
        </p>

        {/* CTA Button */}
        <button
          onClick={handleGetStarted}
          className="group relative bg-gradient-to-b from-[#727272] via-[#4d4d4d] to-[#111111] text-white px-[20px] md:px-[24px] py-[14px] md:py-[16px] rounded-[188px] shadow-[0px_18px_52px_-10px_rgba(0,0,0,0.38)] flex items-center gap-[8px] md:gap-[10px] hover:shadow-[0px_22px_60px_-10px_rgba(0,0,0,0.5)] transition-all duration-300 overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-b from-white/10 to-transparent pointer-events-none" />
          <div className="absolute bottom-[3px] left-[7px] right-[7px] h-[31px] bg-gradient-to-b from-[rgba(17,17,17,0.8)] to-[rgba(17,17,17,0.4)] rounded-[80px] border-[0.5px] border-[rgba(17,17,17,0.7)]" />
          <span className="relative z-10 font-semibold text-[14px] md:text-[16px]">Get Started</span>
          <svg className="relative z-10 w-[20px] h-[20px] md:w-[24px] md:h-[24px] group-hover:translate-x-1 transition-transform" viewBox="0 0 24 24" fill="none">
            <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
      </div>

      {/* Hero Image Section */}
      <div className="relative w-full h-[400px] md:h-[691px] mt-auto">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black">
          <img src="/assets/image.png" alt="Agriculture field" className="w-full h-full object-cover mix-blend-normal"/>
          <div className="absolute inset-0 bg-gradient-to-b from-transparent from-[42%] to-black" />
        </div>

        {/* Bottom Content */}
        <div className="absolute bottom-[20px] md:bottom-[40px] left-[20px] md:left-[40px] right-[20px] md:right-[40px] flex flex-col md:flex-row items-start md:items-end justify-between text-white z-10 gap-4">
          <div className="max-w-full md:max-w-[472px]">
            <h2 className="font-semibold text-[24px] md:text-[44px] tracking-[-0.44px] leading-[1.1]">
              The Journey to a Perfection.
            </h2>
          </div>
          <div className="md:text-right">
            <p className="font-medium text-[16px] md:text-[24px] leading-[1.2]">
              Book a Free Driving Experience
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
