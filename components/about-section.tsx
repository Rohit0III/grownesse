import { Card, CardContent } from "@/components/ui/card"
import { Users, Award, Target, Lightbulb } from "lucide-react"

const stats = [
  { icon: Users, label: "Happy Clients", value: "150+" },
  { icon: Award, label: "Awards Won", value: "25+" },
  { icon: Target, label: "Projects Completed", value: "500+" },
  { icon: Lightbulb, label: "Years Experience", value: "8+" },
]

const teamMembers = [
  {
    name: "Sarah Johnson",
    role: "Creative Director",
    image: "/professional-creative-director.png",
    bio: "Award-winning creative with 10+ years in brand strategy and visual identity design.",
  },
  {
    name: "Mike Chen",
    role: "Digital Marketing Lead",
    image: "/professional-marketing-director.png",
    bio: "Data-driven marketer specializing in performance marketing and growth strategies.",
  },
  {
    name: "Emily Rodriguez",
    role: "Content Strategist",
    image: "/professional-woman-content-strategist.png",
    bio: "Content expert with expertise in storytelling and multi-channel content creation.",
  },
]

export default function AboutSection() {
  return (
    <section id="about" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2
            className="text-3xl md:text-5xl font-bold text-primary mb-4"
            style={{ fontFamily: "var(--font-work-sans)" }}
          >
            About CreativeEdge
          </h2>
          <p
            className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed"
            style={{ fontFamily: "var(--font-open-sans)" }}
          >
            We're a passionate team of creative professionals dedicated to helping businesses build stronger brands and
            achieve their marketing goals through innovative strategies and exceptional execution.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-20">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <stat.icon className="h-8 w-8 text-accent" />
              </div>
              <div className="text-3xl font-bold text-primary mb-2" style={{ fontFamily: "var(--font-work-sans)" }}>
                {stat.value}
              </div>
              <div className="text-muted-foreground" style={{ fontFamily: "var(--font-open-sans)" }}>
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Team */}
        <div className="mb-16">
          <h3
            className="text-2xl md:text-3xl font-bold text-primary text-center mb-12"
            style={{ fontFamily: "var(--font-work-sans)" }}
          >
            Meet Our Team
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {teamMembers.map((member, index) => (
              <Card key={index} className="text-center border-border bg-card">
                <CardContent className="p-6">
                  <img
                    src={member.image || "/placeholder.svg"}
                    alt={member.name}
                    className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
                  />
                  <h4
                    className="text-xl font-semibold text-card-foreground mb-1"
                    style={{ fontFamily: "var(--font-work-sans)" }}
                  >
                    {member.name}
                  </h4>
                  <p className="text-accent font-medium mb-3" style={{ fontFamily: "var(--font-open-sans)" }}>
                    {member.role}
                  </p>
                  <p className="text-muted-foreground leading-relaxed" style={{ fontFamily: "var(--font-open-sans)" }}>
                    {member.bio}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Mission */}
        <div className="text-center max-w-4xl mx-auto">
          <h3
            className="text-2xl md:text-3xl font-bold text-primary mb-6"
            style={{ fontFamily: "var(--font-work-sans)" }}
          >
            Our Mission
          </h3>
          <p className="text-lg text-muted-foreground leading-relaxed" style={{ fontFamily: "var(--font-open-sans)" }}>
            To empower businesses of all sizes with creative marketing solutions that drive growth, build lasting
            relationships with customers, and create meaningful impact in their industries. We believe in the power of
            great design, strategic thinking, and data-driven results to transform brands and accelerate success.
          </p>
        </div>
      </div>
    </section>
  )
}
