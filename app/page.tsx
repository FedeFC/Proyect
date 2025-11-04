import { Hero } from "@/components/hero"
import { About } from "@/components/about"
import { Testimonials } from "@/components/testimonials"
import { Pricing } from "@/components/pricing"
import { Schedule } from "@/components/schedule"
import { Contact } from "@/components/contact"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <About />
      <Testimonials />
      <Pricing />
      <Schedule />
      <Contact />
      <Footer />
    </main>
  )
}
