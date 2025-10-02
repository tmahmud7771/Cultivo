'use client';

import { useState } from 'react';

export default function Footer() {
  const [email, setEmail] = useState('');

  const handleSubscribe = (e) => {
    e.preventDefault();
    console.log('Footer subscription:', email);
    setEmail('');
  };

  const companyLinks = ['Features', 'Pricing', 'About Us', 'Contact', 'Pricing'];
  const resourceLinks = ['Blog', 'Customer Stories', 'Information', 'Legal', 'Payments'];
  const careerLinks = ['Jobs', 'Hiring', 'News', 'Tips & Tricks'];
  const helpLinks = ['FAQ', 'Help Center', 'Support'];

  return (
    <footer className="bg-neutral-50 w-full py-12 md:py-20 lg:py-[120px] px-4 md:px-8 lg:px-[80px]">
      <div className="max-w-[1280px] mx-auto">
        <div className="flex flex-col gap-12 md:gap-20 lg:gap-[140px]">
          {/* Top Section */}
          <div className="flex flex-col lg:flex-row gap-12 lg:gap-[222px] items-start">
            {/* Left - Brand and Social */}
            <div className="flex flex-col gap-8 md:gap-[56px] w-full lg:w-[430px]">
              {/* Brand */}
              <div className="flex flex-col gap-4 md:gap-[20px]">
                <div className="flex items-center gap-[10px]">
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
                <p className="text-[16px] md:text-[18px] text-[#22282b] leading-[1.5]">
                  We are custom home builder located in Dallas, TX servicing Highland Park, <span className="font-bold">Cultivo</span> & Preston Hollow!
                </p>
              </div>

              {/* Social Icons */}
              <div className="flex gap-4 md:gap-[20px] items-center">
                <button className="w-[44px] h-[44px] md:w-[48px] md:h-[48px] rounded-full bg-white border border-gray-200 flex items-center justify-center hover:bg-gray-50 transition-all">
                  <svg className="w-[18px] h-[18px] md:w-[20px] md:h-[20px]" viewBox="0 0 24 24" fill="#22282b">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                  </svg>
                </button>
                <button className="w-[44px] h-[44px] md:w-[48px] md:h-[48px] rounded-full bg-white border border-gray-200 flex items-center justify-center hover:bg-gray-50 transition-all">
                  <svg className="w-[18px] h-[18px] md:w-[20px] md:h-[20px]" viewBox="0 0 24 24" fill="#22282b">
                    <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                  </svg>
                </button>
                <button className="w-[44px] h-[44px] md:w-[48px] md:h-[48px] rounded-full bg-white border border-gray-200 flex items-center justify-center hover:bg-gray-50 transition-all">
                  <svg className="w-[18px] h-[18px] md:w-[20px] md:h-[20px]" viewBox="0 0 24 24" fill="#22282b">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                  </svg>
                </button>
                <button className="w-[44px] h-[44px] md:w-[48px] md:h-[48px] rounded-full bg-white border border-gray-200 flex items-center justify-center hover:bg-gray-50 transition-all">
                  <svg className="w-[18px] h-[18px] md:w-[20px] md:h-[20px]" viewBox="0 0 24 24" fill="#22282b">
                    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                  </svg>
                </button>
              </div>
            </div>

            {/* Right - Links */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-8 lg:gap-12 w-full lg:flex-1">
              {/* Company */}
              <div className="flex flex-col gap-4 md:gap-[24px]">
                <p className="font-bold text-[14px] md:text-[16px] lg:text-[18px] text-[#667085] uppercase">Company</p>
                <div className="flex flex-col gap-3 md:gap-[16px]">
                  {companyLinks.map((link, index) => (
                    <a key={index} href="#" className="text-[14px] md:text-[16px] lg:text-[18px] text-[#22282b] hover:text-[#667085] transition-colors">
                      {link}
                    </a>
                  ))}
                </div>
              </div>

              {/* Resource */}
              <div className="flex flex-col gap-4 md:gap-[24px]">
                <p className="font-bold text-[14px] md:text-[16px] lg:text-[18px] text-[#667085] uppercase">Resource</p>
                <div className="flex flex-col gap-3 md:gap-[16px]">
                  {resourceLinks.map((link, index) => (
                    <a key={index} href="#" className="text-[14px] md:text-[16px] lg:text-[18px] text-[#22282b] hover:text-[#667085] transition-colors">
                      {link}
                    </a>
                  ))}
                </div>
              </div>

              {/* Career */}
              <div className="flex flex-col gap-4 md:gap-[24px]">
                <p className="font-bold text-[14px] md:text-[16px] lg:text-[18px] text-[#667085] uppercase">Career</p>
                <div className="flex flex-col gap-3 md:gap-[16px]">
                  {careerLinks.map((link, index) => (
                    <a key={index} href="#" className="text-[14px] md:text-[16px] lg:text-[18px] text-[#22282b] hover:text-[#667085] transition-colors">
                      {link}
                    </a>
                  ))}
                </div>
              </div>

              {/* Help */}
              <div className="flex flex-col gap-4 md:gap-[24px]">
                <p className="font-bold text-[14px] md:text-[16px] lg:text-[18px] text-[#667085] uppercase tracking-[-0.36px]">Help</p>
                <div className="flex flex-col gap-3 md:gap-[16px]">
                  {helpLinks.map((link, index) => (
                    <a key={index} href="#" className="text-[14px] md:text-[16px] lg:text-[18px] text-[#22282b] hover:text-[#667085] transition-colors">
                      {link}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Section */}
          <div className="flex flex-col lg:flex-row gap-12 lg:gap-[183px]">
            {/* Get in Touch */}
            <div className="flex flex-col gap-6 md:gap-8 lg:gap-[48px] w-full lg:w-[469px]">
              <div className="flex flex-col gap-3 md:gap-[16px]">
                <h3 className="capitalize font-bold text-[36px] sm:text-[48px] md:text-[56px] lg:text-[62px] text-[#22282b] tracking-[-1.24px] leading-none">
                  get in Touch!
                </h3>
                <p className="font-medium text-[14px] md:text-[16px] lg:text-[18px] text-[#22282b] leading-[1.4] max-w-full lg:w-[305px]">
                  have questions or need assistance? We're here to help!
                </p>
              </div>

              {/* Subscribe Form */}
              <form onSubmit={handleSubscribe} className="relative w-full">
                <div className="bg-[#ededed] rounded-[50px] md:rounded-[88px] h-[56px] md:h-[68px] flex items-center px-4 md:px-[24px] gap-2">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    required
                    className="bg-transparent flex-1 text-[14px] md:text-[16px] text-[#22282b] placeholder:text-[#22282b] focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="bg-[#22282b] text-white rounded-[50px] md:rounded-[88px] px-5 md:px-[28px] py-2.5 md:py-[14px] font-medium text-[14px] md:text-[16px] hover:bg-[#333] transition-all whitespace-nowrap"
                  >
                    Subscribe
                  </button>
                </div>
              </form>
            </div>

            {/* Contact Info */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 w-full lg:flex-1">
              <div className="flex flex-col gap-6 md:gap-[32px] w-full lg:w-auto">
                <div className="flex flex-col gap-4 md:gap-[24px]">
                  <p className="font-bold text-[14px] md:text-[16px] lg:text-[18px] text-[#667085] uppercase leading-[1.2]">Address</p>
                  <p className="capitalize font-medium text-[16px] md:text-[18px] lg:text-[20px] text-[#22282b] leading-[1.2]">
                    1901 Thornridge Cir. Shiloh, Hawaii 81063
                  </p>
                </div>
                <div className="flex flex-col gap-4 md:gap-[24px]">
                  <p className="font-bold text-[14px] md:text-[16px] lg:text-[18px] text-[#667085] uppercase leading-[1.2]">Address</p>
                  <p className="capitalize font-medium text-[16px] md:text-[18px] lg:text-[20px] text-[#22282b] leading-[1.2]">
                    1901 Thornridge Cir. Shiloh, Hawaii
                  </p>
                </div>
              </div>

              <div className="flex flex-col gap-6 md:gap-[58px] w-full lg:w-auto">
                <div className="flex flex-col gap-4 md:gap-[24px]">
                  <p className="font-bold text-[14px] md:text-[16px] lg:text-[18px] text-[#667085] uppercase leading-[1.2]">Phone</p>
                  <p className="capitalize font-medium text-[16px] md:text-[18px] text-[#22282b] leading-[1.2]">
                    [303] 873-2983
                  </p>
                </div>
                <div className="flex flex-col gap-4 md:gap-[24px]">
                  <p className="font-bold text-[14px] md:text-[16px] lg:text-[18px] text-[#667085] uppercase leading-[1.2]">Email</p>
                  <p className="lowercase font-medium text-[16px] md:text-[18px] text-[#22282b] leading-[1.2]">
                    hallo.Cultivo@gmail.com
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-t border-[#22282b] pt-6 md:pt-[32px] mt-12 md:mt-20 lg:mt-[80px]">
          <p className="text-[13px] md:text-[14px] lg:text-[16px] text-[#22282b]">
            © Copyright 2025, All Rights Reserved
          </p>
          <div className="flex flex-wrap gap-3 md:gap-4 lg:gap-[24px] text-[13px] md:text-[14px] lg:text-[16px] text-[#22282b]">
            <a href="#" className="hover:text-[#667085] transition-colors">FAQ</a>
            <a href="#" className="hover:text-[#667085] transition-colors">Term of Service</a>
            <a href="#" className="hover:text-[#667085] transition-colors">Privacy Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
