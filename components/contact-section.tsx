"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Mail, Phone, MapPin, Send } from "lucide-react"

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    service: "",
    message: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission here
    console.log("Form submitted:", formData)
    // Reset form
    setFormData({ name: "", email: "", service: "", message: "" })
  }

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  return (
    <section id="contact" className="py-20 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2
            className="text-3xl md:text-5xl font-bold text-primary mb-4"
            style={{ fontFamily: "var(--font-work-sans)" }}
          >
            Get In Touch
          </h2>
          <p
            className="text-xl text-muted-foreground max-w-2xl mx-auto"
            style={{ fontFamily: "var(--font-open-sans)" }}
          >
            Ready to elevate your brand? Let's discuss your project and create something amazing together.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <Card className="border-border bg-card">
            <CardHeader>
              <CardTitle
                className="text-2xl font-semibold text-card-foreground"
                style={{ fontFamily: "var(--font-work-sans)" }}
              >
                Send us a message
              </CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <Label
                    htmlFor="name"
                    className="text-card-foreground"
                    style={{ fontFamily: "var(--font-open-sans)" }}
                  >
                    Full Name
                  </Label>
                  <Input
                    id="name"
                    type="text"
                    value={formData.name}
                    onChange={(e) => handleChange("name", e.target.value)}
                    required
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label
                    htmlFor="email"
                    className="text-card-foreground"
                    style={{ fontFamily: "var(--font-open-sans)" }}
                  >
                    Email Address
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleChange("email", e.target.value)}
                    required
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label
                    htmlFor="service"
                    className="text-card-foreground"
                    style={{ fontFamily: "var(--font-open-sans)" }}
                  >
                    Service Interested In
                  </Label>
                  <Select value={formData.service} onValueChange={(value) => handleChange("service", value)}>
                    <SelectTrigger className="mt-1">
                      <SelectValue placeholder="Select a service" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="branding">Branding & Identity</SelectItem>
                      <SelectItem value="digital-marketing">Digital Marketing</SelectItem>
                      <SelectItem value="advertising">Advertising Campaigns</SelectItem>
                      <SelectItem value="seo">SEO & Content</SelectItem>
                      <SelectItem value="social-media">Social Media Management</SelectItem>
                      <SelectItem value="analytics">Analytics & Insights</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label
                    htmlFor="message"
                    className="text-card-foreground"
                    style={{ fontFamily: "var(--font-open-sans)" }}
                  >
                    Project Details
                  </Label>
                  <Textarea
                    id="message"
                    value={formData.message}
                    onChange={(e) => handleChange("message", e.target.value)}
                    rows={4}
                    required
                    className="mt-1"
                    placeholder="Tell us about your project, goals, and timeline..."
                  />
                </div>
                <Button type="submit" className="w-full bg-accent hover:bg-accent/90 text-accent-foreground">
                  <Send className="h-4 w-4 mr-2" />
                  Send Message
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Contact Information */}
          <div className="space-y-8">
            <Card className="border-border bg-card">
              <CardContent className="p-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Mail className="h-6 w-6 text-accent" />
                  </div>
                  <div>
                    <h3
                      className="text-lg font-semibold text-card-foreground mb-1"
                      style={{ fontFamily: "var(--font-work-sans)" }}
                    >
                      Email Us
                    </h3>
                    <p className="text-muted-foreground" style={{ fontFamily: "var(--font-open-sans)" }}>
                      aditya19102309@gmail.com 
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-border bg-card">
              <CardContent className="p-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Phone className="h-6 w-6 text-accent" />
                  </div>
                  <div>
                    <h3
                      className="text-lg font-semibold text-card-foreground mb-1"
                      style={{ fontFamily: "var(--font-work-sans)" }}
                    >
                      Call Us
                    </h3>
                    <p className="text-muted-foreground" style={{ fontFamily: "var(--font-open-sans)" }}>
                     6261822952
                    </p>
                    <p className="text-muted-foreground text-sm" style={{ fontFamily: "var(--font-open-sans)" }}>
                      Mon-Fri 9AM-6PM EST
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-border bg-card">
              <CardContent className="p-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <MapPin className="h-6 w-6 text-accent" />
                  </div>
                  <div>
                    <h3
                      className="text-lg font-semibold text-card-foreground mb-1"
                      style={{ fontFamily: "var(--font-work-sans)" }}
                    >
                      Visit Us
                    </h3>
                    <p className="text-muted-foreground" style={{ fontFamily: "var(--font-open-sans)" }}>
                     gwalior, India
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="bg-muted/50 p-6 rounded-lg">
              <h3
                className="text-lg font-semibold text-foreground mb-3"
                style={{ fontFamily: "var(--font-work-sans)" }}
              >
                Why Choose CreativeEdge?
              </h3>
              <ul className="space-y-2 text-muted-foreground" style={{ fontFamily: "var(--font-open-sans)" }}>
                <li>• 8+ years of proven results</li>
                <li>• Award-winning creative team</li>
                <li>• Data-driven strategies</li>
                <li>• Personalized approach</li>
                <li>• 24/7 project support</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
