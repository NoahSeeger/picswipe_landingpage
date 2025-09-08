'use client';

import { useState } from 'react';

const faqs = [
  {
    question: "What is brainrot?",
    answer: "Brainrot is a screen time control app that helps you reduce phone usage through a unique social approach. It leverages the addictive mechanics that steal your time to give you your life back on average of 1 hour 5 minute daily."
  },
  {
    question: "How much does brainrot cost?",
    answer: "Brainrot is free to download but requires a subscription to access all features. Subscription prices range from $2.99 to $49.99 depending on the plan you choose as mentioned in our privacy policy/terms of service."
  },
  {
    question: "How does brainrot protect my privacy?",
    answer: "We take your privacy seriously. All data is processed locally on your device when possible, and we never sell your personal information to third parties."
  },
  {
    question: "I'm having issues blocking/unblocking apps",
    answer: "If you're experiencing issues with app blocking, please make sure you've granted all necessary permissions in your device settings."
  },
  {
    question: "Why is my estimated screen time inaccurate?",
    answer: "Screen time estimates may vary based on your device's reporting system. We continuously work to improve accuracy across all platforms."
  },
  {
    question: "Why is my health score so low?",
    answer: "Your health score is calculated based on multiple factors including usage patterns and app categories. Lower scores indicate areas for improvement."
  },
  {
    question: "How do I customize my screen time goal?",
    answer: "You can set your daily screen time goal in the app's settings section. We recommend starting with realistic goals and gradually reducing them."
  },
  {
    question: "What devices and OS versions does brainrot support?",
    answer: "Brainrot requires iOS 14 or later and is compatible with iPhone and iPad. Android support is coming soon - join our waitlist to be notified."
  },
  {
    question: "Is brainrot available for Android?",
    answer: "Android support is currently in development. Join our waitlist to be the first to know when it's available."
  },
  {
    question: "Which apps and websites can brainrot block?",
    answer: "Brainrot can block most social media apps and websites. The specific apps available for blocking may vary by device and OS version."
  }
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="px-6 py-16 bg-gray-50">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">brainrot FAQ</h2>
          <p className="text-gray-600">Everything you need to know about reclaiming your day</p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div key={index} className="bg-white rounded-lg border border-gray-200 overflow-hidden transition-all duration-200 hover:shadow-md">
              <button
                className="w-full px-6 py-4 text-left flex justify-between items-center hover:bg-gray-50 transition-colors duration-200"
                onClick={() => toggleFAQ(index)}
              >
                <span className="font-medium text-gray-900 pr-4">{faq.question}</span>
                <span className="text-gray-400 flex-shrink-0 transition-transform duration-200" style={{ transform: openIndex === index ? 'rotate(45deg)' : 'rotate(0deg)' }}>
                  +
                </span>
              </button>
              <div className={`overflow-hidden transition-all duration-300 ${openIndex === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
                <div className="px-6 pb-4">
                  <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
