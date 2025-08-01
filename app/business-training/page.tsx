import Navbar from "@/components/navbar"
import Image from "next/image"
import { DollarSign, Shield, Heart } from "lucide-react"

export default function BusinessTrainingPage() {
  const services = [
    {
      title: "Financial Consulting",
      description: "Expert financial advice and planning services",
      icon: DollarSign,
      image: "/placeholder.svg?height=300&width=400&text=Financial+Consulting",
      features: ["Investment Planning", "Tax Optimization", "Risk Assessment", "Portfolio Management"],
    },
    {
      title: "ICICI Prudential Insurance",
      description: "Comprehensive life and investment insurance solutions",
      icon: Shield,
      image: "/placeholder.svg?height=300&width=400&text=Life+Insurance",
      features: ["Life Insurance", "Investment Plans", "Retirement Planning", "Child Education Plans"],
    },
    {
      title: "Health Insurance",
      description: "Protect your family with comprehensive health coverage",
      icon: Heart,
      image: "/placeholder.svg?height=300&width=400&text=Health+Insurance",
      features: ["Family Health Plans", "Critical Illness Cover", "Cashless Treatment", "Pre & Post Hospitalization"],
    },
    {
      title: "General Insurance",
      description: "Complete protection for your assets and property",
      icon: Shield,
      image: "/placeholder.svg?height=300&width=400&text=General+Insurance",
      features: ["Motor Insurance", "Home Insurance", "Travel Insurance", "Business Insurance"],
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-blue-50">
      <Navbar />

      {/* Hero Section */}
      <div className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-green-600 to-blue-600 opacity-90"></div>
        <Image
          src="/placeholder.svg?height=600&width=1200&text=Business+Training+Background"
          alt="Business Training Background"
          fill
          className="object-cover -z-10"
        />
        <div className="relative container mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 animate-fade-in">Business Training</h1>
          <p className="text-xl text-green-100 max-w-3xl mx-auto animate-slide-up">
            Comprehensive business solutions including financial consulting and insurance services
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
                <div className="absolute top-4 left-4 bg-green-600 p-3 rounded-lg">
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
                        <span className="w-2 h-2 bg-green-600 rounded-full mr-2"></span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                <button className="w-full mt-6 bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 transition-colors duration-300">
                  Get Quote
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
