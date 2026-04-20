import React from 'react';
import bgLeft from "../assets/bg-hero-left.png";
import bgRight from "../assets/bg-hero-right.png";

const Banner = () => {
  return (
    <div 
      style={{
        background: "linear-gradient(128.29deg, rgba(255, 230.48, 252.55, 1) 5.682%,rgba(224, 248, 245, 1) 92.188%)"
      }}
      // Applied exact Figma dimensions, padding, flex, and gap
      className="relative border border-gray-100 rounded-3xl shadow-sm overflow-hidden flex flex-col items-center justify-start w-full max-w-400 mx-auto min-h-135 px-20 py-18 gap- mt-8"
    >
      {/* Background Images */}
      <img src={bgLeft} alt="" className="absolute left-0 bottom-0 w-80 md:w-96 h-auto z-0 opacity-80" />
      <img src={bgRight} alt="" className="absolute right-0 top-0 w-80 md:w-96 h-auto z-0 opacity-80" />
      
      {/* Content wrapper taking advantage of the flex layout and z-index */}
      <div className="flex flex-col items-center w-full relative z-10 gap-6">
        


        {/* Large Main Headline */}
        <div className="text-center mt-2">
          <h1 className="text-[54px] font-bold text-[#1e293b] leading-[1.1]">
            Deal Your <span className="text-[#8b5cf6]">Products</span> In A <span className="text-[#8b5cf6]">Smart</span> Way !
          </h1>
        </div>

        {/* Value Proposition Subheadline */}
        <p className="text-gray-600 text-[18px] max-w-3xl text-center font-medium">
          SmartDeals helps you sell, resell, and shop from trusted local sellers — all in one place!
        </p>

                {/* Modern Search Bar */}
        <div className="w-full max-w-2xl relative">
          <input 
            type="search" 
            placeholder="search For Products, Categorises..." 
            className="w-full px-6 py-4 rounded-full border border-gray-200 focus:ring-1 focus:ring-purple-300 focus:border-purple-300 outline-none placeholder:text-gray-400 shadow-sm bg-white"
          />
          <button className="absolute right-1.5 top-1.5 bottom-1.5 bg-[#8b5cf6] text-white rounded-full px-4 hover:bg-purple-600 transition-colors flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
              <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
            </svg>
          </button>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-6 mt-2">
          <button className="bg-[#8b5cf6] hover:bg-purple-600 text-white font-medium py-3 px-8 rounded border border-[#8b5cf6] transition-colors shadow-sm">
            Watch All Products
          </button>
          <button className="bg-[#eef2ff] border border-[#8b5cf6] hover:bg-[#e0e7ff] text-[#8b5cf6] font-medium py-3 px-8 rounded transition-colors">
            Post an Product
          </button>
        </div>
        
      </div>
    </div>
  );
};

export default Banner;