import Navbar from "@/components/navbar"
import Image from "next/image"
import { Users, Target, Award, PenTool } from "lucide-react"

export default function MentoringCounsellingPage() {
  const programs = [
    {
      title: "Career Counselling",
      description: "Professional guidance to help you choose the right career path",
      icon: Target,
      image: "/placeholder.svg?height=300&width=400&text=Career+Counselling",
      features: ["Career Assessment", "Industry Insights", "Skill Gap Analysis", "Career Planning"],
    },
    {
      title: "Personal Development",
      description: "Unlock your potential with personalized development programs",
      icon: Users,
      image: "/placeholder.svg?height=300&width=400&text=Personal+Development",
      features: ["Goal Setting", "Time Management", "Stress Management", "Work-Life Balance"],
    },
    {
      title: "Leadership Training",
      description: "Develop essential leadership skills for professional success",
      icon: Award,
      image: "/placeholder.svg?height=300&width=400&text=Leadership+Training",
      features: ["Team Management", "Decision Making", "Communication Skills", "Strategic Thinking"],
    },
    {
      title: "Handwriting Analysis",
      description: "Understand personality through the science of graphology",
      icon: PenTool,
      image: "/placeholder.svg?height=300&width=400&text=Handwriting+Analysis",
      features: ["Personality Assessment", "Behavioral Analysis", "Career Guidance", "Self-Discovery"],
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-pink-50">
      <Navbar />

      {/* Hero Section */}
      <div className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 opacity-90"></div>
        <Image
          src="/placeholder.svg?height=600&width=1200&text=Mentoring+Counselling+Background"
          alt="Mentoring & Counselling Background"
          fill
          className="object-cover -z-10"
        />
        <div className="relative container mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 animate-fade-in">Mentoring & Counselling</h1>
          <p className="text-xl text-purple-100 max-w-3xl mx-auto animate-slide-up">
            Professional guidance and personal development programs to help you achieve your goals
          </p>
        </div>
      </div>

      {/* Programs Grid */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {programs.map((program, index) => (
            <div
              key={program.title}
              className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 animate-slide-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="relative h-48 overflow-hidden">
                <Image src={program.image || "/placeholder.svg"} alt={program.title} fill className="object-cover" />
                <div className="absolute top-4 left-4 bg-purple-600 p-3 rounded-lg">
                  <program.icon className="w-6 h-6 text-white" />
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-3">{program.title}</h3>
                <p className="text-gray-600 mb-4">{program.description}</p>

                <div className="space-y-2">
                  <h4 className="font-semibold text-gray-800">Program Includes:</h4>
                  <ul className="space-y-1 text-sm text-gray-600">
                    {program.features.map((feature) => (
                      <li key={feature} className="flex items-center">
                        <span className="w-2 h-2 bg-purple-600 rounded-full mr-2"></span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                <button className="w-full mt-6 bg-purple-600 text-white py-3 rounded-lg hover:bg-purple-700 transition-colors duration-300">
                  Book Session
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
