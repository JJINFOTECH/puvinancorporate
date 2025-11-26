import React from 'react';
import { Monitor, Smartphone, Palette, FileText, ShoppingCart, TrendingUp } from 'lucide-react';

export default function ServicesSection() {
  const services = [
    {
      id: 1,
      title: 'Web Design & Development',
      description: 'Node JS, React JS, PHP, JAVA and Python.',
      icon: <Monitor className="w-12 h-12 text-white" />,
      iconColor: 'from-blue-500 to-purple-500',
      borderColor: 'border-blue-100'
    },
    {
      id: 2,
      title: 'Mobile app Development',
      description: 'Android, iOS and cross platform mobile application development.',
      icon: <Smartphone className="w-12 h-12 text-white" />,
      iconColor: 'from-pink-500 to-purple-500',
      borderColor: 'border-purple-100'
    },
    {
      id: 3,
      title: 'UI/UX Design',
      description: 'Amazing user experiences through UI/UX design, wireframing, and prototyping for seamless Visual Design.',
      icon: <Palette className="w-12 h-12 text-white" />,
      iconColor: 'from-green-500 to-blue-500',
      borderColor: 'border-green-100'
    },
    {
      id: 4,
      title: 'Enterprise Application',
      description: 'An enterprise application built for the business organization environment.',
      icon: <FileText className="w-12 h-12 text-white" />,
      iconColor: 'from-yellow-500 to-pink-500',
      borderColor: 'border-yellow-100'
    },
    {
      id: 5,
      title: 'E-Commerce Development',
      description: 'A humanized eCommerce portal for an unsurpassed shopping experience.',
      icon: <ShoppingCart className="w-12 h-12 text-white" />,
      iconColor: 'from-red-500 to-yellow-500',
      borderColor: 'border-red-100'
    },
    {
      id: 6,
      title: 'Digital Marketing',
      description: 'Digital marketing services that build connected brands.',
      icon: <TrendingUp className="w-12 h-12 text-white" />,
      iconColor: 'from-purple-500 to-blue-500',
      borderColor: 'border-indigo-100'
    }
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 py-12 bg-blue-50">
      {/* Header */}
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold text-gray-800 mb-2">
          Services we offer
        </h2>
        <div className="w-36 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto"></div>
      </div>

      {/* Services Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((service) => (
          <div
            key={service.id}
            className={`bg-white ${service.borderColor} border-2 rounded-lg p-8 text-center hover:shadow-lg transition-shadow duration-300 h-72 flex flex-col justify-between`}
          >
            <div>
              {/* Icon with gradient background */}
              <div className={`flex justify-center mb-4`}>
                <div className={`bg-gradient-to-r ${service.iconColor} rounded-full p-3`}>
                  {service.icon}
                </div>
              </div>
              
              {/* Title */}
              <h3 
                className="text-lg font-semibold mb-3 bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent"
              >
                {service.title}
              </h3>
            </div>
            
            {/* Description */}
            <p className="text-[15px] text-gray-600 font-semibold leading-relaxed">
              {service.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};