import Navbar from "@/components/navbar"
import Image from "next/image"
import { Plane, Award, Clock } from "lucide-react"

export default function AviationTrainingPage() {
  const programs = [
    {
      title: "Commercial Pilot License (CPL)",
      description: "Comprehensive training to become a professional commercial pilot",
      image: "/placeholder.svg?height=300&width=400&text=Commercial+Pilot",
      duration: "12-18 months",
      requirements: "Private Pilot License, Medical Certificate",
      features: ["Flight Training", "Ground School", "Instrument Rating", "Multi-Engine Rating"],
    },
    {
      title: "Private Pilot License (PPL)",
      description: "Start your aviation journey with private pilot certification",
      image: "/placeholder.svg?height=300&width=400&text=Private+Pilot",
      duration: "6-12 months",
      requirements: "Medical Certificate, Age 17+",
      features: ["Basic Flight Training", "Navigation", "Radio Communication", "Weather Systems"],
    },
    {
      title: "Instrument Rating (IR)",
      description: "Learn to fly in all weather conditions using instruments",
      image: "/placeholder.svg?height=300&width=400&text=Instrument+Rating",
      duration: "3-6 months",
      requirements: "Private Pilot License",
      features: ["IFR Procedures", "Approach Procedures", "Cross-Country Flying", "Emergency Procedures"],
    },
    {
      title: "Flight Instructor Certificate",
      description: "Become a certified flight instructor and teach others to fly",
      image: "/placeholder.svg?height=300&width=400&text=Flight+Instructor",
      duration: "2-4 months",
      requirements: "Commercial Pilot License",
      features: ["Teaching Techniques", "Flight Instruction", "Ground Instruction", "Safety Procedures"],
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 via-white to-blue-50">
      <Navbar />

      {/* Hero Section */}
      <div className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-sky-600 to-blue-600 opacity-90"></div>
        <Image
          src="/placeholder.svg?height=600&width=1200&text=Aviation+Training+Background"
          alt="Aviation Training Background"
          fill
          className="object-cover -z-10"
        />
        <div className="relative container mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 animate-fade-in">Aviation Training</h1>
          <p className="text-xl text-sky-100 max-w-3xl mx-auto animate-slide-up">
            Take flight with our comprehensive aviation training programs. From private pilot to commercial aviation.
          </p>
        </div>
      </div>

      {/* Programs Grid */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {programs.map((program, index) => (
            <div
              key={program.title}
              className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 animate-slide-up"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <div className="relative h-64 overflow-hidden">
                <Image src={program.image || "/placeholder.svg"} alt={program.title} fill className="object-cover" />
                <div className="absolute top-4 left-4 bg-sky-600 p-3 rounded-lg">
                  <Plane className="w-6 h-6 text-white" />
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-3">{program.title}</h3>
                <p className="text-gray-600 mb-4">{program.description}</p>

                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="flex items-center text-sm text-gray-600">
                    <Clock className="w-4 h-4 mr-2 text-sky-600" />
                    {program.duration}
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <Award className="w-4 h-4 mr-2 text-sky-600" />
                    Requirements
                  </div>
                </div>

                <div className="mb-4">
                  <p className="text-sm text-gray-600 mb-2">
                    <strong>Prerequisites:</strong> {program.requirements}
                  </p>
                </div>

                <div className="space-y-2">
                  <h4 className="font-semibold text-gray-800">Program Includes:</h4>
                  <ul className="grid grid-cols-2 gap-1 text-sm text-gray-600">
                    {program.features.map((feature) => (
                      <li key={feature} className="flex items-center">
                        <span className="w-2 h-2 bg-sky-600 rounded-full mr-2"></span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                <button className="w-full mt-6 bg-sky-600 text-white py-3 rounded-lg hover:bg-sky-700 transition-colors duration-300">
                  Enroll Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
