"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Menu, X } from "lucide-react"

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <h1 className="text-2xl font-bold text-primary" style={{ fontFamily: "var(--font-work-sans)" }}>
              Grownesse
            </h1>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <a
              href="#home"
              className="text-foreground hover:text-accent transition-colors"
              style={{ fontFamily: "var(--font-open-sans)" }}
            >
              Home
            </a>
            <a
              href="#services"
              className="text-foreground hover:text-accent transition-colors"
              style={{ fontFamily: "var(--font-open-sans)" }}
            >
              Services
            </a>
            <a
              href="#portfolio"
              className="text-foreground hover:text-accent transition-colors"
              style={{ fontFamily: "var(--font-open-sans)" }}
            >
              Portfolio
            </a>
            <a
              href="#about"
              className="text-foreground hover:text-accent transition-colors"
              style={{ fontFamily: "var(--font-open-sans)" }}
            >
              About
            </a>
            <a
              href="#contact"
              className="text-foreground hover:text-accent transition-colors"
              style={{ fontFamily: "var(--font-open-sans)" }}
            >
              Contact
            </a>
          </nav>

          <div className="hidden md:flex items-center">
            <Button className="bg-accent hover:bg-accent/90 text-accent-foreground">Get Started</Button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <Button variant="ghost" size="icon" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-card border-t border-border">
              <a
                href="#home"
                className="block px-3 py-2 text-foreground hover:text-accent transition-colors"
                style={{ fontFamily: "var(--font-open-sans)" }}
              >
                Home
              </a>
              <a
                href="#services"
                className="block px-3 py-2 text-foreground hover:text-accent transition-colors"
                style={{ fontFamily: "var(--font-open-sans)" }}
              >
                Services
              </a>
              <a
                href="#portfolio"
                className="block px-3 py-2 text-foreground hover:text-accent transition-colors"
                style={{ fontFamily: "var(--font-open-sans)" }}
              >
                Portfolio
              </a>
              <a
                href="#about"
                className="block px-3 py-2 text-foreground hover:text-accent transition-colors"
                style={{ fontFamily: "var(--font-open-sans)" }}
              >
                About
              </a>
              <a
                href="#contact"
                className="block px-3 py-2 text-foreground hover:text-accent transition-colors"
                style={{ fontFamily: "var(--font-open-sans)" }}
              >
                Contact
              </a>
              <div className="px-3 py-2">
                <Button className="w-full bg-accent hover:bg-accent/90 text-accent-foreground">Get Started</Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}
