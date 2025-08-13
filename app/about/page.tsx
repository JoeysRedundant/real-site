import Image from "next/image";
import Link from "next/link";

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-white text-gray-900">
      {/* Hero Section */}
      <section className="relative py-32 px-4 md:px-20 bg-gradient-to-b from-blue-50 to-white">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-6xl font-bold mb-6 tracking-tight">
            About WebLaunch
          </h1>
          <p className="text-2xl text-gray-600 mb-12 max-w-4xl mx-auto leading-relaxed">
            We're a passionate team of designers and developers dedicated to creating exceptional digital experiences that drive business growth.
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-32 px-4 md:px-20 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-8 tracking-tight">Our Story</h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                Founded in 2020, WebLaunch began with a simple mission: to help businesses thrive in the digital world through innovative web solutions. What started as a small team of passionate developers has grown into a full-service digital agency.
              </p>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                We believe that great websites are more than just code – they're experiences that connect brands with their audiences. Every project we take on is an opportunity to push the boundaries of what's possible on the web.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                Today, we've helped hundreds of businesses transform their digital presence, from startups to established enterprises, always maintaining our commitment to quality, innovation, and client success.
              </p>
            </div>
            <div className="relative">
              <div className="bg-gradient-to-br from-blue-500 to-purple-600 rounded-3xl p-8 text-white">
                <h3 className="text-2xl font-bold mb-4">Our Mission</h3>
                <p className="text-lg leading-relaxed">
                  To empower businesses with cutting-edge digital solutions that drive growth, enhance user experiences, and create lasting impact in the digital landscape.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-32 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 md:px-20">
          <h2 className="text-4xl font-bold text-center mb-16 tracking-tight">Our Values</h2>
          <div className="grid md:grid-cols-3 gap-12">
            {values.map((value, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2"
              >
                <div className="text-4xl mb-6">{value.icon}</div>
                <h3 className="text-2xl font-semibold mb-4">{value.title}</h3>
                <p className="text-gray-600 text-lg leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-32 px-4 md:px-20 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-16 tracking-tight">Meet Our Team</h2>
          <div className="grid md:grid-cols-3 gap-12">
            {team.map((member, index) => (
              <div
                key={index}
                className="text-center group"
              >
                <div className="w-48 h-48 mx-auto mb-6 rounded-full bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center text-white text-6xl font-bold group-hover:scale-105 transition-transform duration-300">
                  {member.avatar}
                </div>
                <h3 className="text-2xl font-semibold mb-2">{member.name}</h3>
                <p className="text-gray-600 text-lg mb-4">{member.role}</p>
                <p className="text-gray-500 leading-relaxed">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-32 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-6xl mx-auto px-4 md:px-20">
          <h2 className="text-4xl font-bold text-center mb-16 tracking-tight">Our Impact</h2>
          <div className="grid md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="text-center group"
              >
                <div className="text-5xl font-bold text-blue-600 mb-4 group-hover:scale-110 transition-transform duration-300">
                  {stat.value}
                </div>
                <p className="text-gray-600 text-lg">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-8 tracking-tight">Ready to Work Together?</h2>
          <p className="text-xl text-gray-600 mb-12 leading-relaxed">
            Let's discuss how we can help bring your digital vision to life. Our team is ready to create something amazing for your business.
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
    </main>
  );
}

const values = [
  {
    icon: "💡",
    title: "Innovation",
    description: "We constantly explore new technologies and creative solutions to deliver cutting-edge digital experiences that set our clients apart."
  },
  {
    icon: "🎯",
    title: "Excellence",
    description: "Every project receives our full attention to detail, ensuring the highest quality standards and exceptional user experiences."
  },
  {
    icon: "🤝",
    title: "Partnership",
    description: "We believe in building long-term relationships with our clients, working as an extension of their team to achieve shared success."
  }
];

const team = [
  {
    avatar: "👨‍💻",
    name: "Alex Chen",
    role: "Lead Developer",
    bio: "Full-stack developer with 8+ years of experience in modern web technologies. Passionate about clean code and scalable solutions."
  },
  {
    avatar: "👩‍🎨",
    name: "Sarah Johnson",
    role: "UI/UX Designer",
    bio: "Creative designer focused on user-centered design principles. Specializes in creating intuitive and beautiful user interfaces."
  },
  {
    avatar: "👨‍💼",
    name: "Mike Rodriguez",
    role: "Project Manager",
    bio: "Experienced project manager who ensures every project is delivered on time and exceeds client expectations."
  }
];

const stats = [
  {
    value: "200+",
    label: "Projects Completed"
  },
  {
    value: "50+",
    label: "Happy Clients"
  },
  {
    value: "5+",
    label: "Years Experience"
  },
  {
    value: "99%",
    label: "Client Satisfaction"
  }
];
