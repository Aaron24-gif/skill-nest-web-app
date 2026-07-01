import React from "react";
import { FaClipboardList, FaUsers, FaMoneyBillWave } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const HowItWorksSection = () => {
  const navigate = useNavigate();

  const steps = [
    {
      id: 1,
      title: "Post a Job",
      desc: "Tell us what you need — add title, details, budget and deadline. Clients post jobs in minutes.",
      icon: <FaClipboardList className="w-8 h-8" />,
      accent: "bg-indigo-100 text-indigo-700",
    },
    {
      id: 2,
      title: "Review & Hire",
      desc: "Workers apply with proposals. Review applicants, chat, and choose the best fit.",
      icon: <FaUsers className="w-8 h-8" />,
      accent: "bg-purple-100 text-purple-700",
    },
    {
      id: 3,
      title: "Secure Payment",
      desc: "Client pays into escrow (Paystack). Release payment when work is done — minus platform fee.",
      icon: <FaMoneyBillWave className="w-8 h-8" />,
      accent: "bg-green-100 text-green-700",
    },
  ];

  return (
    <section className="py-16 px-6 sm:px-10 lg:px-20 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-10">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900">
            How Skill Nest Works
          </h2>
          <p className="mt-3 text-gray-600 max-w-2xl mx-auto">
            Simple, secure, and built for trades — post, hire, and pay with confidence.
          </p>
        </div>

        <div className="relative">
          {/* Steps grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            {steps.map((s) => (
              <div
                key={s.id}
                className="bg-gray-50 rounded-2xl p-6 shadow-md hover:shadow-xl transition transform hover:-translate-y-1"
                aria-labelledby={`how-step-${s.id}`}
              >
                <div className="flex items-center space-x-4">
                  <div
                    className={`flex items-center justify-center w-14 h-14 rounded-xl ${s.accent} flex-shrink-0`}
                    aria-hidden
                  >
                    {s.icon}
                  </div>

                  <div>
                    <div className="flex items-center space-x-3">
                      <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-orange-400 text-white font-bold">
                        {s.id}
                      </span>
                      <h3
                        id={`how-step-${s.id}`}
                        className="text-lg font-semibold text-gray-900"
                      >
                        {s.title}
                      </h3>
                    </div>
                    <p className="mt-3 text-gray-600 text-sm">{s.desc}</p>
                  </div>
                </div>

                {/* small CTA per card (optional) */}
                <div className="mt-6">
                  {s.id === 1 ? (
                    <button
                      onClick={() => navigate("/post-job")}
                      className="inline-flex items-center px-4 py-2 rounded-xl bg-orange-400 text-white font-semibold hover:bg-orange-300 transition"
                    >
                      Post a Job
                    </button>
                  ) : s.id === 2 ? (
                    <button
                      onClick={() => navigate("/my-jobs")}
                      className="inline-flex items-center px-4 py-2 rounded-xl border border-indigo-200 text-indigo-700 font-semibold hover:bg-indigo-50 transition"
                    >
                      View Applicants
                    </button>
                  ) : (
                    <button
                      onClick={() => navigate("/pricing")}
                      className="inline-flex items-center px-4 py-2 rounded-xl bg-indigo-600 text-white font-semibold hover:bg-indigo-500 transition"
                    >
                      Learn about Payments
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Decorative connector for wide screens */}
          <div className="hidden sm:block absolute left-0 right-0 top-1/2 transform -translate-y-1/2 pointer-events-none">
            <div className="max-w-6xl mx-auto">
              <div className="h-0.5 bg-gradient-to-r from-transparent via-gray-300 to-transparent"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
