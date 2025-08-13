'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    message: '',
    service: 'web-development'
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitStatus('success');
      setFormData({
        name: '',
        email: '',
        phone: '',
        company: '',
        message: '',
        service: 'web-development'
      });

      // Reset success message after 5 seconds
      setTimeout(() => setSubmitStatus('idle'), 5000);
    }, 2000);
  };

  return (
    <main className="min-h-screen bg-white text-gray-900">
      {/* Hero Section */}
      <section className="relative py-40 px-4 md:px-20 bg-gradient-to-b from-gray-50/50 to-white">
        <div className="max-w-5xl mx-auto text-center">
          <h1 className="text-7xl font-light mb-8 tracking-tight text-gray-900">
            Get in Touch
          </h1>
          <p className="text-2xl text-gray-500 mb-16 max-w-3xl mx-auto leading-relaxed font-light">
            Ready to start your next project? Let&apos;s discuss how we can bring your vision to life.
          </p>
        </div>
      </section>

      {/* Contact Form & Info Section */}
      <section className="py-40 px-4 md:px-20">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-24">
            {/* Contact Form */}
            <div className="bg-white rounded-3xl p-12 shadow-[0_20px_60px_-12px_rgba(0,0,0,0.08)] border border-gray-100/50">
              <h2 className="text-4xl font-light mb-12 text-gray-900">Send us a Message</h2>

              {submitStatus === 'success' && (
                <div className="mb-8 p-6 bg-green-50/80 border border-green-200/50 rounded-2xl backdrop-blur-sm">
                  <p className="text-green-800 font-medium text-lg">Thank you! Your message has been sent successfully. We&apos;ll get back to you soon.</p>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-3">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className="w-full px-6 py-4 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-300 bg-white/80 backdrop-blur-sm text-lg"
                      placeholder="John Doe"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-3">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="w-full px-6 py-4 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-300 bg-white/80 backdrop-blur-sm text-lg"
                      placeholder="john@example.com"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-3">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="w-full px-6 py-4 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-300 bg-white/80 backdrop-blur-sm text-lg"
                      placeholder="+1 (555) 123-4567"
                    />
                  </div>

                  <div>
                    <label htmlFor="company" className="block text-sm font-medium text-gray-700 mb-3">
                      Company
                    </label>
                    <input
                      type="text"
                      id="company"
                      name="company"
                      value={formData.company}
                      onChange={handleInputChange}
                      className="w-full px-6 py-4 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-300 bg-white/80 backdrop-blur-sm text-lg"
                      placeholder="Your Company"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="service" className="block text-sm font-medium text-gray-700 mb-3">
                    Service Interest
                  </label>
                  <select
                    id="service"
                    name="service"
                    value={formData.service}
                    onChange={handleInputChange}
                    className="w-full px-6 py-4 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-300 bg-white/80 backdrop-blur-sm text-lg"
                  >
                    <option value="web-development">Web Development</option>
                    <option value="ui-ux-design">UI/UX Design</option>
                    <option value="digital-strategy">Digital Strategy</option>
                    <option value="consultation">Consultation</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-3">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    rows={8}
                    className="w-full px-6 py-4 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-300 bg-white/80 backdrop-blur-sm text-lg resize-none"
                    placeholder="Tell us about your project..."
                  />
                </div>

                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-gray-900 text-white px-12 py-5 rounded-2xl text-xl font-medium hover:bg-gray-800 transition-all duration-300 transform hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl"
                >
                  {isSubmitting ? (
                    <span className="flex items-center gap-3">
                      <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      Sending...
                    </span>
                  ) : (
                    'Send Message'
                  )}
                </Button>
              </form>
            </div>

            {/* Contact Information */}
            <div className="space-y-12">
              <div>
                <h2 className="text-4xl font-light mb-12 text-gray-900">Contact Information</h2>
                <p className="text-xl text-gray-500 mb-12 leading-relaxed font-light">
                  We&apos;d love to hear from you. Reach out to us through any of these channels or fill out the form and we&apos;ll get back to you within 24 hours.
                </p>
              </div>

              <div className="space-y-10">
                <div className="flex items-start space-x-6">
                  <div className="flex-shrink-0 w-16 h-16 bg-gray-100 rounded-2xl flex items-center justify-center shadow-sm">
                    <span className="text-3xl">📧</span>
                  </div>
                  <div>
                    <h3 className="text-2xl font-light mb-3 text-gray-900">Email</h3>
                    <p className="text-gray-500 text-lg">hello@weblaunch.com</p>
                    <p className="text-gray-500 text-lg">support@weblaunch.com</p>
                  </div>
                </div>

                <div className="flex items-start space-x-6">
                  <div className="flex-shrink-0 w-16 h-16 bg-gray-100 rounded-2xl flex items-center justify-center shadow-sm">
                    <span className="text-3xl">📞</span>
                  </div>
                  <div>
                    <h3 className="text-2xl font-light mb-3 text-gray-900">Phone</h3>
                    <p className="text-gray-500 text-lg">+1 (555) 123-4567</p>
                    <p className="text-gray-500 text-lg">Mon-Fri: 9AM-6PM EST</p>
                  </div>
                </div>

                <div className="flex items-start space-x-6">
                  <div className="flex-shrink-0 w-16 h-16 bg-gray-100 rounded-2xl flex items-center justify-center shadow-sm">
                    <span className="text-3xl">📍</span>
                  </div>
                  <div>
                    <h3 className="text-2xl font-light mb-3 text-gray-900">Office</h3>
                    <p className="text-gray-500 text-lg">123 Innovation Drive</p>
                    <p className="text-gray-500 text-lg">Tech City, TC 12345</p>
                    <p className="text-gray-500 text-lg">United States</p>
                  </div>
                </div>

                <div className="flex items-start space-x-6">
                  <div className="flex-shrink-0 w-16 h-16 bg-gray-100 rounded-2xl flex items-center justify-center shadow-sm">
                    <span className="text-3xl">💬</span>
                  </div>
                  <div>
                    <h3 className="text-2xl font-light mb-3 text-gray-900">Social Media</h3>
                    <div className="flex space-x-6">
                      <a href="#" className="text-gray-600 hover:text-gray-900 transition-colors text-lg">LinkedIn</a>
                      <a href="#" className="text-gray-600 hover:text-gray-900 transition-colors text-lg">Twitter</a>
                      <a href="#" className="text-gray-600 hover:text-gray-900 transition-colors text-lg">Instagram</a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-40 bg-gray-50/30">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-5xl font-light text-center mb-20 text-gray-900">Frequently Asked Questions</h2>
          <div className="space-y-8">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-white/80 backdrop-blur-sm rounded-3xl p-12 shadow-[0_20px_60px_-12px_rgba(0,0,0,0.08)] border border-gray-100/50">
                <h3 className="text-2xl font-light mb-6 text-gray-900">{faq.question}</h3>
                <p className="text-gray-500 leading-relaxed text-lg font-light">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-40 bg-gradient-to-b from-gray-50/50 to-white">
        <div className="max-w-5xl mx-auto px-4 text-center">
          <h2 className="text-5xl font-light mb-12 text-gray-900">Ready to Start Your Project?</h2>
          <p className="text-2xl text-gray-500 mb-16 max-w-3xl mx-auto font-light leading-relaxed">
            Let&apos;s discuss your ideas and create something amazing together.
          </p>
          <div className="flex gap-6 justify-center flex-wrap">
            <Button className="bg-gray-900 text-white px-12 py-5 rounded-2xl text-xl font-medium hover:bg-gray-800 transition-all duration-300 transform hover:scale-[1.02] shadow-lg hover:shadow-xl">
              Schedule a Call
            </Button>
            <Button variant="outline" className="px-12 py-5 rounded-2xl text-xl font-medium border-gray-300 text-gray-700 hover:bg-gray-50 transition-all duration-300 transform hover:scale-[1.02] shadow-sm hover:shadow-md">
              Download Portfolio
            </Button>
          </div>
        </div>
      </section>
    </main>
  );
}

const faqs = [
  {
    question: "What is your typical project timeline?",
    answer: "Project timelines vary depending on complexity and scope. A simple website typically takes 2-4 weeks, while complex applications can take 8-12 weeks. We'll provide a detailed timeline during our initial consultation."
  },
  {
    question: "Do you provide ongoing support after launch?",
    answer: "Yes! We offer various support packages including maintenance, updates, and technical support. We can also provide hosting and domain management services to ensure your site runs smoothly."
  },
  {
    question: "What technologies do you use?",
    answer: "We use modern, industry-standard technologies including React, Next.js, Node.js, and various cloud platforms. We choose the best technology stack for each project based on requirements and performance needs."
  },
  {
    question: "Can you help with existing websites?",
    answer: "Absolutely! We can help improve, redesign, or maintain existing websites. We'll assess your current site and recommend the best approach to achieve your goals."
  }
];
