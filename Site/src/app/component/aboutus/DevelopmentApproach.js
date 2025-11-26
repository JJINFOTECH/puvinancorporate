'use client';

import Image from 'next/image';
import Rocket from '../../../../public/Rocket.png';
import Shield from "../../../../public/Shield.png";
import Success from "../../../../public/Success.png";
import Lock from "../../../../public/Lock.png";
import Heart from "../../../../public/Heart.png";
import Code from "../../../../public/Code.png";

const features = [
  {
    iconSrc: Rocket,
    title: 'UX Driven Engineering',
    description:
      'Unlike other companies, we are a UX first development company. Projects are driven by designers and they make sure design and experiences translate to code.',
    bgColor: 'bg-[#29272E]',
  },
  {
    iconSrc: Code,
    title: 'Developing Shared Understanding',
    description:
      'Unlike other companies, we are a UX first development company. Projects are driven by designers and they make sure design and experiences translate to code.',
    bgColor: 'bg-[#68DBF2]',
  },
  {
    iconSrc: Heart,
    title: 'Proven Experience and Expertise',
    description:
      'Unlike other companies, we are a UX first development company. Projects are driven by designers and they make sure design and experiences translate to code.',
    bgColor: 'bg-[#FF92AE]',
  },
  {
    iconSrc: Shield,
    title: 'Security & Intellectual Property (IP)',
    description:
      'Unlike other companies, we are a UX first development company. Projects are driven by designers and they make sure design and experiences translate to code.',
    bgColor: 'bg-[#24E795]',
  },
  {
    iconSrc: Success,
    title: 'Code Reviews',
    description:
      'Unlike other companies, we are a UX first development company. Projects are driven by designers and they make sure design and experiences translate to code.',
    bgColor: 'bg-[#FFEF5E]',
  },
  {
    iconSrc: Lock,
    title: 'Quality Assurance & Testing',
    description:
      'Unlike other companies, we are a UX first development company. Projects are driven by designers and they make sure design and experiences translate to code.',
    bgColor: 'bg-[#57007B]',
  },
];

export default function DevelopmentApproach() {
  return (
    <section className="w-full bg-[#f9f9fb] py-16 px-6 md:px-12">
      <div className="text-center mb-12">
        <div className="h-1 w-12 bg-purple-600 mx-auto mb-3 rounded-full" />
        <h2 className="text-xl md:text-2xl text-gray-800">
          Our design and <br />
          <span className="font-bold">development approach</span>
        </h2>
      </div>

      <div className="grid gap-6 md:grid-cols-2 max-w-6xl mx-auto">
        {features.map((feature, index) => (
          <div
            key={index}
            className="bg-white border border-gray-200 rounded-lg p-6 flex space-x-4 items-start shadow-sm"
          >
            <div className={`p-3 rounded-md w-14 h-8 flex items-center justify-center ${feature.bgColor}`}>

              <Image
                src={feature.iconSrc}
                alt={feature.title}
                width={32}
                height={32}
                className="object-contain"
              />
            </div>
            <div>
              <h3 className="text-gray-900 font-semibold mb-1">{feature.title}</h3>
              <p className="text-sm text-gray-600">{feature.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
