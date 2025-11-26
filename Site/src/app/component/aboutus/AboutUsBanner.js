'use client';

import Image from 'next/image';
import BackgroundImg from '../../../../public/AboutusBanner.jpg';

export default function AboutUsBanner() {
  return (
    <section className="relative h-screen md:h-[512px] w-full overflow-hidden">
      {/* Background Image */}
      <Image
        src={BackgroundImg}
        alt="Office background"
        fill
        className="object-cover object-center z-0"
        priority
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/50 z-10" />

      {/* Text Content */}
      <div className="absolute inset-0 flex items-center px-6 md:px-24 z-20">
        <div className="text-white max-w-xl space-y-4">
          <h1 className="text-xl md:text-2xl font-semibold">Welcome To</h1>
          <h2 className="text-2xl md:text-4xl font-bold">Puvinan Infotech</h2>
          <p className="text-sm md:text-base font-medium">
            We are committed to providing<br />
            our customers with exceptional.
          </p>
        </div>
      </div>
    </section>
  );
}
