'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import rideInBanner from '../../../../../public/rideinbanner.png'; // Replace with your actual banner image

export const RideInBanner = () => {
  const slides = [
    { id: 1, image: rideInBanner },
    { id: 2, image: rideInBanner },
    { id: 3, image: rideInBanner },
  ];

  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [slides.length]);

  return (
    <div className="relative h-screen md:h-[512px] -mt-5 w-full overflow-hidden">
      {/* Slides wrapper */}
      <div
        className="flex w-full h-full transition-transform duration-700 ease-in-out"
        style={{ transform: `translateX(-${currentSlide * 100}%)` }}
      >
        {slides.map((slide) => (
          <div key={slide.id} className="relative w-full h-full flex-shrink-0">
            <Image
              src={slide.image}
              alt={`Slide ${slide.id}`}
              className="object-cover object-center"
              priority
            />
                
          </div>
        ))}
      </div>

      {/* Optional text content - uncomment if needed */}
      {/* 
      <div className="absolute inset-0 flex items-center justify-center z-20">
        <div className="text-white text-center space-y-4">
          <h2 className="text-2xl md:text-4xl font-bold">Welcome to RideIn</h2>
          <p className="text-sm md:text-base font-medium">Smooth, fast, reliable travel solutions</p>
        </div>
      </div>
      */}

      {/* Dot Indicators */}
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 z-30 flex space-x-2">
        {slides.map((_, index) => (
          <div
            key={index}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              index === currentSlide ? 'bg-blue-600 w-6' : 'bg-gray-300'
            }`}
          ></div>
        ))}
      </div>
    </div>
  );
};
