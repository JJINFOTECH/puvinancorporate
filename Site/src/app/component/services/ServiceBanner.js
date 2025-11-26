'use client';

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import Group1 from "../../../../public/Group1.png";
import Group2 from '../../../../public/Group2.png';
import Group3 from '../../../../public/Group3.png';
import Group4 from '../../../../public/Group4.png';
import Group5 from '../../../../public/Group5.png';
import Group6 from '../../../../public/Group6.png';
import SectionBanner from '../../../../public/SectionBanner.jpg';

const slides = [
  {
    id: 1,
    title: 'Web design & development',
    description:
      'We create responsive, user-friendly websites tailored to your brand. From wireframes to deployment, our team ensures seamless performance across devices. We use the latest technologies to build scalable solutions with modern UI and intuitive UX that boost engagement and conversions.',
    bannerImage: SectionBanner,
    illustration: Group1,
  },
  {
    id: 2,
    title: 'Mobile app development',
    description:
      'Build cross-platform mobile apps that deliver native performance using React Native and Flutter. Our apps are optimized for both Android and iOS platforms and offer excellent usability, speed, and design — ensuring users love and return to your app.',
    bannerImage: SectionBanner,
    illustration: Group2,
  },
  {
    id: 3,
    title: 'E-commerce solutions',
    description:
      'Launch scalable, secure online stores with Shopify, WooCommerce, or custom platforms. We handle payment gateway integration, inventory management, and responsive design so you can focus on selling more and managing less.',
    bannerImage: SectionBanner,
    illustration: Group3,
  },
  {
    id: 4,
    title: 'UI/UX design',
    description:
      'We craft beautiful, intuitive interfaces using Figma, Adobe XD, and more. Our design process focuses on usability, accessibility, and delightful user experiences to maximize customer satisfaction and conversions.',
    bannerImage: SectionBanner,
    illustration: Group4,
  },
  {
    id: 5,
    title: 'SEO & marketing',
    description:
      'Boost your visibility with expert SEO, Google Ads, and targeted digital marketing. We optimize content, structure, and performance to help your site rank higher and bring in the right audience.',
    bannerImage: SectionBanner,
    illustration: Group5,
  },
  {
    id: 6,
    title: 'Cloud & DevOps',
    description:
      'Deploy scalable apps using AWS, Docker, CI/CD, and modern cloud technologies. We help you automate deployments, improve uptime, and scale efficiently with best practices in DevOps and cloud engineering.',
    bannerImage: SectionBanner,
    illustration: Group6,
  },
];

export default function ServiceBanner() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const timerRef = useRef(null);

  const resetTimer = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % slides.length);
    }, 6000);
  };

  useEffect(() => {
    resetTimer();
    return () => clearInterval(timerRef.current);
  }, []);

  const handleManualSlide = (index) => {
    setCurrentIndex(index);
    resetTimer();
  };

  const currentSlide = slides[currentIndex];

  return (
    <div className="w-full">
      {/* Banner */}
      <div className="relative w-full h-[400px] md:h-[500px] bg-white text-white flex items-center justify-start overflow-hidden px-8 md:px-16">
        <div className="absolute inset-0">
          <Image
            src={currentSlide.bannerImage}
            alt={currentSlide.title}
            fill
            priority
          />
        </div>
        <div className="relative z-10 text-left">
          <h2 className="text-3xl md:text-5xl font-semibold capitalize">
            <span className="text-white">
              {currentSlide.title.charAt(0).toUpperCase() + currentSlide.title.slice(1)}
            </span>
          </h2>
        </div>

        {/* Carousel indicators */}
        <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex space-x-2 z-10">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => handleManualSlide(index)}
              className={`transition-all duration-200 rounded-full ${
                index === currentIndex
                  ? 'w-8 h-3 bg-blue-600'
                  : 'w-3 h-3 bg-gray-300 hover:bg-gray-400'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>

      {/* Content Section */}
      <div className="max-w-6xl bg- white mx-auto px-4 py-12 grid md:grid-cols-2 gap-10 items-center">
        <div>
          <p className="text-gray-700 leading-relaxed text-lg">{currentSlide.description}</p>
          <button className="mt-6 px-6 py-3 bg-[#F76680] text-white rounded-md shadow hover:bg-pink-600 transition-all">
            Enquiry
          </button>
        </div>
        <div className="flex justify-center">
          {currentSlide.illustration && (
            <Image
              src={currentSlide.illustration}
              alt={currentSlide.title}
              width={400} 
              height={240}
              className="object-contain"
            />
          )}
        </div>
      </div>
    </div>
  );
}
