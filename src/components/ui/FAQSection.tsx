'use client';

import { useState } from 'react';

const faqs = [
  {
    question: "What is PicSwipe?",
    answer: "PicSwipe helps you clean up your gallery – easily, quickly, and without stress. You can swipe through your photos just like on Tinder, but for your gallery. Swipe right to keep, left to delete."
  },
  {
    question: "How much does PicSwipe cost?",
    answer: "PicSwipe is free to download and use with a generous daily swipe limit. If you exceed the limit, you can continue organizing with our premium plans: Monthly subscription for €2.99 or a one-time Lifetime purchase for €10."
  },
  {
    question: "How does PicSwipe protect my privacy?",
    answer: "All photo processing happens locally on your device. Your photos never leave your phone, and we don't have access to any of your personal images or data."
  },
  {
    question: "Can I organize photos by albums?",
    answer: "Yes! You can either sort your entire gallery by year and month, or select specific albums like 'Vacation 2023' or 'Family' to organize them separately."
  },
  {
    question: "What happens if I accidentally swipe wrong?",
    answer: "Don't worry! PicSwipe includes a review step at the end where you can see all photos marked for deletion before anything is permanently removed. You can always change your mind."
  },
  {
    question: "How does the swiping work?",
    answer: "Just like dating apps - swipe right on photos you want to keep, swipe left on photos you want to delete. It's intuitive and fast, making photo cleanup actually enjoyable."
  },
  {
    question: "Can I undo deletions?",
    answer: "Once you confirm the final deletion, photos are permanently removed from your device. However, the review step ensures you can check everything before confirming."
  },
  {
    question: "What devices does PicSwipe support?",
    answer: "PicSwipe is currently available for iOS devices. Android support is in development - join our waitlist to be notified when it's available."
  },
  {
    question: "Is PicSwipe available for Android?",
    answer: "Android support is currently in development. Join our waitlist to be the first to know when the Android version is released."
  },
  {
    question: "Who developed PicSwipe?",
    answer: "Hi! I'm Noah, a computer science student from Germany who developed PicSwipe as a side project. I experienced the same photo organization problem myself and decided to build an app that actually helps. I'm working on PicSwipe alone while studying, so if you have feedback or suggestions, I'd love to hear from you!"
  }
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="px-6 py-16 bg-gray-50">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">PicSwipe FAQ</h2>
          <p className="text-gray-600">Everything you need to know about cleaning up your photo gallery</p>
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
