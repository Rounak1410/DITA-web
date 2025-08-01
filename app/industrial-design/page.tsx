import Navbar from "@/components/navbar"
import Image from "next/image"
import { Cog, Wrench, Calculator, Monitor } from "lucide-react"

export default function IndustrialDesignPage() {
  const tools = [
    {
      category: "CAD Tools",
      icon: Monitor,
      tools: ["Creo Parametric", "CATIA", "Siemens NX", "SolidWorks"],
      image: "/placeholder.svg?height=250&width=350&text=CAD+Tools",
    },
    {
      category: "CAE Tools",
      icon: Calculator,
      tools: ["ANSYS", "Hypermesh", "Abaqus", "LS-DYNA"],
      image: "/placeholder.svg?height=250&width=350&text=CAE+Tools",
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-blue-50">
      <Navbar />

      {/* Hero Section */}
      <div className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-gray-800 to-blue-800 opacity-90"></div>
        <Image
          src="/placeholder.svg?height=600&width=1200&text=Industrial+Design+Background"
          alt="Industrial Design Background"
          fill
          className="object-cover -z-10"
        />
        <div className="relative container mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 animate-fade-in">Industrial Design Training</h1>
          <p className="text-xl text-gray-100 max-w-3xl mx-auto animate-slide-up">
            Learn Industrial CAD from Experienced Industrial Personnel to enhance your Career
          </p>
        </div>
      </div>

      {/* Course Information */}
      <div className="container mx-auto px-4 py-16">
        <div className="bg-blue-50 rounded-2xl p-8 mb-12 animate-slide-up">
          <h2 className="text-3xl font-bold text-blue-800 mb-4">New CAD-CAE Batches Starting Soon!</h2>
          <p className="text-gray-700 text-lg">
            Dear Engineers, Greetings From Dipstambh International Training Academy (D.I.T.A.)
          </p>
        </div>

        {/* Tools Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {tools.map((toolCategory, index) => (
            <div
              key={toolCategory.category}
              className="bg-white rounded-2xl shadow-lg overflow-hidden animate-slide-up"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <div className="relative h-64 overflow-hidden">
                <Image
                  src={toolCategory.image || "/placeholder.svg"}
                  alt={toolCategory.category}
                  fill
                  className="object-cover"
                />
                <div className="absolute top-4 left-4 bg-blue-600 p-3 rounded-lg">
                  <toolCategory.icon className="w-6 h-6 text-white" />
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">{toolCategory.category}</h3>
                <div className="grid grid-cols-2 gap-2">
                  {toolCategory.tools.map((tool) => (
                    <div key={tool} className="flex items-center text-gray-600">
                      <Cog className="w-4 h-4 mr-2 text-blue-600" />
                      {tool}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Features and Batch Information */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white rounded-2xl shadow-lg p-8 animate-slide-up">
            <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
              <Wrench className="w-6 h-6 mr-3 text-blue-600" />
              Batch Timings
            </h3>
            <ul className="space-y-3 text-gray-600">
              <li className="flex items-center">
                <span className="w-2 h-2 bg-blue-600 rounded-full mr-3"></span>
                Regular batches everyday – Flexible timings
              </li>
              <li className="flex items-center">
                <span className="w-2 h-2 bg-blue-600 rounded-full mr-3"></span>
                Duration: 1.5 – 2 months
              </li>
              <li className="flex items-center">
                <span className="w-2 h-2 bg-blue-600 rounded-full mr-3"></span>
                Weekend (Sat & Sun): 2.5 to 3 months
              </li>
            </ul>
          </div>

          <div className="bg-gradient-to-r from-green-50 to-blue-50 rounded-2xl shadow-lg p-8 animate-slide-up">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Salient Features</h3>
            <ul className="space-y-3 text-gray-700">
              <li className="flex items-center">
                <span className="text-green-600 mr-3">✓</span>
                Training by Industrial experts
              </li>
              <li className="flex items-center">
                <span className="text-green-600 mr-3">✓</span>
                Interaction with experienced professionals
              </li>
              <li className="flex items-center">
                <span className="text-green-600 mr-3">✓</span>
                Lifetime membership
              </li>
              <li className="flex items-center">
                <span className="text-green-600 mr-3">✓</span>
                100% Job assistance
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}
