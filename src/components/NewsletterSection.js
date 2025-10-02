'use client';

import { useState } from 'react';

export default function NewsletterSection() {
  const [email, setEmail] = useState('');

  const handleSubscribe = (e) => {
    e.preventDefault();
    // Handle subscription logic here
    console.log('Subscribing email:', email);
    setEmail('');
  };

  return (
    <div id="newsletter" className="relative w-full h-[300px] md:h-[360px] overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?w=1600&q=80"
          alt="Agricultural fields"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40" />
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full px-4 md:px-[40px]">
        <div className="flex flex-col gap-8 md:gap-[56px] items-center max-w-[745px] w-full">
          {/* Title */}
          <h2 className="font-medium text-[32px] md:text-[52px] lg:text-[64px] text-white text-center tracking-[-1.28px] leading-tight md:leading-none">
            Join the Agricultural Revolution Today!
          </h2>

          {/* Newsletter Form */}
          <form onSubmit={handleSubscribe} className="flex flex-col md:flex-row gap-[12px] md:gap-[16px] w-full max-w-[520px]">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email address"
              required
              className="bg-white rounded-[100px] px-[24px] py-[16px] flex-1 font-medium text-[16px] text-[#606060] placeholder:text-[#606060] focus:outline-none focus:ring-2 focus:ring-white"
            />
            <button
              type="submit"
              className="bg-[#22282b] text-white rounded-[100px] px-[32px] py-[16px] font-medium text-[16px] flex items-center gap-[8px] hover:bg-[#333] transition-all"
            >
              Subscribe
              <svg className="w-[24px] h-[24px]" viewBox="0 0 24 24" fill="none">
                <path
                  d="M5 12H19M19 12L12 5M19 12L12 19"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
