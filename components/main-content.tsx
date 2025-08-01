"use client"

import { useState } from "react"
import Image from "next/image"
import { Users, Award, Globe, BookOpen, Target, Star, GraduationCap, MapPin, Phone, Mail, Search } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import SidebarMenu from "./sidebar-menu"
import CourseDetails from "./course-details"
import GeminiChatbot from "./gemini-chatbot"

export default function MainContent() {
  const [selectedCourse, setSelectedCourse] = useState<string | null>(null)

  const handleCourseSelect = (courseId: string) => {
    setSelectedCourse(courseId)
    const courseSection = document.getElementById("course-details")
    if (courseSection) {
      courseSection.scrollIntoView({ behavior: "smooth" })
    }
  }

  const features = [
    {
      icon: Globe,
      title: "Global Standards",
      description: "Training programs aligned with international industry standards and best practices",
    },
    {
      icon: Users,
      title: "Expert Faculty",
      description: "Learn from industry professionals with years of real-world experience",
    },
    {
      icon: Target,
      title: "Placement Assistance",
      description: "Comprehensive placement support with high success rate in job placements",
    },
    {
      icon: BookOpen,
      title: "Practical Learning",
      description: "Hands-on training with real projects and industry-relevant case studies",
    },
    {
      icon: Award,
      title: "Certified Programs",
      description: "Industry-recognized certifications that add value to your professional profile",
    },
    {
      icon: Star,
      title: "Flexible Batches",
      description: "Weekend and weekday batches to accommodate working professionals",
    },
  ]

  const socialLinks = [
    {
      name: "Twitter",
      url: "https://x.com/DipstambhA/status/1128252884825427968?s=08",
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      ),
      color: "bg-blue-500 hover:bg-blue-600",
    },
    {
      name: "Facebook",
      url: "https://www.facebook.com/DipstambhITA/",
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
        </svg>
      ),
      color: "bg-blue-600 hover:bg-blue-700",
    },
    {
      name: "WhatsApp",
      url: "https://api.whatsapp.com/send?phone=+919890413967",
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488" />
        </svg>
      ),
      color: "bg-green-500 hover:bg-green-600",
    },
    {
      name: "LinkedIn",
      url: "https://www.linkedin.com/in/nikhil-rohinikar-883666b6/",
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
        </svg>
      ),
      color: "bg-blue-700 hover:bg-blue-800",
    },
  ]

  return (
    <div className="relative w-full min-h-screen">
      {/* New Attractive Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
        <div className="absolute inset-0 opacity-40">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-400/10 via-transparent to-purple-400/10"></div>
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `radial-gradient(circle at 25px 25px, rgba(156, 146, 172, 0.05) 2px, transparent 2px)`,
              backgroundSize: "50px 50px",
            }}
          ></div>
        </div>
      </div>

      <div className="relative z-10 w-full px-4 sm:px-6 lg:px-8 py-4 sm:py-6 lg:py-8">
        <div className="grid grid-cols-1 xl:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
          {/* Main Content Area */}
          <div className="xl:col-span-3">
            <div className="bg-white/90 backdrop-blur-sm rounded-xl shadow-lg p-4 sm:p-6 lg:p-8 animate-slide-up">
              {/* D.I.T.A Title */}
              <div className="text-center mb-6 sm:mb-8">
                <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-800 mb-4 animate-fade-in">
                  D.I.T.A
                </h1>
                <div className="w-24 h-1 bg-gradient-to-r from-yellow-400 to-orange-500 mx-auto rounded-full"></div>
              </div>

              {/* Logo Section */}
              <div className="flex justify-center mb-6 sm:mb-8 animate-slide-up" style={{ animationDelay: "0.3s" }}>
                <div className="relative group">
                  <div className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl p-4 sm:p-6 lg:p-8 shadow-2xl transform group-hover:scale-105 transition-all duration-300">
                    <div className="relative w-60 sm:w-80 h-32 sm:h-48 flex items-center justify-center">
                      <div className="absolute w-24 sm:w-32 h-24 sm:h-32 rounded-full border-4 border-yellow-400 flex items-center justify-center">
                        <div className="w-18 sm:w-24 h-18 sm:h-24 rounded-full border-2 border-yellow-400 flex items-center justify-center">
                          <div className="w-12 sm:w-16 h-12 sm:h-16 rounded-full border-2 border-yellow-400 flex items-center justify-center">
                            <div className="w-6 sm:w-8 h-6 sm:h-8 rounded-full bg-yellow-400"></div>
                          </div>
                        </div>
                      </div>
                      <div className="absolute transform rotate-45">
                        <div className="w-12 sm:w-16 h-3 sm:h-4 bg-gray-300 rounded-full relative">
                          <div className="absolute -top-1.5 sm:-top-2 left-3 sm:left-4 w-6 sm:w-8 h-6 sm:h-8 bg-gray-300 rounded-full"></div>
                          <div className="absolute -bottom-0.5 sm:-bottom-1 right-1.5 sm:right-2 w-4 sm:w-6 h-1.5 sm:h-2 bg-gray-300 rounded-full"></div>
                          <div className="absolute -bottom-0.5 sm:-bottom-1 left-4 sm:left-6 w-4 sm:w-6 h-1.5 sm:h-2 bg-gray-300 rounded-full"></div>
                        </div>
                      </div>
                    </div>
                    <div className="text-center mt-4">
                      <h2 className="text-2xl sm:text-4xl font-bold text-white tracking-wider">Dipstambh</h2>
                    </div>
                  </div>
                  <div className="absolute inset-0 bg-blue-400 rounded-2xl blur-xl opacity-20 group-hover:opacity-30 transition-opacity duration-300 -z-10"></div>
                </div>
              </div>

              {/* Welcome Text and Enhanced Information */}
              <div className="text-center animate-slide-up mb-8" style={{ animationDelay: "0.6s" }}>
                <p className="text-gray-600 text-base sm:text-lg leading-relaxed max-w-2xl mx-auto mb-6">
                  Welcome to Dipstambh International Training Academy, where we illuminate the path to your success. Our
                  comprehensive training programs are designed to guide you towards excellence in your chosen field.
                </p>

                {/* Academy Mission */}
                <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-6 rounded-xl border border-blue-100 mb-8">
                  <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center justify-center">
                    <Target className="w-6 h-6 mr-3 text-blue-600" />
                    Our Mission
                  </h3>
                  <p className="text-gray-700 text-base leading-relaxed mb-6">
                    At DITA, we are committed to providing world-class education and training that bridges the gap
                    between academic knowledge and industry requirements. Our mission is to empower individuals with the
                    skills, knowledge, and confidence needed to excel in today's competitive global marketplace.
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
                    <div>
                      <h4 className="font-semibold text-gray-800 mb-2 flex items-center">
                        <Globe className="w-5 h-5 mr-2 text-blue-600" />
                        Global Standards
                      </h4>
                      <p className="text-gray-700 text-sm leading-relaxed">
                        Training programs designed to meet international standards and open doors to global
                        opportunities.
                      </p>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-800 mb-2 flex items-center">
                        <GraduationCap className="w-5 h-5 mr-2 text-green-600" />
                        Excellence in Education
                      </h4>
                      <p className="text-gray-700 text-sm leading-relaxed">
                        Over a decade of experience in delivering quality education and professional training.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Why Choose DITA */}
                <div className="bg-white/80 backdrop-blur-sm p-6 rounded-lg shadow-sm border text-left">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4 text-center">Why Choose DITA?</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {features.map((feature, index) => (
                      <div key={index} className="text-center p-4 rounded-lg hover:bg-gray-50/80 transition-colors">
                        <feature.icon className="w-12 h-12 mx-auto mb-4 text-blue-600" />
                        <h5 className="font-semibold text-gray-900 mb-2">{feature.title}</h5>
                        <p className="text-gray-600 text-sm">{feature.description}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Course Details Section */}
              {selectedCourse && (
                <div id="course-details" className="mt-6 sm:mt-8 animate-slide-up" style={{ animationDelay: "0.9s" }}>
                  <CourseDetails initialTab={selectedCourse} />
                </div>
              )}
            </div>
          </div>

          {/* Sidebar */}
          <div className="xl:col-span-1 space-y-4 sm:space-y-6">
            {/* Search Box */}
            <div
              className="bg-white/90 backdrop-blur-sm rounded-xl shadow-lg p-4 sm:p-6 animate-slide-up"
              style={{ animationDelay: "0.2s" }}
            >
              <div className="relative">
                <Input
                  type="text"
                  placeholder="Search..."
                  className="pr-12 h-10 sm:h-12 text-base sm:text-lg border-2 border-gray-200 focus:border-blue-500 transition-colors duration-300"
                />
                <Button
                  size="sm"
                  className="absolute right-1 top-1 h-8 w-8 sm:h-10 sm:w-10 bg-orange-500 hover:bg-orange-600 transition-colors duration-300"
                >
                  <Search className="w-4 h-4" />
                </Button>
              </div>
            </div>

            {/* Training Programs Menu */}
            <SidebarMenu onSelectCourse={handleCourseSelect} />
          </div>
        </div>

        {/* Full Screen YouTube Video Section */}
        <div className="mt-8 sm:mt-12 lg:mt-16 w-full bg-black rounded-xl overflow-hidden shadow-2xl">
          <div className="relative w-full" style={{ paddingBottom: "56.25%" }}>
            <iframe
              className="absolute top-0 left-0 w-full h-full"
              src="https://www.youtube.com/embed/Mi3qn8xwm4k?autoplay=0&mute=0&controls=1&showinfo=1&rel=0"
              title="Dipstambh International Training Academy (D.I.T.A.) - Aviation Training Presentation"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
          <div className="bg-gray-900 text-white p-4 text-center">
            <h4 className="text-lg font-semibold mb-2">DITA Aviation Training Presentation</h4>
            <p className="text-gray-300 text-sm">
              Watch our comprehensive presentation about Aviation Training and other expert programs offered at DITA.
              Learn about our state-of-the-art facilities and experienced instructors.
            </p>
          </div>
        </div>

        {/* About Us Section */}
        <div className="mt-8 sm:mt-12 lg:mt-16 animate-slide-up" style={{ animationDelay: "0.8s" }}>
          <div className="bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 rounded-2xl shadow-2xl overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8 p-4 sm:p-6 lg:p-8">
              {/* Founder Section */}
              <div className="text-center animate-fade-in">
                <h2 className="text-xl sm:text-2xl font-bold text-white mb-4 sm:mb-6">Founder</h2>
                <div className="relative group mx-auto w-fit">
                  <div className="relative overflow-hidden rounded-2xl shadow-2xl">
                    <Image
                      src="/images/founder-nikhil.png"
                      alt="Mr. Nikhil Rohinikar - Founder"
                      width={240}
                      height={300}
                      className="object-cover group-hover:scale-105 transition-transform duration-500 w-full max-w-[280px]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </div>
                  <div className="absolute inset-0 rounded-2xl bg-blue-500/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10"></div>
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-white mt-4 sm:mt-6 mb-2">Mr. Nikhil Rohinikar</h3>
                <p className="text-gray-300 text-sm">Founder & Director</p>
              </div>

              {/* About Us Section */}
              <div className="animate-slide-up" style={{ animationDelay: "0.2s" }}>
                <h2 className="text-xl sm:text-2xl font-bold text-white mb-4 sm:mb-6">ABOUT US</h2>
                <div className="space-y-4 text-gray-300">
                  <p className="leading-relaxed text-sm sm:text-base">
                    We Dipstambh International Training Academy with associated Partners gives you job oriented Training
                    in fields of Aviation, Information Technology, Robotics and many more.
                  </p>
                  <p className="text-base sm:text-lg font-semibold text-blue-400 italic">
                    We give you wing's to fly high...
                  </p>
                  <div className="mt-6 p-4 bg-gray-800/50 rounded-lg border border-gray-700">
                    <p className="text-blue-400 font-medium text-sm sm:text-base">Visit our website:</p>
                    <a
                      href="https://dita.hitentechnologies.com"
                      className="text-blue-300 hover:text-blue-200 transition-colors duration-300 underline text-sm sm:text-base break-all"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      https://dita.hitentechnologies.com
                    </a>
                  </div>
                </div>
              </div>

              {/* Contact Us Section */}
              <div className="animate-slide-up" style={{ animationDelay: "0.4s" }}>
                <h2 className="text-xl sm:text-2xl font-bold text-white mb-4 sm:mb-6">Contact Us</h2>
                <div className="space-y-4 text-gray-300">
                  {/* Address */}
                  <div className="flex items-start space-x-3">
                    <div className="bg-blue-600 p-2 rounded-lg mt-1 flex-shrink-0">
                      <MapPin className="w-4 h-4 text-white" />
                    </div>
                    <div>
                      <p className="font-medium text-white text-sm sm:text-base">Location:</p>
                      <p className="text-xs sm:text-sm leading-relaxed">
                        Vithai Bunglow, Kargil Vijay Nagar,
                        <br />
                        Next VTP House, Near Viman Nagar Bus Stop,
                        <br />
                        Pune 411014
                      </p>
                    </div>
                  </div>

                  {/* Email */}
                  <div className="flex items-center space-x-3">
                    <div className="bg-green-600 p-2 rounded-lg flex-shrink-0">
                      <Mail className="w-4 h-4 text-white" />
                    </div>
                    <div>
                      <p className="font-medium text-white text-sm sm:text-base">Email:</p>
                      <a
                        href="mailto:dita@hitentechnologies.com"
                        className="text-blue-300 hover:text-blue-200 transition-colors duration-300 text-xs sm:text-sm break-all"
                      >
                        dita@hitentechnologies.com
                      </a>
                    </div>
                  </div>

                  {/* Phone */}
                  <div className="flex items-center space-x-3">
                    <div className="bg-orange-600 p-2 rounded-lg flex-shrink-0">
                      <Phone className="w-4 h-4 text-white" />
                    </div>
                    <div>
                      <p className="font-medium text-white text-sm sm:text-base">Contact Us:</p>
                      <a
                        href="tel:+919890413967"
                        className="text-blue-300 hover:text-blue-200 transition-colors duration-300 text-xs sm:text-sm"
                      >
                        9890413967
                      </a>
                    </div>
                  </div>

                  {/* Social Media */}
                  <div className="mt-6">
                    <p className="font-medium text-white mb-4 text-sm sm:text-base">Follow Us:</p>
                    <div className="flex flex-wrap gap-3">
                      {socialLinks.map((social, index) => (
                        <a
                          key={index}
                          href={social.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`${social.color} text-white p-2 sm:p-3 rounded-lg transition-all duration-300 hover:scale-110 shadow-md`}
                          title={social.name}
                        >
                          {social.icon}
                        </a>
                      ))}
                    </div>
                  </div>

                  {/* Map */}
                  <div className="mt-6">
                    <div className="bg-gray-800/50 rounded-lg p-4 border border-gray-700">
                      <p className="text-white font-medium mb-2 text-sm sm:text-base">Find Us:</p>
                      <div className="rounded-lg h-48 sm:h-64 overflow-hidden">
                        <iframe
                          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3782.2!2d73.9197238!3d18.5607363!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2c1ed91c30e47%3A0x683b137c193b76a9!2sVTP+Realty!5e0!3m2!1sen!2sin!4v1642000000000!5m2!1sen!2sin"
                          width="100%"
                          height="100%"
                          style={{ border: 0 }}
                          allowFullScreen
                          loading="lazy"
                          referrerPolicy="no-referrer-when-downgrade"
                          className="rounded-lg"
                          title="DITA Location Map"
                        ></iframe>
                      </div>
                      <div className="mt-3 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
                        <a
                          href="https://www.google.com/maps/place/VTP+Realty,+Vithai+Bunglow,+Kargil+Vijay+Nagar,+Next+VTP+House,+Near+Viman+Nagar+Bus+Stop,+Pune+411014/@18.5607363,73.9197238,17z"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-blue-300 hover:text-blue-200 transition-colors duration-300 text-xs sm:text-sm underline"
                        >
                          View on Google Maps
                        </a>
                        <a
                          href="https://www.google.com/maps/dir//VTP+Realty,+Vithai+Bunglow,+Kargil+Vijay+Nagar,+Next+VTP+House,+Near+Viman+Nagar+Bus+Stop,+Pune+411014/@18.5607363,73.9197238,17z"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded text-xs sm:text-sm transition-colors duration-300"
                        >
                          Get Directions
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Enhanced NLP Chatbot */}
      <GeminiChatbot />
    </div>
  )
}
