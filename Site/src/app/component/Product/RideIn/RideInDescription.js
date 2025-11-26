'use client';

import Image from 'next/image';
import RideInLogo from '../../../../../public/RideInLogo.png';

export default function RideInDescription() {
  return (
    <section className="flex flex-col md:flex-row items-center justify-between px-6 md:px-24 py-12 bg-white">
      {/* Left Side - Text */}
      <div className="md:w-1/2 space-y-6 mb-10 md:mb-0">
        <p className="text-gray-800 text-sm md:text-base leading-relaxed">
          RideIn Cabs, offered by Puvinan Infotech, is a platform established to provide call taxi services across urban and rural areas. It is an agent-based call taxi system that enables agents and drivers to collaboratively deliver reliable and fair taxi services to the public. The platform offers excellent earning opportunities for both agents and drivers.
          RideIn ensures smooth coordination and transparent income management among drivers, customers, and agents. With a user-friendly mobile application, real-time tracking, secure payment options, and efficient ride management, it enhances convenience and trust. By leveraging modern technology and a scalable business model, RideIn Cabs creates sustainable income opportunities for local entrepreneurs.
          With the potential to earn more than ₹10,00,000 per month, RideIn Cabs reflects Puvinan Infotech’s vision of innovation, job creation, and digital transformation in the transportation sector — making travel simpler, safer, and more efficient for everyone.
        </p>
        <button className="bg-[#F76680] hover:bg-pink-600 text-white text-sm font-semibold px-5 py-2 rounded-md shadow">
          Enquiry
        </button>
      </div>

      {/* Right Side - Logo Image */}
      <div className="md:w-1/3 flex justify-center">
        <Image
          src={RideInLogo}
          alt="RideIn Logo"
          width={300}
          height={300}
          className="object-contain"
          priority
        />
      </div>
    </section>
  );
}
