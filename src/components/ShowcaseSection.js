'use client';

import { useState } from 'react';

export default function ShowcaseSection() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      id: 1,
      title: 'Collaborate And Learn From Industry Experts And Enthusiasts',
      location: 'Ponorogo, Indonesia',
      image: 'https://images.unsplash.com/photo-1574943320219-553eb213f72d?w=1420&q=80',
    },
    {
      id: 2,
      title: 'Discover Modern Agricultural Techniques',
      location: 'Bali, Indonesia',
      image: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=1420&q=80',
    },
    {
      id: 3,
      title: 'Transform Your Farming Experience',
      location: 'Java, Indonesia',
      image: 'https://images.unsplash.com/photo-1560493676-04071c5f467b?w=1420&q=80',
    },
    {
      id: 4,
      title: 'Join The Agricultural Revolution',
      location: 'Sumatra, Indonesia',
      image: 'https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=1420&q=80',
    },
    {
      id: 5,
      title: 'Sustainable Farming Solutions',
      location: 'Yogyakarta, Indonesia',
      image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1420&q=80',
    },
  ];

  const handlePrev = () => {
    setCurrentSlide((prev) => (prev > 0 ? prev - 1 : slides.length - 1));
  };

  const handleNext = () => {
    setCurrentSlide((prev) => (prev < slides.length - 1 ? prev + 1 : 0));
  };

  return (
    <div id="showcase" className="relative w-full h-[500px] md:h-[750px] bg-neutral-50 p-[10px]">
      {/* Main Showcase Container */}
      <div className="relative w-full h-full md:h-[730px] rounded-[20px] md:rounded-[40px] overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img
            src={slides[currentSlide].image}
            alt={slides[currentSlide].title}
            className="w-full h-full object-cover transition-all duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 to-black/60" />
        </div>

        {/* Content Overlay */}
        <div className="relative z-10 h-full flex flex-col justify-between p-4 md:p-[80px]">
          {/* Title */}
          <h2 className="capitalize font-medium text-[28px] md:text-[48px] lg:text-[56px] text-white tracking-[-2px] leading-[1.2] max-w-full md:max-w-[638px]">
            {slides[currentSlide].title}
          </h2>

          {/* Bottom Controls */}
          <div className="flex items-center justify-between">
            {/* Location */}
            <div className="flex items-center gap-[8px]">
              <svg className="w-[24px] h-[24px] text-white" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
              </svg>
              <p className="font-medium text-[18px] text-white leading-[28px]">
                {slides[currentSlide].location}
              </p>
            </div>

            {/* Navigation Indicator */}
            <div className="relative flex items-center gap-[40px]">
              {/* Previous Button */}
              <button
                onClick={handlePrev}
                className="w-[24px] h-[24px] text-white hover:opacity-70 transition-opacity"
                aria-label="Previous slide"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path d="M15 18l-6-6 6-6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>

              {/* Counter */}
              <div className="relative">
                <div className="bg-[#fb5711] border-[10px] border-[rgba(251,87,17,0.3)] rounded-[70px] p-[20px] w-[104px] h-[104px] flex items-center justify-center">
                  <p className="font-bold text-[18px] text-white leading-[28px]">
                    {String(currentSlide + 1).padStart(2, '0')}/{String(slides.length).padStart(2, '0')}
                  </p>
                </div>
              </div>

              {/* Next Button */}
              <button
                onClick={handleNext}
                className="w-[24px] h-[24px] text-white hover:opacity-70 transition-opacity"
                aria-label="Next slide"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path d="M9 18l6-6-6-6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
