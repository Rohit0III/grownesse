import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ExternalLink } from "lucide-react"

const portfolioItems = [
  {
    title: "TechStart Branding",
    category: "Branding",
    image: "/modern-tech-startup-logo.png",
    description:
      "Complete brand identity for a innovative tech startup including logo, color palette, and brand guidelines.",
  },
  {
    title: "E-commerce Campaign",
    category: "Digital Marketing",
    image: "/ecommerce-social-media-ads.png",
    description: "Multi-channel marketing campaign that increased online sales by 300% for a fashion e-commerce brand.",
  },
  {
    title: "Restaurant Social Media",
    category: "Social Media",
    image: "/restaurant-food-photography.png",
    description:
      "Social media strategy and content creation that doubled follower engagement for a local restaurant chain.",
  },
  {
    title: "SaaS Product Launch",
    category: "Advertising",
    image: "/saas-product-launch-ad.png",
    description: "Comprehensive launch campaign for a B2B SaaS platform including PPC, content marketing, and PR.",
  },
  {
    title: "Healthcare Rebranding",
    category: "Branding",
    image: "/healthcare-clinic-rebrand.png",
    description:
      "Complete rebranding project for a healthcare provider, modernizing their image and patient experience.",
  },
  {
    title: "Fitness App Marketing",
    category: "Digital Marketing",
    image: "/fitness-app-marketing.png",
    description: "App store optimization and user acquisition campaign that achieved 50K+ downloads in 3 months.",
  },
]

export default function PortfolioSection() {
  return (
    <section id="portfolio" className="py-20 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2
            className="text-3xl md:text-5xl font-bold text-primary mb-4"
            style={{ fontFamily: "var(--font-work-sans)" }}
          >
            Our Portfolio
          </h2>
          <p
            className="text-xl text-muted-foreground max-w-2xl mx-auto"
            style={{ fontFamily: "var(--font-open-sans)" }}
          >
            Explore our recent projects and see how we've helped businesses achieve their marketing goals.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {portfolioItems.map((item, index) => (
            <Card
              key={index}
              className="group overflow-hidden hover:shadow-xl transition-all duration-300 border-border"
            >
              <div className="relative overflow-hidden">
                <img
                  src={item.image || "/placeholder.svg"}
                  alt={item.title}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-primary/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <Button variant="secondary" size="sm">
                    <ExternalLink className="h-4 w-4 mr-2" />
                    View Project
                  </Button>
                </div>
              </div>
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <span
                    className="text-sm font-medium text-accent bg-accent/10 px-2 py-1 rounded"
                    style={{ fontFamily: "var(--font-open-sans)" }}
                  >
                    {item.category}
                  </span>
                </div>
                <h3
                  className="text-xl font-semibold text-card-foreground mb-2"
                  style={{ fontFamily: "var(--font-work-sans)" }}
                >
                  {item.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed" style={{ fontFamily: "var(--font-open-sans)" }}>
                  {item.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
