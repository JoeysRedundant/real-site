export default function WebDevelopmentPage() {
  return (
    <main className="min-h-screen bg-white text-gray-900">
      {/* Hero Section */}
      <section className="relative py-40 px-4 md:px-20 bg-gradient-to-b from-blue-50/50 to-white">
        <div className="max-w-5xl mx-auto text-center">
          <h1 className="text-7xl font-light mb-8 tracking-tight text-gray-900">
            Web Development
          </h1>
          <p className="text-2xl text-gray-500 mb-16 max-w-3xl mx-auto leading-relaxed font-light">
            We build modern, scalable web applications that drive business growth and deliver exceptional user experiences.
          </p>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-40 px-4 md:px-20">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-5xl font-light text-center mb-20 text-gray-900">Our Web Development Services</h2>
          <div className="grid lg:grid-cols-3 gap-12">
            <div className="bg-white rounded-3xl p-12 shadow-[0_20px_60px_-12px_rgba(0,0,0,0.08)] border border-gray-100/50">
              <div className="text-5xl mb-8">🌐</div>
              <h3 className="text-3xl font-light mb-6 text-gray-900">Custom Websites</h3>
              <p className="text-gray-500 text-lg leading-relaxed font-light">
                Beautiful, responsive websites built with modern technologies and optimized for performance.
              </p>
            </div>
            <div className="bg-white rounded-3xl p-12 shadow-[0_20px_60px_-12px_rgba(0,0,0,0.08)] border border-gray-100/50">
              <div className="text-5xl mb-8">⚡</div>
              <h3 className="text-3xl font-light mb-6 text-gray-900">Web Applications</h3>
              <p className="text-gray-500 text-lg leading-relaxed font-light">
                Powerful web applications that streamline your business processes and enhance productivity.
              </p>
            </div>
            <div className="bg-white rounded-3xl p-12 shadow-[0_20px_60px_-12px_rgba(0,0,0,0.08)] border border-gray-100/50">
              <div className="text-5xl mb-8">🛒</div>
              <h3 className="text-3xl font-light mb-6 text-gray-900">E-commerce Solutions</h3>
              <p className="text-gray-500 text-lg leading-relaxed font-light">
                Complete e-commerce platforms that drive sales and provide seamless shopping experiences.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Technologies Section */}
      <section className="py-40 bg-gray-50/30">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-5xl font-light text-center mb-20 text-gray-900">Technologies We Use</h2>
          <div className="grid md:grid-cols-4 gap-8">
            {technologies.map((tech, index) => (
              <div key={index} className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-[0_20px_60px_-12px_rgba(0,0,0,0.08)] border border-gray-100/50 text-center">
                <div className="text-4xl mb-4">{tech.icon}</div>
                <h3 className="text-xl font-light text-gray-900">{tech.name}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-40 bg-gradient-to-b from-gray-50/50 to-white">
        <div className="max-w-5xl mx-auto px-4 text-center">
          <h2 className="text-5xl font-light mb-12 text-gray-900">Ready to Build Your Next Web Project?</h2>
          <p className="text-2xl text-gray-500 mb-16 max-w-3xl mx-auto font-light leading-relaxed">
            Let&apos;s discuss your requirements and create something amazing together.
          </p>
          <a
            href="/contact"
            className="inline-block bg-gray-900 text-white px-12 py-5 rounded-2xl text-xl font-medium hover:bg-gray-800 transition-all duration-300 transform hover:scale-[1.02] shadow-lg hover:shadow-xl"
          >
            Start Your Project
          </a>
        </div>
      </section>
    </main>
  );
}

const technologies = [
  { name: "React", icon: "⚛️" },
  { name: "Next.js", icon: "▲" },
  { name: "TypeScript", icon: "📘" },
  { name: "Node.js", icon: "🟢" },
  { name: "Tailwind CSS", icon: "🎨" },
  { name: "PostgreSQL", icon: "🐘" },
  { name: "AWS", icon: "☁️" },
  { name: "Docker", icon: "🐳" }
];
