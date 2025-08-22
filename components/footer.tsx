import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone } from "lucide-react"

export default function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-2xl font-bold mb-4" style={{ fontFamily: "var(--font-work-sans)" }}>
              CreativeEdge
            </h3>
            <p
              className="text-primary-foreground/80 mb-4 leading-relaxed"
              style={{ fontFamily: "var(--font-open-sans)" }}
            >
              We're a full-service digital marketing agency dedicated to helping businesses grow through creative
              solutions, strategic thinking, and exceptional execution.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold mb-4" style={{ fontFamily: "var(--font-work-sans)" }}>
              Services
            </h4>
            <ul className="space-y-2 text-primary-foreground/80" style={{ fontFamily: "var(--font-open-sans)" }}>
              <li>
                <a href="#" className="hover:text-primary-foreground transition-colors">
                  Branding & Identity
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary-foreground transition-colors">
                  Digital Marketing
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary-foreground transition-colors">
                  Advertising Campaigns
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary-foreground transition-colors">
                  SEO & Content
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary-foreground transition-colors">
                  Social Media
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary-foreground transition-colors">
                  Analytics
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-semibold mb-4" style={{ fontFamily: "var(--font-work-sans)" }}>
              Contact
            </h4>
            <div className="space-y-3 text-primary-foreground/80" style={{ fontFamily: "var(--font-open-sans)" }}>
              <div className="flex items-center space-x-2">
                <Mail className="h-4 w-4" />
                <span>hello@creativeedge.com</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="h-4 w-4" />
                <span>+1 (555) 123-4567</span>
              </div>
              <div className="text-sm">
                123 Creative Street
                <br />
                Design District
                <br />
                New York, NY 10001
              </div>
            </div>
          </div>
        </div>

        <div
          className="border-t border-primary-foreground/20 mt-8 pt-8 text-center text-primary-foreground/60"
          style={{ fontFamily: "var(--font-open-sans)" }}
        >
          <p>&copy; 2024 CreativeEdge. All rights reserved. | Privacy Policy | Terms of Service</p>
        </div>
      </div>
    </footer>
  )
}
