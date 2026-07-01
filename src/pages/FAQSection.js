import React, { useState } from "react";
import "./FAQSection.css";

const FAQSection = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  const faqs = [
    {
      question: "What is Skill Nest?",
      answer: "Skill Nest is a platform that connects clients with skilled tradespeople for various services.",
    },
    {
      question: "How do I post a job?",
      answer: "Simply sign in, navigate to the 'Post a Job' section, and fill out the job details.",
    },
    {
      question: "How does the payment system work?",
      answer: "We use a secure escrow system to ensure payments are only released after job completion.",
    },
    {
      question: "Can I rate and review workers?",
      answer: "Yes, you can rate and review workers after the job is completed.",
    },
  ];

  return (
    <section className="faq-section">
      <h2>Frequently Asked Questions</h2>
      <div className="faq-list">
        {faqs.map((faq, index) => (
          <div key={index} className="faq-item">
            <h3 onClick={() => toggleFAQ(index)}>
              {faq.question}
              <span>{activeIndex === index ? "−" : "+"}</span>
            </h3>
            {activeIndex === index && <p>{faq.answer}</p>}
          </div>
        ))}
      </div>
    </section>
  );
};

export default FAQSection;
