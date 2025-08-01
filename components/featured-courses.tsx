import { Button } from "@/components/ui/button"
import CourseCard from "./course-card"
import { courses } from "@/lib/data"
import Link from "next/link"

export default function FeaturedCourses() {
  const featuredCourses = courses.slice(0, 3)

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Featured Courses</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Explore our most popular training programs designed to advance your career
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {featuredCourses.map((course, index) => (
              <div key={course.id} className="animate-slide-up" style={{ animationDelay: `${index * 0.2}s` }}>
                <CourseCard course={course} />
              </div>
            ))}
          </div>

          <div className="text-center animate-fade-in">
            <Link href="/courses">
              <Button size="lg" className="bg-blue-600 hover:bg-blue-700">
                View All Courses
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
