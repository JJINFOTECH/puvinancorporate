'use client';

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import carouselimage from '../../../../public/carouselimage.jpg';

export default function BannerCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const slides = [
    {
      id: 1,
      title: "Great Product is",
      subtitle: "built by great teams",
      description: "We help build and manage a team of world-class developers to bring your vision to life",
      buttonText: "Let's get started!",
      image: carouselimage,
    },
    {
      id: 2,
      title: "Amazing Solutions are",
      subtitle: "crafted with passion",
      description: "We deliver cutting-edge technology solutions that transform your business ideas into reality",
      buttonText: "Start Your Journey",
      image: carouselimage,
    },
    {
      id: 3,
      title: "Innovation happens when",
      subtitle: "creativity meets code",
      description: "Our expert developers combine technical excellence with creative problem-solving",
      buttonText: "Explore Services",
      image: carouselimage,
    },
    {
      id: 4,
      title: "Success stories begin with",
      subtitle: "the right partnership",
      description: "Join hundreds of companies who trust us to build their digital future",
      buttonText: "Get Started Today",
      image: carouselimage,
    },
  ];

  const carouselRef = useRef(null);
  const touchStartX = useRef(0);
  const touchEndX = useRef(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(timer);
  }, [slides.length]);

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchMove = (e) => {
    touchEndX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (touchStartX.current - touchEndX.current > 50) {
      nextSlide();
    } else if (touchEndX.current - touchStartX.current > 50) {
      prevSlide();
    }
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  return (
    <div
      ref={carouselRef}
      className="relative bg-gray-50 overflow-hidden"
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative min-h-[600px] flex items-center">
          {/* Slides Container */}
          <div className="w-full">
            {slides.map((slide, index) => (
              <div
                key={slide.id}
                className={`grid lg:grid-cols-2 gap-12 items-center transition-all duration-500 ${index === currentSlide ? 'opacity-100' : 'opacity-0 absolute inset-0'
                  }`}
              >
                {/* Left Content */}
                <div className="space-y-8">
                  <div className="space-y-4">
                    <h1 className="text-4xl lg:text-5xl xl:text-6xl font-bold text-gray-900 leading-tight">
                      {slide.title}{' '}
                      <span className="text-pink-500">{slide.subtitle.split(' ')[0]}</span>{' '}
                      <span className="text-gray-900">{slide.subtitle.split(' ').slice(1).join(' ')}</span>
                    </h1>

                    <p className="text-lg text-gray-600 max-w-lg leading-relaxed">
                      {slide.description}
                    </p>
                  </div>

                  <button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-8 rounded-lg transition-colors duration-200 shadow-lg hover:shadow-xl">
                    {slide.buttonText}
                  </button>
                </div>

                {/* Right Image */}
                <div className="relative">
                  <div className="relative w-full h-96 lg:h-[500px]">
                    <Image
                      src={slide.image}
                      alt={`${slide.title} ${slide.subtitle}`}
                      className="w-full h-full object-cover rounded-2xl"
                      fill
                      priority={index === currentSlide}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Dots Indicator */}
        <div className="flex justify-center space-x-3 pb-8">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`transition-all duration-200 rounded-full ${index === currentSlide
                  ? 'w-8 h-3 bg-blue-600'  
                  : 'w-3 h-3 bg-gray-300 hover:bg-gray-400'
                }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>

      </div>
    </div>
  );
}
