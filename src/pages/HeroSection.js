import React from "react";
import { FaCode, FaPaintBrush, FaHammer } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const HeroSection = () => {
  const navigate = useNavigate();

  return (
    <section className="relative overflow-hidden bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 text-white py-20 px-6 md:px-12">
      {/* Decorative Blobs */}
      <div className="absolute -top-20 -left-20 w-72 h-72 bg-pink-400 rounded-full mix-blend-multiply filter blur-3xl opacity-30"></div>
      <div className="absolute top-40 -right-20 w-72 h-72 bg-yellow-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30"></div>
      <div className="absolute bottom-0 left-1/2 w-72 h-72 bg-indigo-400 rounded-full mix-blend-multiply filter blur-3xl opacity-30"></div>

      <div className="relative max-w-7xl mx-auto flex flex-col items-center text-center">
        <h1 className="text-4xl md:text-6xl font-extrabold mb-6 leading-tight drop-shadow-lg">
          Your Hand Trade Solution
        </h1>
        <p className="text-lg md:text-xl mb-8 max-w-2xl">
          Seamlessly connect with professionals to bring your ideas to life.
        </p>

        <div className="flex gap-4 mb-12">
          <button
            onClick={() => navigate("/marketplace")}
            className="px-6 py-3 bg-white text-indigo-700 font-semibold rounded-xl shadow hover:bg-gradient-to-r hover:from-indigo-500 hover:to-purple-500 hover:text-white transition"
          >
            Explore Services
          </button>
          <button
            onClick={() => navigate("/post-job")}
            className="px-6 py-3 bg-yellow-400 text-gray-900 font-semibold rounded-xl shadow hover:bg-yellow-300 transition"
          >
            Post a Job
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mt-8">
          <div className="flex flex-col items-center">
            <FaCode size={50} className="mb-2 text-yellow-300" />
            <p className="font-medium">Web Development</p>
          </div>
          <div className="flex flex-col items-center">
            <FaPaintBrush size={50} className="mb-2 text-pink-200" />
            <p className="font-medium">Design</p>
          </div>
          <div className="flex flex-col items-center">
            <FaHammer size={50} className="mb-2 text-green-300" />
            <p className="font-medium">Repairs</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
