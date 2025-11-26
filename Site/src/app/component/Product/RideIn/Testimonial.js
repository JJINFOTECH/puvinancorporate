'use client';

import { useState } from 'react';
import Image from 'next/image';
import Group1 from "../../../../../public/Group1.png";
import { FaStar, FaChevronLeft, FaChevronRight, FaQuoteLeft, FaQuoteRight } from 'react-icons/fa';


const testimonials = [
  {
    id: 1,
    name: 'Imran Khan',
    title: 'Software Engineer',
    image: Group1, 
    review:
      'Without any doubt I recommend Puvinan as one of the best web design and digital marketing agencies. One of the best agencies I’ve came across so far. Wouldn’t be hesitated to introduce their work to someone else.',
  },
  {
    id: 2,
    name: 'Romeena De Silva',
    title: 'Junior Consultant',
    image: Group1,
    review: 'Great experience working with Puvinan team. Very creative and committed!',
  },
  {
    id: 3,
    name: 'Romeena De Silva',
    title: 'Junior Consultant',
    image: Group1,
    review: 'Highly satisfied with the outcome. Timely delivery and amazing UI/UX!',
  },
  {
    id: 4,
    name: 'Romeena De Silva',
    title: 'Junior Consultant',
    image: Group1,
    review: 'Exceptional work! I would definitely recommend them for future projects.',
  },
];

export default function Testimonial() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const current = testimonials[currentIndex];

  return (
    <section className="bg-[#f5f8fc] py-16 px-6 md:px-20 text-center relative">
      {/* Section Title */}
      <div className="mb-10">
        <div className="h-1 w-12 bg-purple-600 mx-auto mb-3 rounded-full" />
        <h2 className="text-xl md:text-2xl text-gray-800">
          Why customers love <br />
          <span className="font-bold">working with us</span>
        </h2>
      </div>

      {/* Main Quote */}
      <div className="max-w-3xl mx-auto text-gray-700 text-sm md:text-base italic relative">
        <FaQuoteLeft className="text-purple-600 inline-block mr-2 text-lg" />
        {current.review}
        <FaQuoteRight className="text-purple-600 inline-block ml-2 text-lg" />
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={prevTestimonial}
        className="absolute left-4 md:left-16 top-1/2 transform -translate-y-1/2 bg-white border border-purple-600 text-purple-600 p-2 rounded-full shadow-md hover:bg-purple-100"
      >
        <FaChevronLeft />
      </button>
      <button
        onClick={nextTestimonial}
        className="absolute right-4 md:right-16 top-1/2 transform -translate-y-1/2 bg-white border border-purple-600 text-purple-600 p-2 rounded-full shadow-md hover:bg-purple-100"
      >
        <FaChevronRight />
      </button>

      {/* Avatar List */}
      <div className="mt-12 flex justify-center gap-6 flex-wrap">
        {testimonials.map((person, index) => (
          <div
            key={person.id}
            className={`flex flex-col items-center transition-all ${
              index === currentIndex ? 'scale-110' : 'opacity-60'
            }`}
          >
            <Image
              src={person.image}
              alt={person.name}
              width={72}
              height={72}
              className="rounded-full object-cover border-2 border-purple-400"
            />
            {/* Stars */}
            <div className="flex mt-2 text-yellow-400">
              {[...Array(5)].map((_, i) => (
                <FaStar key={i} />
              ))}
            </div>
            <p className="text-sm font-semibold mt-1">{person.name}</p>
            <p className="text-xs text-gray-500">{person.title}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
