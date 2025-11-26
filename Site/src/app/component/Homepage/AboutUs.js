'use client';

import Image from "next/image";
import CompanyImage from "../../../../public/aboutimg.png"; 
import Link from "next/link";

export default function AboutUs() {
  return (
    <section className="bg-white pl-8 mb-3 mt-2">
      <div className="container mx-auto flex flex-col md:flex-row items-center gap-12 px-4">
        <div className="md:w-1/2">
            <div className="text-center mb-12 cursor-pointer">
                <h2 className="text-3xl font-bold text-gray-800 mb-2">
                <Link
                href="/pages/about"
                > 
                  About Us
                </Link> 
                </h2>
                <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto"></div>
            </div>
          
          <p className="text-2xl text-gray-600 mb-4 font-bold">
            We are committed to providing our customers with exceptional.
          </p>
          <p className="text-gray-700 mb-6 text-lg">
            At Puvinan Infotech, we believe great products are built by
            great teams. We are a passionate group of professionals dedicated
            to turning your vision into reality with top-tier development
            services. Specializing in mobile app development, web design and
            development, and software testing, we empower businesses to succeed
            in the digital era. Our mission is to deliver innovative,
            high-quality solutions that drive your success. Let's create
            something amazing together!
          </p>
          <button className="bg-blue-600 text-white px-6 py-2 rounded-md shadow-lg hover:bg-blue-700 mb-3">
           <Link href='/pages/about'> Know More</Link>
          </button>
        </div>
        <div className="md:w-1/2">
          <Image
            src={CompanyImage}
            alt="About Our Company"
            width={500}
            height={400}
            className="rounded-lg shadow-md"
          />
        </div>
      </div>
    </section>
  );
}
