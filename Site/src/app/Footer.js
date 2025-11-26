'use client'

import Image from 'next/image';
import React from 'react';
import puvinan_logo from "../../public/puvinan_logo.png";
import Link from 'next/link';
import { LuLinkedin } from "react-icons/lu";
import { BiLogoGmail } from "react-icons/bi";
import { FaXTwitter } from "react-icons/fa6";
import { FaFacebookSquare } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaPhoneAlt } from "react-icons/fa";
import { FaLocationDot } from "react-icons/fa6";


export default function Footer() {
    return (
        <footer className="py-12 px-4 relative min-h-[300px]" style={{ backgroundColor: '#FFF9D9' }}>
            <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="text-center md:text-left">
                    {/* <p className="text-gray-700 text-base leading-relaxed mb-4">
                        A JOURNEY TO SUNRISE 
                    </p> */}
                    <div className="h-24 w-60 mx-auto md:mx-0 mb-4">
                        <Image
                            src={puvinan_logo}
                            alt="Puvinan Infotech Logo"
                            width={380}
                            height={300}
                            className="object-contain"
                            priority
                        />
                    </div>
                    <div className="flex gap-2 ml-5">
                        {/* LinkedIn */}
                        <Link
                            href=""
                            target="_blank"
                            rel="noopener noreferrer"
                            className="bg-white p-2 rounded-3xl shadow-gray-200 border-1 shadow-2xs border-gray-500 hover:scale-100 cursor-pointer"
                        >
                            <LuLinkedin size={20} color="black" />
                        </Link>

                        {/* Gmail */}
                        <Link
                            href="mailto:business@puvinan.com"
                            className="bg-white p-2 rounded-3xl shadow-gray-200 border-1 shadow-2xs border-gray-500 hover:scale-100 cursor-pointer"
                        >
                            <BiLogoGmail size={20} color="black" />
                        </Link>

                        {/* Twitter (X) */}
                        <Link
                            href="https://x.com/puvinaninfotech"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="bg-white p-2 rounded-3xl shadow-gray-200 border-1 shadow-2xs border-gray-500 hover:scale-100 cursor-pointer"
                        >
                            <FaXTwitter size={20} color="black" />
                        </Link>

                        {/* Facebook */}
                        <Link
                            href=""
                            target="_blank"
                            rel="noopener noreferrer"
                            className="bg-white p-2 rounded-3xl shadow-gray-200 border-1 shadow-2xs border-gray-500 hover:scale-100 cursor-pointer"
                        >
                            <FaFacebookSquare size={20} color="black" />
                        </Link>

                        {/* Instagram */}
                        <Link
                            href="https://www.instagram.com/puvinaninfotech_official/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="bg-white p-2 rounded-3xl shadow-gray-200 border-1 shadow-2xs border-gray-500 hover:scale-100 cursor-pointer"
                        >
                            <FaInstagram size={20} color="black" />
                        </Link>
                    </div>
                </div>

                <div className="text-center">
                    <a
                        href="#"
                        className="text-gray-700 font-bold text-2xl block mb-2"
                    >
                        Links
                    </a>
                    <div className="space-y-1">
                        <Link
                            href="/pages/about"
                            className="text-gray-900 font-medium text-base block mb-1 transition-transform duration-300 hover:translate-x-1 hover:text-blue-600"
                        >
                            About Us
                        </Link>
                        <Link
                            href="/pages/services"
                            className="text-gray-900 font-medium text-base block mb-1 transition-transform duration-300 hover:translate-x-1 hover:text-blue-600"
                        >
                            Services
                        </Link>
                        <Link
                            href="/pages/careers"
                            className="text-gray-900 font-medium text-base block transition-transform duration-300 hover:translate-x-1 hover:text-blue-600"
                        >
                            Careers
                        </Link>
                    </div>
                </div>

                <div className="text-center md:text-left">
                    <a href="#" className="text-gray-700 ml-2 text-2xl font-bold block mb-2">
                        Operating In
                    </a>
                    <div className='flex -ml-4 '>
                        <div className='mr-3'>
                            <FaLocationDot size={26} color='black' />

                        </div>
                        <div>
                            <p className="text-gray-700 text-base leading-relaxed mb-4 hover:text-green-900">
                                <Link
                                    href='https://maps.app.goo.gl/81G6uBqC8YRQqzZCA'
                                >
                                    Plat no 68, Golden friends smart City, Poonamallee, Nazarathpettai, Chennai, Tamil Nadu 600123
                                </Link>
                            </p>
                        </div>
                    </div>

                    <div className="mb-4 flex -ml-3">
                        <div className='mr-3'>
                            <FaPhoneAlt size={20} color='black' />
                        </div>
                        <div>
                            <a href="tel:6383073045" className="text-gray-900 font-medium text-base">
                                6383073045
                            </a>
                        </div>

                    </div>
                </div>
            </div>

            <div className="absolute bottom-8 left-0 right-0 text-center">
                <div className="text-gray-600 text-sm">
                    © 2025 Copyrights reserved by Puvinan Infotech
                </div>
            </div>
        </footer>
    );
}
