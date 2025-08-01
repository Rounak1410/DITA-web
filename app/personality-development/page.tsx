import Navbar from "@/components/navbar"
import Image from "next/image"
import { MessageCircle, Mic, Star, Users } from "lucide-react"

export default function PersonalityDevelopmentPage() {
  const courses = [
    {
      title: "Communication Skills",
      description: "Master the art of effective communication in personal and professional settings",
      icon: MessageCircle,
      image: "/placeholder.svg?height=300&width=400&text=Communication+Skills",
      features: ["Verbal Communication", "Non-verbal Communication", "Active Listening", "Written Communication"],
    },
    {
      title: "Public Speaking",
      description: "Overcome stage fright and become a confident public speaker",
      icon: Mic,
      image: "/placeholder.svg?height=300&width=400&text=Public+Speaking",
      features: ["Speech Preparation", "Stage Presence", "Audience Engagement", "Presentation Skills"],
    },
    {
      title: "Confidence Building",
      description: "Build self-confidence and overcome personal barriers",
      icon: Star,
      image: "/placeholder.svg?height=300&width=400&text=Confidence+Building",
      features: ["Self-Awareness", "Positive Thinking", "Goal Achievement", "Self-Motivation"],
    },
    {
      title: "Professional Etiquette",
      description: "Learn professional behavior and workplace etiquette",
      icon: Users,
      image: "/placeholder.svg?height=300&width=400&text=Professional+Etiquette",
      features: ["Business Etiquette", "Networking Skills", "Professional Image", "Workplace Behavior"],
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-red-50">
      <Navbar />

      {/* Hero Section */}
      <div className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-orange-600 to-red-600 opacity-90"></div>
        <Image
          src="/placeholder.svg?height=600&width=1200&text=Personality+Development+Background"
          alt="Personality Development Background"
          fill
          className="object-cover -z-10"
        />
        <div className="relative container mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 animate-fade-in">Personality Development</h1>
          <p className="text-xl text-orange-100 max-w-3xl mx-auto animate-slide-up">
            Transform your personality and build confidence for personal and professional success
          </p>
        </div>
      </div>

      {/* Courses Grid */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {courses.map((course, index) => (
            <div
              key={course.title}
              className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 animate-slide-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="relative h-48 overflow-hidden">
                <Image src={course.image || "/placeholder.svg"} alt={course.title} fill className="object-cover" />
                <div className="absolute top-4 left-4 bg-orange-600 p-3 rounded-lg">
                  <course.icon className="w-6 h-6 text-white" />
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-3">{course.title}</h3>
                <p className="text-gray-600 mb-4">{course.description}</p>

                <div className="space-y-2">
                  <h4 className="font-semibold text-gray-800">You'll Learn:</h4>
                  <ul className="space-y-1 text-sm text-gray-600">
                    {course.features.map((feature) => (
                      <li key={feature} className="flex items-center">
                        <span className="w-2 h-2 bg-orange-600 rounded-full mr-2"></span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                <button className="w-full mt-6 bg-orange-600 text-white py-3 rounded-lg hover:bg-orange-700 transition-colors duration-300">
                  Join Course
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
