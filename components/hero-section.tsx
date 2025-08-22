import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export default function HeroSection() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-background to-muted"
    >
      <div className="absolute inset-0 bg-[url('/digital-marketing-workspace.png')] bg-cover bg-center opacity-10"></div>
      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1
          className="text-4xl md:text-6xl lg:text-7xl font-bold text-primary mb-6"
          style={{ fontFamily: "var(--font-work-sans)" }}
        >
          Elevate Your Brand with
          <span className="text-accent block mt-2">Creative Solutions</span>
        </h1>
        <p
          className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto leading-relaxed"
          style={{ fontFamily: "var(--font-open-sans)" }}
        >
          We're a full-service digital marketing agency specializing in branding, marketing, advertising, and innovative
          strategies that drive real results for your business.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground px-8 py-4 text-lg">
            Start Your Project
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
          <Button
            variant="outline"
            size="lg"
            className="px-8 py-4 text-lg border-primary text-primary hover:bg-primary hover:text-primary-foreground bg-transparent"
          >
            View Our Work
          </Button>
        </div>
      </div>
    </section>
  )
}
