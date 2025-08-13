import Image from "next/image";
import Link from "next/link";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-white text-gray-900">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-blue-50 to-white z-0"></div>
        <div className="max-w-6xl mx-auto px-4 text-center relative z-10">
          <h1 className="text-7xl font-bold mb-6 tracking-tight">
            WebLaunch
          </h1>
          <p className="text-3xl text-gray-600 mb-12 max-w-3xl mx-auto leading-relaxed">
            Where innovation meets design. We create digital experiences that inspire.
          </p>
          <div className="flex gap-4 justify-center">
            <Link
              href="/contact"
              className="bg-blue-600 text-white px-8 py-4 rounded-full text-lg font-medium hover:bg-blue-700 transition-all duration-300 transform hover:scale-105"
            >
              Start Your Project
            </Link>
            <Link
              href="/web-development"
              className="bg-white text-blue-600 px-8 py-4 rounded-full text-lg font-medium border border-blue-200 hover:bg-blue-50 transition-all duration-300 transform hover:scale-105"
            >
              View Our Work
            </Link>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-32 px-4 md:px-20 bg-white">
        <h2 className="text-5xl font-bold text-center mb-20 tracking-tight">Our Services</h2>
        <div className="grid md:grid-cols-3 gap-12 max-w-7xl mx-auto">
          {services.map((service) => (
            <div
              key={service.name}
              className={`group bg-white rounded-3xl p-8 hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 ${
                service.name === "Web Development" || service.name === "UI/UX Design" ? "cursor-pointer" : ""
              }`}
            >
              {service.name === "Web Development" ? (
                <Link href="/web-development" className="block">
                  <div className="text-5xl mb-6 transform group-hover:scale-110 transition-transform duration-300">{service.icon}</div>
                  <h3 className="text-2xl font-semibold mb-4">{service.name}</h3>
                  <p className="text-gray-600 text-lg leading-relaxed mb-6">{service.description}</p>
                  <span className="text-blue-600 font-medium text-lg group-hover:translate-x-2 transition-transform duration-300 inline-block">
                    Learn More →
                  </span>
                </Link>
              ) : service.name === "UI/UX Design" ? (
                <Link href="/UI/UX" className="block">
                  <div className="text-5xl mb-6 transform group-hover:scale-110 transition-transform duration-300">{service.icon}</div>
                  <h3 className="text-2xl font-semibold mb-4">{service.name}</h3>
                  <p className="text-gray-600 text-lg leading-relaxed mb-6">{service.description}</p>
                  <span className="text-blue-600 font-medium text-lg group-hover:translate-x-2 transition-transform duration-300 inline-block">
                    Learn More →
                  </span>
                </Link>
              ) : (
                <>
                  <div className="text-5xl mb-6 transform group-hover:scale-110 transition-transform duration-300">{service.icon}</div>
                  <h3 className="text-2xl font-semibold mb-4">{service.name}</h3>
                  <p className="text-gray-600 text-lg leading-relaxed mb-6">{service.description}</p>
                  <span className="text-blue-600 font-medium text-lg group-hover:translate-x-2 transition-transform duration-300 inline-block">
                    Learn More →
                  </span>
                </>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-32 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-5xl font-bold text-center mb-20 tracking-tight">What Our Clients Say</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2"
              >
                <div className="text-yellow-400 text-2xl mb-6">★★★★★</div>
                <p className="text-gray-600 text-lg leading-relaxed mb-6 italic">"{testimonial.quote}"</p>
                <div className="font-semibold text-xl text-gray-900">{testimonial.name}</div>
                <div className="text-gray-500">{testimonial.company}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-5xl font-bold mb-8 tracking-tight">Ready to Transform Your Digital Presence?</h2>
          <p className="text-xl text-gray-600 mb-12 max-w-2xl mx-auto">
            Let's create something extraordinary together. Your vision, our expertise.
          </p>
          <a
            href="mailto:hello@weblaunch.com"
            aria-label="Contact WebLaunch"
            className="group relative inline-flex items-center justify-center px-12 py-5 text-xl font-medium text-white bg-blue-600 rounded-full overflow-hidden transition-all duration-300 ease-out hover:bg-blue-700 hover:shadow-xl hover:scale-105"
          >
            <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-blue-600 to-indigo-600"></span>
            <span className="relative flex items-center gap-3">
              <span className="text-2xl">✉️</span>
              Get in Touch
            </span>
          </a>
        </div>
      </section>
    </main>
  );
}

const services = [
  {
    name: "Web Development",
    description: "Custom websites built with cutting-edge technologies for optimal performance and user experience",
    icon: "💻",
  },
  {
    name: "UI/UX Design",
    description: "Beautiful, intuitive interfaces that engage users and drive conversions",
    icon: "🎨",
  },
  {
    name: "Digital Strategy",
    description: "Comprehensive digital solutions to help your business grow online",
    icon: "📈",
  },
];

const testimonials = [
  {
    quote: "WebLaunch transformed our online presence completely. Their team delivered beyond our expectations!",
    name: "Sarah Johnson",
    company: "CEO, TechStart Inc."
  },
  {
    quote: "The most professional web development team we've worked with. They made the entire process seamless.",
    name: "Michael Chen",
    company: "Founder, GrowthLabs"
  },
  {
    quote: "Our website's performance improved dramatically after WebLaunch's redesign. Highly recommended!",
    name: "Emma Rodriguez",
    company: "Marketing Director, InnovateCo"
  }
];
