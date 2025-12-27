"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';

const FAQ = () => {
  const { toast } = useToast();
  const [openIndex, setOpenIndex] = useState(null);

  const handleContact = () => {
    toast({
      title: "🚧 This feature isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀"
    });
  };

  const faqs = [
    {
      question: 'How is Pharmaverse different from traditional textbooks?',
      answer: 'Pharmaverse consolidates all your pharmacy education resources into one interactive digital platform. Instead of juggling multiple expensive textbooks, scattered notes, and outdated materials, you get constantly updated content, interactive tools, video lessons from expert pharmacists, and a supportive community—all in one place. Our platform is specifically designed for the modern pharmacy student\'s learning style.'
    },
    {
      question: 'Will this work for my specific pharmacy program?',
      answer: 'Absolutely! Pharmaverse covers the core ACPE-accredited pharmacy curriculum used across all U.S. pharmacy schools. Our content aligns with standard Pharm.D. programs and is regularly updated to reflect the latest in pharmaceutical sciences, clinical practice, and NAPLEX requirements. Students from over 50 different pharmacy schools successfully use our platform.'
    },
    {
      question: 'What happens after my subscription period ends?',
      answer: 'You\'ll retain access to any downloaded study materials and your personal notes. However, access to live features, new content updates, interactive tools, and community forums will pause. You can renew anytime to regain full access. Elite members receive lifetime access to core resources even after graduation.'
    },
    {
      question: 'How accurate is the clinical information?',
      answer: 'All our content is created and reviewed by licensed pharmacists with advanced clinical experience and academic credentials. We follow evidence-based guidelines from organizations like ASHP, APhA, and CDC. Our clinical tools and drug information are updated regularly to reflect the latest FDA approvals, clinical trials, and practice standards.'
    },
    {
      question: 'What if I don\'t find the program helpful?',
      answer: 'We offer a 30-day money-back guarantee, no questions asked. Simply contact our support team within the first 30 days of your subscription, and we\'ll process a full refund. We\'re confident in the value Pharmaverse provides, and our 99% satisfaction rate speaks for itself.'
    },
    {
      question: 'Can I switch between plans?',
      answer: 'Yes! You can upgrade or downgrade your plan at any time. When upgrading, you\'ll get immediate access to the new tier\'s features and only pay the prorated difference. Downgrades take effect at your next billing cycle, and you\'ll maintain your current access until then.'
    },
    {
      question: 'Do you offer student discounts or scholarships?',
      answer: 'We understand the financial challenges pharmacy students face. We offer need-based scholarships and group discounts for study groups or entire class cohorts. Contact our support team to learn about current discount opportunities and scholarship applications.'
    },
    {
      question: 'How does Pharmaverse help with NAPLEX preparation?',
      answer: 'Our Professional and Elite tiers include comprehensive NAPLEX preparation materials, including thousands of NAPLEX-style practice questions, full-length practice exams with detailed explanations, and focused review of high-yield topics. Elite members also get personalized study plans and one-on-one mentorship to maximize NAPLEX success.'
    }
  ];

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-[#1a5f5f] mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-lg text-gray-600">
            Everything you need to know about Pharmaverse
          </p>
        </motion.div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              className="bg-gray-50 rounded-xl overflow-hidden hover:shadow-lg transition-shadow duration-300"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-gray-100 transition-colors duration-200"
              >
                <span className="font-semibold text-gray-900 pr-8">
                  {faq.question}
                </span>
                <ChevronDown
                  className={`w-5 h-5 text-[#1a5f5f] flex-shrink-0 transition-transform duration-300 ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                />
              </button>
              
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-5 text-gray-600">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-16 text-center bg-gradient-to-br from-teal-50 to-orange-50 rounded-2xl p-8"
        >
          <h3 className="text-2xl font-bold text-gray-900 mb-4">
            Still have questions?
          </h3>
          <p className="text-gray-600 mb-6">
            Our support team is here to help you succeed
          </p>
          <Button
            onClick={handleContact}
            className="bg-[#1a5f5f] hover:bg-[#0d4444] text-white px-8 py-6 text-lg rounded-lg transition-all duration-300 hover:scale-105"
          >
            Contact Support
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default FAQ;
