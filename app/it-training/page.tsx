import Navbar from "@/components/navbar"
import Image from "next/image"
import { Code, Database, Shield, Globe, Cpu, Smartphone } from "lucide-react"

export default function ITTrainingPage() {
  const courses = [
    {
      title: "Software Development Training",
      description: "Master modern programming languages and frameworks",
      icon: Code,
      image: "/placeholder.svg?height=300&width=400&text=Software+Development",
      features: [".NET Development", "JAVA Programming", "PHP Development", "Web Development"],
    },
    {
      title: "Database Management",
      description: "Learn to design and manage enterprise databases",
      icon: Database,
      image: "/placeholder.svg?height=300&width=400&text=Database+Management",
      features: ["SQL Server", "MySQL", "PostgreSQL", "Oracle Database"],
    },
    {
      title: "Cybersecurity",
      description: "Protect organizations from digital threats",
      icon: Shield,
      image: "/placeholder.svg?height=300&width=400&text=Cybersecurity",
      features: ["Network Security", "Ethical Hacking", "Security Operations", "Incident Response"],
    },
    {
      title: "Website Designing",
      description: "Create professional and responsive websites",
      icon: Globe,
      image: "/placeholder.svg?height=300&width=400&text=Website+Design",
      features: ["HTML/CSS", "JavaScript", "Responsive Design", "UI/UX Design"],
    },
    {
      title: "SAP Training",
      description: "Enterprise resource planning solutions",
      icon: Cpu,
      image: "/placeholder.svg?height=300&width=400&text=SAP+Training",
      features: ["SAP HANA", "S4HANA", "SAP Logistics", "SAP Financials"],
    },
    {
      title: "Mobile App Development",
      description: "Build native and cross-platform mobile applications",
      icon: Smartphone,
      image: "/placeholder.svg?height=300&width=400&text=Mobile+Development",
      features: ["Android Development", "iOS Development", "React Native", "Flutter"],
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <Navbar />

      {/* Hero Section */}
      <div className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 opacity-90"></div>
        <Image
          src="/placeholder.svg?height=600&width=1200&text=IT+Training+Background"
          alt="IT Training Background"
          fill
          className="object-cover -z-10"
        />
        <div className="relative container mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 animate-fade-in">IT Training Programs</h1>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto animate-slide-up">
            Master the latest technologies and advance your career in Information Technology
          </p>
        </div>
      </div>

      {/* Courses Grid */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {courses.map((course, index) => (
            <div
              key={course.title}
              className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 animate-slide-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={course.image || "/placeholder.svg"}
                  alt={course.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-4 left-4 bg-blue-600 p-3 rounded-lg">
                  <course.icon className="w-6 h-6 text-white" />
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-3">{course.title}</h3>
                <p className="text-gray-600 mb-4">{course.description}</p>

                <div className="space-y-2">
                  <h4 className="font-semibold text-gray-800">Key Features:</h4>
                  <ul className="grid grid-cols-2 gap-1 text-sm text-gray-600">
                    {course.features.map((feature) => (
                      <li key={feature} className="flex items-center">
                        <span className="w-2 h-2 bg-blue-600 rounded-full mr-2"></span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                <button className="w-full mt-6 bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-colors duration-300">
                  Learn More
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
