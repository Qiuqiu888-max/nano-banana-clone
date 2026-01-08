import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { ImageUploader } from "@/components/image-uploader"
import { UseCases } from "@/components/use-cases"
import { Testimonials } from "@/components/testimonials"
import { FAQ } from "@/components/faq"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <HeroSection />
      <ImageUploader />
      <UseCases />
      <Testimonials />
      <FAQ />
      <Footer />
    </main>
  )
}
