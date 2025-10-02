'use client';

import { useState } from 'react';

export default function FarmingSection() {
  const [activeTab, setActiveTab] = useState('organic');
  const [currentSlide, setCurrentSlide] = useState(0);

  const tabs = [
    { id: 'organic', label: 'Organic farm' },
    { id: 'automation', label: 'Automation farm' },
    { id: 'biomedical', label: 'Bio-medical farm' },
  ];

  const farmingCards = [
    {
      id: 1,
      number: '01',
      title: 'Technology Irrigation',
      image: 'https://images.unsplash.com/photo-1560493676-04071c5f467b?w=800&q=80',
    },
    {
      id: 2,
      number: '02',
      title: 'Organic Fertilizer',
      image: 'https://images.unsplash.com/photo-1516467508483-a7212febe31a?w=800&q=80',
    },
    {
      id: 3,
      number: '03',
      title: 'Technology Irrigation',
      image: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=800&q=80',
    },
    {
      id: 4,
      number: '04',
      title: 'Agricultural Monitoring',
      image: 'https://images.unsplash.com/photo-1574943320219-553eb213f72d?w=800&q=80',
    },
  ];

  const handlePrevSlide = () => {
    setCurrentSlide((prev) => (prev > 0 ? prev - 1 : farmingCards.length - 1));
  };

  const handleNextSlide = () => {
    setCurrentSlide((prev) => (prev < farmingCards.length - 1 ? prev + 1 : 0));
  };

  return (
    <div id="farming" className="bg-neutral-50 w-full py-12 md:py-20 lg:py-[110px] px-4 md:px-8 lg:px-[40px] relative overflow-hidden">
      {/* Header Section */}
      <div className="flex flex-col lg:flex-row items-start justify-between mb-12 md:mb-16 lg:mb-[100px] max-w-[1360px] mx-auto gap-8 lg:gap-0">
        {/* Left Side - Year and Tabs */}
        <div className="flex flex-col gap-6 lg:gap-[181px] w-full lg:w-[494px]">
          <p className="capitalize font-medium text-[18px] md:text-[22px] lg:text-[24px] text-[#22282b] tracking-[-1px] leading-[1.2]">
            2025
          </p>
          <div className="flex gap-3 md:gap-5 lg:gap-[26px] text-[14px] md:text-[18px] lg:text-[20px] leading-[1.1] flex-wrap">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`transition-colors ${
                  activeTab === tab.id
                    ? 'font-bold text-[#22282b]'
                    : 'font-medium text-[#667085] hover:text-[#22282b]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Right Side - Main Content */}
        <div className="flex flex-col gap-6 md:gap-12 lg:gap-[80px] w-full lg:w-[714px]">
          <p className="capitalize font-medium text-[22px] sm:text-[28px] md:text-[36px] lg:text-[48px] text-[#22282b] tracking-[-1px] leading-[1.2]">
            Despite advances in agri-tech, traditional labor-intensive farming
            highlights ongoing inefficiencies.
          </p>
          <div className="flex items-center justify-between font-semibold text-[14px] md:text-[18px] lg:text-[20px] text-[#22282b] leading-[1.1] w-full md:max-w-[497px]">
            <p>Harvesting Legacy.</p>
            <p>Planting Tomorrow</p>
          </div>
        </div>
      </div>

      {/* Cards Grid Section - Desktop Layout */}
      <div className="hidden lg:block relative max-w-[1360px] mx-auto">
        <div className="grid grid-cols-4 gap-[20px]">
          {/* Card 1 - Top Left */}
          <div className="flex flex-col gap-[52px] pt-[140px]">
            <div className="flex flex-col gap-[16px]">
              <div className="h-[498px] rounded-[24px] overflow-hidden">
                <img
                  src={farmingCards[0].image}
                  alt={farmingCards[0].title}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="capitalize flex items-center justify-between font-semibold text-[20px] text-[#22282b] leading-[1.2]">
                <p>{farmingCards[0].number}</p>
                <p>{farmingCards[0].title}</p>
              </div>
            </div>

            {/* Navigation Buttons */}
            <div className="flex gap-[24px] items-center">
              <button
                onClick={handlePrevSlide}
                className="border border-[#22282b] rounded-[70px] w-[56px] h-[56px] flex items-center justify-center hover:bg-[#22282b] hover:text-white transition-all group"
              >
                <svg className="w-[24px] h-[24px]" viewBox="0 0 24 24" fill="none">
                  <path d="M15 18L9 12L15 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
              <button
                onClick={handleNextSlide}
                className="bg-[#22282b] rounded-[70px] w-[56px] h-[56px] flex items-center justify-center hover:bg-[#333] transition-all"
              >
                <svg className="w-[24px] h-[24px] text-white" viewBox="0 0 24 24" fill="none">
                  <path d="M9 18L15 12L9 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
            </div>
          </div>

          {/* Card 2 - Center Left with CTA */}
          <div className="flex flex-col gap-[80px] pt-[140px]">
            <div className="flex items-start justify-between">
              <p className="capitalize font-medium text-[38px] text-[#22282b] tracking-[-1px] leading-none">
                Get<br />Started Now
              </p>
              <button className="w-[52px] h-[52px] rounded-full bg-[#22282b] flex items-center justify-center hover:bg-[#333] transition-all group">
                <svg className="w-[24px] h-[24px] text-white" viewBox="0 0 24 24" fill="none">
                  <path d="M12 5V19M5 12H19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
            </div>

            <div className="flex flex-col gap-[16px]">
              <div className="h-[498px] rounded-[24px] overflow-hidden">
                <img
                  src={farmingCards[1].image}
                  alt={farmingCards[1].title}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="capitalize flex items-center justify-between font-semibold text-[20px] text-[#22282b] leading-[1.2]">
                <p>{farmingCards[1].number}</p>
                <p>{farmingCards[1].title}</p>
              </div>
            </div>
          </div>

          {/* Card 3 - Center Right */}
          <div className="flex flex-col gap-[16px]">
            <div className="h-[498px] rounded-[24px] overflow-hidden">
              <img
                src={farmingCards[2].image}
                alt={farmingCards[2].title}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
              />
            </div>
            <div className="capitalize flex items-center justify-between font-semibold text-[20px] text-[#22282b] leading-[1.2]">
              <p>{farmingCards[2].number}</p>
              <p>{farmingCards[2].title}</p>
            </div>
          </div>

          {/* Card 4 - Right */}
          <div className="flex flex-col gap-[16px] pt-[60px]">
            <div className="h-[498px] rounded-[24px] overflow-hidden">
              <img
                src={farmingCards[3].image}
                alt={farmingCards[3].title}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
              />
            </div>
            <div className="capitalize flex items-center justify-between font-semibold text-[20px] text-[#22282b] leading-[1.2]">
              <p>{farmingCards[3].number}</p>
              <p>{farmingCards[3].title}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile/Tablet Responsive Layout */}
      <div className="lg:hidden max-w-[1360px] mx-auto">
        {/* Get Started CTA - Mobile */}
        <div className="flex items-center justify-between mb-8 md:mb-12">
          <p className="capitalize font-medium text-[28px] md:text-[36px] text-[#22282b] tracking-[-1px] leading-none">
            Get<br />Started Now
          </p>
          <button className="w-[48px] h-[48px] md:w-[52px] md:h-[52px] rounded-full bg-[#22282b] flex items-center justify-center hover:bg-[#333] transition-all">
            <svg className="w-[20px] h-[20px] md:w-[24px] md:h-[24px] text-white" viewBox="0 0 24 24" fill="none">
              <path d="M12 5V19M5 12H19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-8 mb-8">
          {farmingCards.map((card) => (
            <div key={card.id} className="flex flex-col gap-4">
              <div className="h-[280px] sm:h-[320px] md:h-[380px] rounded-[20px] overflow-hidden">
                <img
                  src={card.image}
                  alt={card.title}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="capitalize flex items-center justify-between font-semibold text-[16px] md:text-[18px] text-[#22282b] leading-[1.2]">
                <p>{card.number}</p>
                <p>{card.title}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Navigation Buttons - Mobile */}
        <div className="flex gap-4 md:gap-[24px] items-center justify-center">
          <button
            onClick={handlePrevSlide}
            className="border border-[#22282b] rounded-full w-[48px] h-[48px] md:w-[56px] md:h-[56px] flex items-center justify-center hover:bg-[#22282b] hover:text-white transition-all"
          >
            <svg className="w-[20px] h-[20px] md:w-[24px] md:h-[24px]" viewBox="0 0 24 24" fill="none">
              <path d="M15 18L9 12L15 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
          <button
            onClick={handleNextSlide}
            className="bg-[#22282b] rounded-full w-[48px] h-[48px] md:w-[56px] md:h-[56px] flex items-center justify-center hover:bg-[#333] transition-all"
          >
            <svg className="w-[20px] h-[20px] md:w-[24px] md:h-[24px] text-white" viewBox="0 0 24 24" fill="none">
              <path d="M9 18L15 12L9 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
