import { CheckCircle, Users, Award, BookOpen } from "lucide-react"

export default function Intro() {
  const features = [
    {
      icon: Users,
      title: "Expert Instructors",
      description: "Learn from industry professionals with years of real-world experience",
    },
    {
      icon: BookOpen,
      title: "Comprehensive Curriculum",
      description: "Up-to-date course content designed to meet current industry standards",
    },
    {
      icon: Award,
      title: "Certified Programs",
      description: "Earn recognized certifications that boost your career prospects",
    },
  ]

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Why Choose DITA?</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We're committed to providing exceptional education and training that prepares you for success in today's
              competitive world.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {features.map((feature, index) => (
              <div
                key={feature.title}
                className="glass rounded-2xl p-8 text-center hover:shadow-lg transition-all duration-300 animate-slide-up"
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <div className="bg-blue-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                  <feature.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>

          <div className="glass rounded-2xl p-8 md:p-12 animate-slide-up">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <div>
                <h3 className="text-3xl font-bold text-gray-900 mb-6">Empowering Success Through Education</h3>
                <p className="text-gray-600 mb-6">
                  At DITA, we believe that quality education is the foundation of personal and professional growth. Our
                  comprehensive training programs are designed to equip you with the skills and knowledge needed to
                  excel in your chosen field.
                </p>
                <ul className="space-y-3">
                  {[
                    "Industry-relevant curriculum",
                    "Hands-on practical training",
                    "Career placement assistance",
                    "Flexible learning schedules",
                  ].map((item) => (
                    <li key={item} className="flex items-center text-gray-700">
                      <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="relative">
                <div className="aspect-square rounded-2xl overflow-hidden">
                  <img
                    src="/placeholder.svg?height=400&width=400"
                    alt="Students Learning"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
