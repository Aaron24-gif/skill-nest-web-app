import React, { useState, useEffect } from "react";

const StatsSection = () => {
  const [stats, setStats] = useState({
    jobsPosted: 0,
    workersOnline: 0,
    satisfactionRate: 0,
  });

  useEffect(() => {
    // Simulate fetching stats dynamically
    const fetchStats = () => {
      setTimeout(() => {
        setStats({
          jobsPosted: 1200,
          workersOnline: 85,
          satisfactionRate: 97,
        });
      }, 1000);
    };

    fetchStats();
  }, []);

  return (
    <div className="bg-white py-16">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <h2 className="text-3xl font-bold text-gray-800 mb-10">Our Achievements</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
          <div className="p-6 bg-gray-50 rounded-2xl shadow-md hover:shadow-lg transition">
            <h3 className="text-4xl font-extrabold text-indigo-600">{stats.jobsPosted}+</h3>
            <p className="text-gray-600 mt-2">Jobs Posted</p>
          </div>
          <div className="p-6 bg-gray-50 rounded-2xl shadow-md hover:shadow-lg transition">
            <h3 className="text-4xl font-extrabold text-indigo-600">{stats.workersOnline}</h3>
            <p className="text-gray-600 mt-2">Workers Online</p>
          </div>
          <div className="p-6 bg-gray-50 rounded-2xl shadow-md hover:shadow-lg transition">
            <h3 className="text-4xl font-extrabold text-indigo-600">{stats.satisfactionRate}%</h3>
            <p className="text-gray-600 mt-2">Client Satisfaction</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StatsSection;
