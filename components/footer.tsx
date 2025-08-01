import Link from "next/link"
import {
  GraduationCap,
  MapPin,
  Phone,
  Mail,
  Facebook,
  Twitter,
  LinkedinIcon as LinkedIn,
  Instagram,
} from "lucide-react"

export default function Footer() {
  const quickLinks = [
    { href: "/", label: "Home" },
    { href: "/courses", label: "Courses" },
    { href: "/about", label: "About Us" },
    { href: "/contact", label: "Contact" },
  ]

  const courses = [
    { href: "/it-training", label: "IT Training" },
    { href: "/aviation-training", label: "Aviation Training" },
    { href: "/business-training", label: "Business Training" },
    { href: "/personality-development", label: "Professional Development" },
    { href: "/language-training", label: "Language Training" },
  ]

  const socialLinks = [
    {
      icon: Twitter,
      href: "https://x.com/DipstambhA/status/1128252884825427968?s=08",
      label: "Twitter",
    },
    {
      icon: Facebook,
      href: "https://www.facebook.com/DipstambhITA/",
      label: "Facebook",
    },
    {
      icon: LinkedIn,
      href: "https://www.linkedin.com/in/nikhil-rohinikar-883666b6/",
      label: "LinkedIn",
    },
    {
      icon: Instagram,
      href: "#",
      label: "Instagram",
    },
  ]

  return (
    <footer className="bg-gray-900 text-white">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center space-x-2 mb-6">
              <GraduationCap className="w-8 h-8 text-blue-400" />
              <span className="text-2xl font-bold">DITA</span>
            </div>
            <p className="text-gray-300 mb-6">
              Dipstambh International Training Academy - Empowering minds, shaping futures through quality education and
              professional training.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-gray-800 p-2 rounded-lg hover:bg-blue-600 transition-colors"
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Quick Links</h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-gray-300 hover:text-blue-400 transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Courses */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Popular Courses</h3>
            <ul className="space-y-3">
              {courses.map((course) => (
                <li key={course.label}>
                  <Link href={course.href} className="text-gray-300 hover:text-blue-400 transition-colors">
                    {course.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Contact Info</h3>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-blue-400 mt-1" />
                <div className="text-gray-300">
                  <p>Vithai Bunglow, Kargil Vijay Nagar</p>
                  <p>Next VTP House, Near Viman Nagar Bus Stop</p>
                  <p>Pune 411014</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-blue-400" />
                <a href="tel:+919890413967" className="text-gray-300 hover:text-blue-400 transition-colors">
                  9890413967
                </a>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-blue-400" />
                <a
                  href="mailto:dita@hitentechnologies.com"
                  className="text-gray-300 hover:text-blue-400 transition-colors"
                >
                  dita@hitentechnologies.com
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 text-center">
          <p className="text-gray-400">
            © {new Date().getFullYear()} Dipstambh International Training Academy. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
