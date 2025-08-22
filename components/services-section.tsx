import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Palette, TrendingUp, Megaphone, Search, Users, BarChart3 } from "lucide-react"

const services = [
  {
    icon: Palette,
    title: "Branding & Identity",
    description:
      "Create memorable brand identities that resonate with your target audience and stand out in the marketplace.",
  },
  {
    icon: TrendingUp,
    title: "Digital Marketing",
    description:
      "Comprehensive digital marketing strategies that drive traffic, engagement, and conversions across all channels.",
  },
  {
    icon: Megaphone,
    title: "Advertising Campaigns",
    description:
      "Data-driven advertising campaigns across social media, Google Ads, and traditional media for maximum ROI.",
  },
  {
    icon: Search,
    title: "SEO & Content",
    description: "Boost your online visibility with strategic SEO optimization and compelling content that converts.",
  },
  {
    icon: Users,
    title: "Social Media Management",
    description: "Build and engage your community with strategic social media management and content creation.",
  },
  {
    icon: BarChart3,
    title: "Analytics & Insights",
    description:
      "Make informed decisions with comprehensive analytics and actionable insights into your marketing performance.",
  },
]

export default function ServicesSection() {
  return (
    <section id="services" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2
            className="text-3xl md:text-5xl font-bold text-primary mb-4"
            style={{ fontFamily: "var(--font-work-sans)" }}
          >
            Our Services
          </h2>
          <p
            className="text-xl text-muted-foreground max-w-2xl mx-auto"
            style={{ fontFamily: "var(--font-open-sans)" }}
          >
            We offer comprehensive digital marketing solutions to help your business grow and succeed in today's
            competitive landscape.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow duration-300 border-border bg-card">
              <CardHeader>
                <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-4">
                  <service.icon className="h-6 w-6 text-accent" />
                </div>
                <CardTitle
                  className="text-xl font-semibold text-card-foreground"
                  style={{ fontFamily: "var(--font-work-sans)" }}
                >
                  {service.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription
                  className="text-muted-foreground leading-relaxed"
                  style={{ fontFamily: "var(--font-open-sans)" }}
                >
                  {service.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
