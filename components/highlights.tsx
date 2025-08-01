import { Zap, Globe, Users, Trophy } from "lucide-react"

export default function Highlights() {
  const highlights = [
    {
      icon: Zap,
      title: "Fast-Track Learning",
      description: "Accelerated programs designed to get you job-ready quickly",
      color: "from-yellow-400 to-orange-500",
    },
    {
      icon: Globe,
      title: "Global Recognition",
      description: "Internationally recognized certifications and partnerships",
      color: "from-blue-400 to-purple-500",
    },
    {
      icon: Users,
      title: "Community Support",
      description: "Join a network of successful professionals and mentors",
      color: "from-green-400 to-blue-500",
    },
    {
      icon: Trophy,
      title: "Proven Results",
      description: "95% of our graduates secure employment within 6 months",
      color: "from-purple-400 to-pink-500",
    },
  ]

  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">What Makes Us Different</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Discover the unique advantages that set DITA apart from other training institutes
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {highlights.map((highlight, index) => (
              <div
                key={highlight.title}
                className="group relative overflow-hidden rounded-2xl p-8 bg-white hover:shadow-xl transition-all duration-300 animate-slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${highlight.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}
                ></div>
                <div
                  className={`bg-gradient-to-br ${highlight.color} w-12 h-12 rounded-lg flex items-center justify-center mb-6`}
                >
                  <highlight.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">{highlight.title}</h3>
                <p className="text-gray-600">{highlight.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
