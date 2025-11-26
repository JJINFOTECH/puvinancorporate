import Image from "next/image";
import Refresh from "../../../../public/refresh.png";
import Grade from "../../../../public/grade.png";
import People from "../../../../public/people.png";
import Price from "../../../../public/price.png";

export default function Benefits() {
  const benefit = [
    {
      icon: People,
      title: "Team work",
      description:
        "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry.",
      bg: "bg-blue-100",
    },
    {
      icon: Refresh,
      title: "Secured Future",
      description:
        "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry.",
      bg: "bg-green-100",
    },
    {
      icon: Price,
      title: "Learning Opportunity",
      description:
        "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry.",
      bg: "bg-indigo-100",
    },
    {
      icon: Grade,
      title: "Upgrade Skills",
      description:
        "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry.",
      bg: "bg-pink-100",
    },
  ];

  return (
    <div className="flex items-center justify-center px-4 py-20 bg-white">
      <div className="max-w-7xl w-full grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
        {/* Left Content */}
        <div>
          <p className="text-sm font-semibold text-gray-600 uppercase mb-2">
            Benefits
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 leading-snug">
            Why you Should Join Our <br /> Awesome Team
          </h2>
          <p className="text-gray-600 leading-relaxed">
            We want to feel like home when you are working at JMC(Japan
            Marketing & Consultancy Limited) & for that we have curated a great
            set of benefits for you! It all starts with the free lunch!
          </p>
        </div>

        {/* Right Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
          {benefit.map((benefites, idx) => (
            <div key={idx} className="flex items-start space-x-4">
              <div className={`p-3 rounded ${benefites.bg}`}>
                <Image
                  src={benefites.icon}
                  alt={benefites.title}
                  width={64}
                  height={64}
                />
              </div>
              <div>
                <h4 className="font-semibold text-base text-gray-800">
                  {benefites.title}
                </h4>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {benefites.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
