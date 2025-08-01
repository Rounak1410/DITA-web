import Navbar from "@/components/navbar"
import HeroSection from "@/components/hero-section"
import MainContent from "@/components/main-content"
import Footer from "@/components/footer"

export default function Home() {
  return (
    <div className="min-h-screen w-full">
      <Navbar />
      <HeroSection />
      <MainContent />
      <Footer />
    </div>
  )
}
