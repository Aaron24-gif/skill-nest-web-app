import React from "react";
import { FaHammer, FaWater, FaBolt, FaPaintRoller, FaWrench, FaLeaf } from "react-icons/fa";

const services = [
  {
    id: 1,
    title: "Carpentry",
    description: "Expert carpentry services for custom furniture and repairs.",
    icon: <FaHammer className="text-4xl text-blue-600" />,
  },
  {
    id: 2,
    title: "Plumbing",
    description: "Professional plumbing solutions for all your water needs.",
    icon: <FaWater className="text-4xl text-blue-500" />,
  },
  {
    id: 3,
    title: "Electrical Work",
    description: "Licensed electricians for residential and commercial jobs.",
    icon: <FaBolt className="text-4xl text-yellow-500" />,
  },
  {
    id: 4,
    title: "Painting",
    description: "Transform your space with our professional painting services.",
    icon: <FaPaintRoller className="text-4xl text-green-500" />,
  },
  {
    id: 5,
    title: "Mechanical Repairs",
    description: "Reliable mechanical services for vehicles and machinery.",
    icon: <FaWrench className="text-4xl text-gray-700" />,
  },
  {
    id: 6,
    title: "Landscaping",
    description: "Beautiful landscaping services to enhance your outdoor space.",
    icon: <FaLeaf className="text-4xl text-green-600" />,
  },
];

const ServicesSection = () => {
  return (
    <div className="py-16 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <h2 className="text-3xl font-bold text-gray-800 mb-12">Our Services</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => (
            <div
              key={service.id}
              className="bg-white rounded-2xl shadow-md p-8 flex flex-col items-center hover:shadow-lg hover:scale-105 transition-transform duration-300"
            >
              <div className="mb-4">{service.icon}</div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">{service.title}</h3>
              <p className="text-gray-600">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ServicesSection;
