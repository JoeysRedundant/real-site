export default function UIUXPage() {
  return (
    <main className="min-h-screen bg-white text-gray-900">
      {/* Hero Section */}
      <section className="relative py-40 px-4 md:px-20 bg-gradient-to-b from-purple-50/50 to-white">
        <div className="max-w-5xl mx-auto text-center">
          <h1 className="text-7xl font-light mb-8 tracking-tight text-gray-900">
            UI/UX Design
          </h1>
          <p className="text-2xl text-gray-500 mb-16 max-w-3xl mx-auto leading-relaxed font-light">
            We create intuitive, beautiful user experiences that engage users and drive business results.
          </p>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-40 px-4 md:px-20">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-5xl font-light text-center mb-20 text-gray-900">Our Design Services</h2>
          <div className="grid lg:grid-cols-3 gap-12">
            <div className="bg-white rounded-3xl p-12 shadow-[0_20px_60px_-12px_rgba(0,0,0,0.08)] border border-gray-100/50">
              <div className="text-5xl mb-8">🎨</div>
              <h3 className="text-3xl font-light mb-6 text-gray-900">User Interface Design</h3>
              <p className="text-gray-500 text-lg leading-relaxed font-light">
                Beautiful, modern interfaces that are both functional and visually appealing.
              </p>
            </div>
            <div className="bg-white rounded-3xl p-12 shadow-[0_20px_60px_-12px_rgba(0,0,0,0.08)] border border-gray-100/50">
              <div className="text-5xl mb-8">🧠</div>
              <h3 className="text-3xl font-light mb-6 text-gray-900">User Experience Design</h3>
              <p className="text-gray-500 text-lg leading-relaxed font-light">
                Intuitive user flows and interactions that make your product easy to use.
              </p>
            </div>
            <div className="bg-white rounded-3xl p-12 shadow-[0_20px_60px_-12px_rgba(0,0,0,0.08)] border border-gray-100/50">
              <div className="text-5xl mb-8">📱</div>
              <h3 className="text-3xl font-light mb-6 text-gray-900">Mobile Design</h3>
              <p className="text-gray-500 text-lg leading-relaxed font-light">
                Responsive designs that work perfectly across all devices and screen sizes.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-40 bg-gray-50/30">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-5xl font-light text-center mb-20 text-gray-900">Our Design Process</h2>
          <div className="grid md:grid-cols-4 gap-8">
            {process.map((step, index) => (
              <div key={index} className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-[0_20px_60px_-12px_rgba(0,0,0,0.08)] border border-gray-100/50 text-center">
                <div className="text-4xl mb-4">{step.icon}</div>
                <h3 className="text-xl font-light text-gray-900 mb-4">{step.name}</h3>
                <p className="text-gray-500 text-sm leading-relaxed font-light">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tools Section */}
      <section className="py-40">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-5xl font-light text-center mb-20 text-gray-900">Design Tools We Use</h2>
          <div className="grid md:grid-cols-4 gap-8">
            {tools.map((tool, index) => (
              <div key={index} className="bg-white rounded-3xl p-8 shadow-[0_20px_60px_-12px_rgba(0,0,0,0.08)] border border-gray-100/50 text-center">
                <div className="text-4xl mb-4">{tool.icon}</div>
                <h3 className="text-xl font-light text-gray-900">{tool.name}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-40 bg-gradient-to-b from-gray-50/50 to-white">
        <div className="max-w-5xl mx-auto px-4 text-center">
          <h2 className="text-5xl font-light mb-12 text-gray-900">Ready to Design Your Next Project?</h2>
          <p className="text-2xl text-gray-500 mb-16 max-w-3xl mx-auto font-light leading-relaxed">
            Let&apos;s create beautiful, user-friendly designs that your customers will love.
          </p>
          <a
            href="/contact"
            className="inline-block bg-gray-900 text-white px-12 py-5 rounded-2xl text-xl font-medium hover:bg-gray-800 transition-all duration-300 transform hover:scale-[1.02] shadow-lg hover:shadow-xl"
          >
            Start Your Design Project
          </a>
        </div>
      </section>
    </main>
  );
}

const process = [
  { name: "Research", icon: "🔍", description: "Understanding your users and business goals" },
  { name: "Wireframes", icon: "📐", description: "Creating the structure and layout" },
  { name: "Design", icon: "🎨", description: "Building beautiful, functional interfaces" },
  { name: "Testing", icon: "✅", description: "Validating with real users" }
];

const tools = [
  { name: "Figma", icon: "🎯" },
  { name: "Adobe XD", icon: "✨" },
  { name: "Sketch", icon: "📝" },
  { name: "InVision", icon: "🔗" }
];
