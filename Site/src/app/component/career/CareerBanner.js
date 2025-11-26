import Image from 'next/image'
import Career from "../../../../public/Career.png";

export default function CareerBanner() {
  return (
    <div className="relative h-screen md:h-[512px] w-full overflow-hidden">
      {/* Background Image */}
      <Image
        src={Career}
        alt="Career Background"
        fill
       className="object-cover object-center z-0"
        priority
      />
      </div>
  );
}
