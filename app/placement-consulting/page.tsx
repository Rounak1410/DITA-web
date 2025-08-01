import Navbar from "@/components/navbar"
import Image from "next/image"
import { Briefcase, FileText, MessageSquare, TrendingUp } from "lucide-react"

export default function PlacementConsultingPage() {
  const services = [
    {
      title: "Job Assistance",
      description: "Comprehensive job placement support and career guidance",
      icon: Briefcase,
      image: "/placeholder.svg?height=300&width=400&text=Job+Assistance",
      features: ["Job Matching", "Industry Connections", "Career Counseling", "Placement Support"],
    },
    {
      title: "Resume Building",
      description: "Create professional resumes that get noticed by employers",
      icon: FileText,
      image: "/placeholder.svg?height=300&width=400&text=Resume+Building",
      features: ["Professional Templates", "Content Optimization", "ATS Friendly", "Industry Specific"],
    },
    {
      title: "Interview Preparation",
      description: "Master interview skills and boost your confidence",
      icon: MessageSquare,
      image: "/placeholder.svg?height=300&width=400&text=Interview+Preparation",
      features: ["Mock Interviews", "Common Questions", "Body Language", "Salary Negotiation"],
    },
    {
      title: "Career Guidance",
      description: "Strategic career planning and professional development",
      icon: TrendingUp,
      image: "/placeholder.svg?height=300&width=400&text=Career+Guidance",
      features: ["Career Path Planning", "Skill Development", "Industry Trends", "Growth Strategies"],
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 via-white to-cyan-50">
      <Navbar />

      {/* Hero Section */}
      <div className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-teal-600 to-cyan-600 opacity-90"></div>
        <Image
          src="/placeholder.svg?height=600&width=1200&text=Placement+Consulting+Background"
          alt="Placement & Consulting Background"
          fill
          className="object-cover -z-10"
        />
        <div className="relative container mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 animate-fade-in">Placement & Consulting</h1>
          <p className="text-xl text-teal-100 max-w-3xl mx-auto animate-slide-up">
            Professional placement services and career consulting to help you land your dream job
          </p>
        </div>
      </div>

      {/* Services Grid */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <div
              key={service.title}
              className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 animate-slide-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="relative h-48 overflow-hidden">
                <Image src={service.image || "/placeholder.svg"} alt={service.title} fill className="object-cover" />
                <div className="absolute top-4 left-4 bg-teal-600 p-3 rounded-lg">
                  <service.icon className="w-6 h-6 text-white" />
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h3>
                <p className="text-gray-600 mb-4">{service.description}</p>

                <div className="space-y-2">
                  <h4 className="font-semibold text-gray-800">Services Include:</h4>
                  <ul className="space-y-1 text-sm text-gray-600">
                    {service.features.map((feature) => (
                      <li key={feature} className="flex items-center">
                        <span className="w-2 h-2 bg-teal-600 rounded-full mr-2"></span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                <button className="w-full mt-6 bg-teal-600 text-white py-3 rounded-lg hover:bg-teal-700 transition-colors duration-300">
                  Get Started
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
