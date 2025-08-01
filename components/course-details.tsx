"use client"

import { useState } from "react"
import { Clock, Users, Award, BookOpen, Star, Calendar, DollarSign, CheckCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"

interface CourseDetailsProps {
  initialTab?: string
}

export default function CourseDetails({ initialTab = "web-development" }: CourseDetailsProps) {
  const [activeTab, setActiveTab] = useState(initialTab)

  const courseData: Record<string, any> = {
    "web-development": {
      title: "Full Stack Web Development",
      category: "IT Training",
      duration: "6 months",
      level: "Beginner to Advanced",
      students: "500+",
      rating: 4.8,
      price: "₹45,000",
      description:
        "Master modern web development with React, Node.js, and MongoDB. Build real-world projects and get job-ready skills.",
      highlights: [
        "React.js & Next.js Development",
        "Node.js & Express Backend",
        "MongoDB Database",
        "RESTful API Development",
        "Authentication & Security",
        "Deployment & DevOps",
      ],
      curriculum: [
        { module: "HTML5 & CSS3 Fundamentals", duration: "2 weeks" },
        { module: "JavaScript ES6+", duration: "3 weeks" },
        { module: "React.js Development", duration: "4 weeks" },
        { module: "Node.js & Express", duration: "3 weeks" },
        { module: "Database Design & MongoDB", duration: "2 weeks" },
        { module: "API Development", duration: "2 weeks" },
        { module: "Authentication & Security", duration: "2 weeks" },
        { module: "Testing & Deployment", duration: "2 weeks" },
        { module: "Capstone Project", duration: "4 weeks" },
      ],
      prerequisites: ["Basic computer knowledge", "Logical thinking ability"],
      certifications: ["DITA Web Development Certificate", "Industry Partner Certification"],
      careerPaths: ["Frontend Developer", "Backend Developer", "Full Stack Developer", "Web Application Developer"],
    },
    "commercial-pilot": {
      title: "Commercial Pilot License (CPL)",
      category: "Aviation Training",
      duration: "18 months",
      level: "Professional",
      students: "200+",
      rating: 4.9,
      price: "₹25,00,000",
      description:
        "Comprehensive commercial pilot training program with modern aircraft fleet and experienced instructors. DGCA approved curriculum.",
      highlights: [
        "DGCA Approved Training",
        "Modern Aircraft Fleet",
        "Experienced Flight Instructors",
        "Ground School Classes",
        "Flight Simulator Training",
        "Job Placement Assistance",
      ],
      curriculum: [
        { module: "Ground School Theory", duration: "3 months" },
        { module: "Private Pilot License (PPL)", duration: "4 months" },
        { module: "Instrument Rating (IR)", duration: "3 months" },
        { module: "Commercial Pilot Training", duration: "4 months" },
        { module: "Multi-Engine Rating", duration: "2 months" },
        { module: "Airline Transport Pilot Theory", duration: "2 months" },
      ],
      prerequisites: ["Class 12 with Physics & Mathematics", "Medical fitness certificate", "English proficiency"],
      certifications: ["DGCA Commercial Pilot License", "Instrument Rating", "Multi-Engine Rating"],
      careerPaths: ["Commercial Airline Pilot", "Charter Pilot", "Flight Instructor", "Corporate Pilot"],
    },
    "data-science": {
      title: "Data Science & Analytics",
      category: "IT Training",
      duration: "8 months",
      level: "Intermediate to Advanced",
      students: "300+",
      rating: 4.7,
      price: "₹65,000",
      description:
        "Comprehensive data science program covering Python, machine learning, and big data analytics with real-world projects.",
      highlights: [
        "Python Programming",
        "Machine Learning Algorithms",
        "Data Visualization",
        "Big Data Technologies",
        "Statistical Analysis",
        "Real-world Projects",
      ],
      curriculum: [
        { module: "Python for Data Science", duration: "3 weeks" },
        { module: "Statistics & Probability", duration: "2 weeks" },
        { module: "Data Manipulation with Pandas", duration: "2 weeks" },
        { module: "Data Visualization", duration: "2 weeks" },
        { module: "Machine Learning Fundamentals", duration: "4 weeks" },
        { module: "Advanced ML Algorithms", duration: "3 weeks" },
        { module: "Deep Learning", duration: "3 weeks" },
        { module: "Big Data Technologies", duration: "2 weeks" },
        { module: "Capstone Project", duration: "3 weeks" },
      ],
      prerequisites: ["Basic mathematics", "Programming fundamentals", "Statistical concepts"],
      certifications: ["DITA Data Science Certificate", "Python Institute Certification"],
      careerPaths: ["Data Scientist", "Data Analyst", "ML Engineer", "Business Intelligence Analyst"],
    },
  }

  const course = courseData[activeTab] || courseData["web-development"]

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">{course.title}</h2>
            <Badge variant="secondary" className="mt-2">
              {course.category}
            </Badge>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold text-blue-600">{course.price}</div>
            <div className="flex items-center mt-1">
              <Star className="w-4 h-4 text-yellow-500 fill-current" />
              <span className="ml-1 text-sm text-gray-600">
                {course.rating} ({course.students} students)
              </span>
            </div>
          </div>
        </div>

        <p className="text-gray-700 mb-6">{course.description}</p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <div className="flex items-center">
            <Clock className="w-5 h-5 text-blue-600 mr-2" />
            <div>
              <div className="text-sm text-gray-600">Duration</div>
              <div className="font-semibold">{course.duration}</div>
            </div>
          </div>
          <div className="flex items-center">
            <BookOpen className="w-5 h-5 text-green-600 mr-2" />
            <div>
              <div className="text-sm text-gray-600">Level</div>
              <div className="font-semibold">{course.level}</div>
            </div>
          </div>
          <div className="flex items-center">
            <Users className="w-5 h-5 text-purple-600 mr-2" />
            <div>
              <div className="text-sm text-gray-600">Students</div>
              <div className="font-semibold">{course.students}</div>
            </div>
          </div>
          <div className="flex items-center">
            <Award className="w-5 h-5 text-orange-600 mr-2" />
            <div>
              <div className="text-sm text-gray-600">Certificate</div>
              <div className="font-semibold">Yes</div>
            </div>
          </div>
        </div>
      </div>

      <Tabs defaultValue="overview" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="curriculum">Curriculum</TabsTrigger>
          <TabsTrigger value="requirements">Requirements</TabsTrigger>
          <TabsTrigger value="career">Career</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Course Highlights</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {course.highlights.map((highlight: string, index: number) => (
                  <div key={index} className="flex items-center">
                    <CheckCircle className="w-5 h-5 text-green-600 mr-3" />
                    <span>{highlight}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="curriculum" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Course Curriculum</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {course.curriculum.map((module: any, index: number) => (
                  <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div className="flex items-center">
                      <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-semibold mr-4">
                        {index + 1}
                      </div>
                      <span className="font-medium">{module.module}</span>
                    </div>
                    <Badge variant="outline">{module.duration}</Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="requirements" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Prerequisites & Certifications</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div>
                  <h4 className="font-semibold mb-3">Prerequisites</h4>
                  <ul className="space-y-2">
                    {course.prerequisites.map((req: string, index: number) => (
                      <li key={index} className="flex items-center">
                        <CheckCircle className="w-4 h-4 text-blue-600 mr-2" />
                        {req}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold mb-3">Certifications</h4>
                  <ul className="space-y-2">
                    {course.certifications.map((cert: string, index: number) => (
                      <li key={index} className="flex items-center">
                        <Award className="w-4 h-4 text-orange-600 mr-2" />
                        {cert}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="career" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Career Opportunities</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {course.careerPaths.map((career: string, index: number) => (
                  <div key={index} className="p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg">
                    <div className="flex items-center">
                      <Calendar className="w-5 h-5 text-blue-600 mr-3" />
                      <span className="font-medium">{career}</span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      <div className="mt-6 flex flex-col sm:flex-row gap-4">
        <Button className="flex-1 bg-blue-600 hover:bg-blue-700">
          <DollarSign className="w-4 h-4 mr-2" />
          Enroll Now
        </Button>
        <Button variant="outline" className="flex-1 bg-transparent">
          Download Brochure
        </Button>
      </div>
    </div>
  )
}
