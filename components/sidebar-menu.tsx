"use client"

import { useState } from "react"
import { ChevronDown, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"

interface SidebarMenuProps {
  onSelectCourse: (courseId: string) => void
}

export default function SidebarMenu({ onSelectCourse }: SidebarMenuProps) {
  const [expandedSections, setExpandedSections] = useState<string[]>(["it-training"])

  const menuItems = [
    {
      id: "it-training",
      title: "IT Training",
      color: "bg-blue-500",
      items: [
        { id: "web-development", title: "Web Development" },
        { id: "mobile-development", title: "Mobile Development" },
        { id: "data-science", title: "Data Science" },
        { id: "cybersecurity", title: "Cybersecurity" },
        { id: "cloud-computing", title: "Cloud Computing" },
        { id: "ai-ml", title: "AI & Machine Learning" },
      ],
    },
    {
      id: "aviation-training",
      title: "Aviation Training",
      color: "bg-green-500",
      items: [
        { id: "commercial-pilot", title: "Commercial Pilot License" },
        { id: "cabin-crew", title: "Cabin Crew Training" },
        { id: "ground-staff", title: "Ground Staff Training" },
        { id: "aircraft-maintenance", title: "Aircraft Maintenance" },
        { id: "air-traffic-control", title: "Air Traffic Control" },
      ],
    },
    {
      id: "industrial-design",
      title: "Industrial Design",
      color: "bg-purple-500",
      items: [
        { id: "autocad", title: "AutoCAD" },
        { id: "solidworks", title: "SolidWorks" },
        { id: "catia", title: "CATIA" },
        { id: "creo", title: "Creo Parametric" },
        { id: "ansys", title: "ANSYS" },
        { id: "hypermesh", title: "Hypermesh" },
      ],
    },
    {
      id: "business-training",
      title: "Business Training",
      color: "bg-orange-500",
      items: [
        { id: "digital-marketing", title: "Digital Marketing" },
        { id: "financial-management", title: "Financial Management" },
        { id: "hr-management", title: "HR Management" },
        { id: "operations", title: "Operations Management" },
        { id: "entrepreneurship", title: "Entrepreneurship" },
      ],
    },
    {
      id: "personality-development",
      title: "Personality Development",
      color: "bg-pink-500",
      items: [
        { id: "communication-skills", title: "Communication Skills" },
        { id: "leadership", title: "Leadership Training" },
        { id: "public-speaking", title: "Public Speaking" },
        { id: "interview-skills", title: "Interview Skills" },
        { id: "soft-skills", title: "Soft Skills" },
      ],
    },
    {
      id: "test-preparation",
      title: "Test Preparation",
      color: "bg-red-500",
      items: [
        { id: "gre", title: "GRE Preparation" },
        { id: "gmat", title: "GMAT Preparation" },
        { id: "toefl", title: "TOEFL Preparation" },
        { id: "ielts", title: "IELTS Preparation" },
        { id: "sat", title: "SAT Preparation" },
      ],
    },
  ]

  const toggleSection = (sectionId: string) => {
    setExpandedSections((prev) =>
      prev.includes(sectionId) ? prev.filter((id) => id !== sectionId) : [...prev, sectionId],
    )
  }

  const handleCourseClick = (courseId: string) => {
    onSelectCourse(courseId)
  }

  return (
    <div
      className="bg-white/90 backdrop-blur-sm rounded-xl shadow-lg animate-slide-up"
      style={{ animationDelay: "0.4s" }}
    >
      <div className="p-4 sm:p-6">
        <h3 className="text-lg sm:text-xl font-bold text-gray-800 mb-4 sm:mb-6">Training Programs</h3>
        <div className="space-y-2">
          {menuItems.map((section) => (
            <div key={section.id} className="border border-gray-200 rounded-lg overflow-hidden">
              <Button
                variant="ghost"
                onClick={() => toggleSection(section.id)}
                className="w-full justify-between p-3 sm:p-4 hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-center space-x-3">
                  <div className={`w-3 h-3 rounded-full ${section.color}`}></div>
                  <span className="font-medium text-gray-800 text-sm sm:text-base">{section.title}</span>
                </div>
                {expandedSections.includes(section.id) ? (
                  <ChevronDown className="w-4 h-4 text-gray-600" />
                ) : (
                  <ChevronRight className="w-4 h-4 text-gray-600" />
                )}
              </Button>

              {expandedSections.includes(section.id) && (
                <div className="bg-gray-50 border-t border-gray-200">
                  {section.items.map((item) => (
                    <button
                      key={item.id}
                      onClick={() => handleCourseClick(item.id)}
                      className="w-full text-left px-6 sm:px-8 py-2 sm:py-3 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors border-b border-gray-100 last:border-b-0"
                    >
                      {item.title}
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
