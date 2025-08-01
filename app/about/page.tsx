import Image from "next/image"
import { Users, Award, BookOpen, Target } from "lucide-react"

export default function AboutPage() {
  const stats = [
    { icon: Users, label: "Students Trained", value: "5000+" },
    { icon: Award, label: "Years of Excellence", value: "15+" },
    { icon: BookOpen, label: "Courses Offered", value: "50+" },
    { icon: Target, label: "Success Rate", value: "95%" },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <div className="container mx-auto px-4 py-24">
        {/* Hero Section */}
        <div className="text-center mb-16 animate-fade-in">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">About DITA</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Dipstambh International Training Academy - Empowering minds, shaping futures
          </p>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          <div className="animate-slide-up">
            <div className="glass rounded-2xl p-8 h-full">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Story</h2>
              <p className="text-gray-600 mb-4">
                Established with a vision to provide world-class education and training, DITA has been at the forefront
                of professional development for over 15 years.
              </p>
              <p className="text-gray-600 mb-4">
                We specialize in IT Training, Aviation Training, Business Development, and various professional
                certification programs that prepare students for global opportunities.
              </p>
              <p className="text-gray-600">
                Our commitment to excellence and innovation has made us a trusted partner for individuals and
                organizations seeking quality education and training solutions.
              </p>
            </div>
          </div>

          <div className="animate-slide-up" style={{ animationDelay: "0.2s" }}>
            <div className="glass rounded-2xl p-8 h-full">
              <Image
                src="/placeholder.svg?height=400&width=500"
                alt="DITA Training Facility"
                width={500}
                height={400}
                className="rounded-xl w-full h-64 object-cover mb-6"
              />
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Modern Learning Environment</h3>
              <p className="text-gray-600">
                State-of-the-art facilities equipped with the latest technology to provide an immersive learning
                experience.
              </p>
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className="glass rounded-xl p-6 text-center animate-slide-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <stat.icon className="w-8 h-8 text-blue-600 mx-auto mb-3" />
              <div className="text-2xl font-bold text-gray-900 mb-1">{stat.value}</div>
              <div className="text-sm text-gray-600">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Mission & Vision */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="glass rounded-2xl p-8 animate-slide-up">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Mission</h3>
            <p className="text-gray-600">
              To provide comprehensive, industry-relevant training programs that empower individuals with the skills and
              knowledge needed to excel in their chosen careers and contribute meaningfully to society.
            </p>
          </div>

          <div className="glass rounded-2xl p-8 animate-slide-up" style={{ animationDelay: "0.2s" }}>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Vision</h3>
            <p className="text-gray-600">
              To be the leading international training academy, recognized for excellence in education, innovation in
              teaching methodologies, and success in preparing students for global opportunities.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
