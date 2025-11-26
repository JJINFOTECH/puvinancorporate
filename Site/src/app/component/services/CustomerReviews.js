'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import ReviewImage from '../../../../public/rideinreview.png'; 

const slides = [
    {
        id: 1,
        title: 'RideIn',
        description: `Lorem Ipsum has been the industry's standard dummy text ever since the 1500s,
When an unknown printer took a galley of type and scrambled it to make a type specimen book.
It has survived not only five centuries, but also the leap into electronic typesetting,
Remaining essentially unchanged.`,
        image: ReviewImage,
    },
//     {
//         id: 2,
//         title: 'Shanthi Saree',
//         description: `AppX helps users connect globally. The interface is clean, modern, and user-friendly.
// We've received countless compliments about the intuitive flow and experience.`,
//         image: ReviewImage,
//     },
//     {
//         id: 3,
//         title: 'SparkPlug',
//         description: `FitLife transformed the way users track fitness. From step counts to nutrition logs,
// Everything is seamless. We’re proud to power over 100k downloads.`,
//         image: ReviewImage,
//     },
];

export default function CustomerReviews() {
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

    const handleDotClick = (index) => {
        setCurrentIndex(index);
        resetTimer();
    };

    const currentSlide = slides[currentIndex];

    return (
        <div className="bg-[#f5faff] py-16 px-4 md:px-20">
            {/* Gradient Underlined Heading */}
            <div className="text-center mb-10">
                <h2 className="text-3xl md:text-4xl font-semibold text-gray-800 inline-block relative">
                    <span className="relative inline-block">

                        Customer Reviews

                        <span className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-[60%] h-1 bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 rounded-full" />
                    </span>
                </h2>
            </div>

            {/* Slide Content */}
            <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">
                {/* Text Section */}
                <div>

                    <span className="text-2xl font-bold -mt-8 inline-block bg-gradient-to-r from-blue-500 to-purple-600 text-transparent bg-clip-text">
                        {currentSlide.title}
                    </span>

                    <p className="text-gray-700 leading-relaxed whitespace-pre-line text-justify">
                        {currentSlide.description}
                    </p>
                </div>

                {/* Image Section */}
                <div className="flex justify-center">
                    <div className="bg-blue-100 p-4 rounded-xl shadow">
                        <Image
                            src={currentSlide.image}
                            alt={currentSlide.title}
                            width={360}
                            height={300}
                            className="object-contain"
                        />
                    </div>
                </div>
            </div>

            {/* Carousel Dots */}
            <div className="flex justify-center mt-10 space-x-2">
                {slides.map((_, index) => (
                    <button
                        key={index}
                        onClick={() => handleDotClick(index)}
                        className={`transition-all duration-200 rounded-full ${index === currentIndex
                            ? 'w-8 h-3 bg-indigo-600'
                            : 'w-3 h-3 bg-gray-300 hover:bg-gray-400'
                            }`}
                    />
                ))}
            </div>
        </div>
    );
}
