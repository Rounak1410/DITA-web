import Navbar from "@/components/navbar"
import Image from "next/image"
import { BookOpen, Target, Clock, Award } from "lucide-react"

export default function TestPrepPage() {
  const tests = [
    {
      title: "GRE Preparation",
      description: "Comprehensive preparation for Graduate Record Examination",
      icon: BookOpen,
      image: "/placeholder.svg?height=300&width=400&text=GRE+Preparation",
      features: ["Verbal Reasoning", "Quantitative Reasoning", "Analytical Writing", "Practice Tests"],
      duration: "3-6 months",
      targetScore: "320+",
    },
    {
      title: "GMAT Preparation",
      description: "Complete training for Graduate Management Admission Test",
      icon: Target,
      image: "/placeholder.svg?height=300&width=400&text=GMAT+Preparation",
      features: ["Quantitative", "Verbal", "Integrated Reasoning", "Analytical Writing"],
      duration: "3-6 months",
      targetScore: "700+",
    },
    {
      title: "TOEFL Preparation",
      description: "Test of English as a Foreign Language preparation",
      icon: Clock,
      image: "/placeholder.svg?height=300&width=400&text=TOEFL+Preparation",
      features: ["Reading", "Listening", "Speaking", "Writing"],
      duration: "2-4 months",
      targetScore: "100+",
    },
    {
      title: "IELTS Preparation",
      description: "International English Language Testing System training",
      icon: Award,
      image: "/placeholder.svg?height=300&width=400&text=IELTS+Preparation",
      features: ["Reading", "Listening", "Speaking", "Writing"],
      duration: "2-4 months",
      targetScore: "7.5+",
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50">
      <Navbar />

      {/* Hero Section */}
      <div className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-indigo-600 to-purple-600 opacity-90"></div>
        <Image
          src="/placeholder.svg?height=600&width=1200&text=Test+Preparation+Background"
          alt="Test Preparation Background"
          fill
          className="object-cover -z-10"
        />
        <div className="relative container mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 animate-fade-in">GRE / GMAT / TOEFL / IELTS</h1>
          <p className="text-xl text-indigo-100 max-w-3xl mx-auto animate-slide-up">
            Comprehensive test preparation programs to help you achieve your target scores
          </p>
        </div>
      </div>

      {/* Tests Grid */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {tests.map((test, index) => (
            <div
              key={test.title}
              className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 animate-slide-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="relative h-48 overflow-hidden">
                <Image src={test.image || "/placeholder.svg"} alt={test.title} fill className="object-cover" />
                <div className="absolute top-4 left-4 bg-indigo-600 p-3 rounded-lg">
                  <test.icon className="w-6 h-6 text-white" />
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-3">{test.title}</h3>
                <p className="text-gray-600 mb-4">{test.description}</p>

                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div className="text-center p-3 bg-indigo-50 rounded-lg">
                    <div className="text-lg font-bold text-indigo-600">{test.duration}</div>
                    <div className="text-sm text-gray-600">Duration</div>
                  </div>
                  <div className="text-center p-3 bg-indigo-50 rounded-lg">
                    <div className="text-lg font-bold text-indigo-600">{test.targetScore}</div>
                    <div className="text-sm text-gray-600">Target Score</div>
                  </div>
                </div>

                <div className="space-y-2">
                  <h4 className="font-semibold text-gray-800">Test Sections:</h4>
                  <ul className="grid grid-cols-2 gap-1 text-sm text-gray-600">
                    {test.features.map((feature) => (
                      <li key={feature} className="flex items-center">
                        <span className="w-2 h-2 bg-indigo-600 rounded-full mr-2"></span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                <button className="w-full mt-6 bg-indigo-600 text-white py-3 rounded-lg hover:bg-indigo-700 transition-colors duration-300">
                  Start Preparation
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
