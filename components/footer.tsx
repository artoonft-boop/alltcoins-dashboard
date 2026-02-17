"use client"

import type React from "react"
import { useState } from "react"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { Users, X } from "lucide-react"

export function Footer() {
  const router = useRouter()
  const [showPlaceholderPopup, setShowPlaceholderPopup] = useState(false)

  const handleCategoryClick = (e: React.MouseEvent, href: string) => {
    e.preventDefault()
    router.push(href)
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  const handlePlaceholderClick = (e: React.MouseEvent) => {
    e.preventDefault()
    setShowPlaceholderPopup(true)
  }

  return (
    <>
      {showPlaceholderPopup && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-md">
          <div className="bg-background border border-border rounded-lg shadow-lg max-w-md mx-4 p-6 relative">
            <button
              onClick={() => setShowPlaceholderPopup(false)}
              className="absolute top-3 right-3 text-muted-foreground hover:text-foreground transition-colors"
            >
              <X className="h-5 w-5" />
            </button>
            <h3 className="font-semibold text-lg mb-2">Placeholder Link</h3>
            <p className="text-muted-foreground text-sm">
              These are placeholders. For your site, remove or re-plumb them to legitimate pages.
            </p>
            <button
              onClick={() => setShowPlaceholderPopup(false)}
              className="mt-4 w-full bg-primary text-primary-foreground rounded-md py-2 text-sm font-medium hover:bg-primary/90 transition-colors"
            >
              Got it
            </button>
          </div>
        </div>
      )}

      <footer className="border-t border-border/40 bg-secondary/50 mt-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              {/* Brand */}
              <div className="md:col-span-2">
                <Link href="/" className="flex items-center gap-2 mb-4">
                  <Users className="h-5 w-5" />
                  <span className="font-semibold text-lg">Crowdfunding Central</span>
                </Link>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Empowering our community to fund projects that matter. Together we can make a difference, one project
                  at a time.
                </p>
              </div>

              {/* Quick Links */}
              <div>
                <h3 className="font-semibold mb-4">Explore</h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>
                    <Link
                      href="/"
                      onClick={(e) => handleCategoryClick(e, "/")}
                      className="hover:text-foreground transition-colors"
                    >
                      All Projects
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/?category=environment"
                      onClick={(e) => handleCategoryClick(e, "/?category=environment")}
                      className="hover:text-foreground transition-colors"
                    >
                      Environment
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/?category=education"
                      onClick={(e) => handleCategoryClick(e, "/?category=education")}
                      className="hover:text-foreground transition-colors"
                    >
                      Education
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/?category=community"
                      onClick={(e) => handleCategoryClick(e, "/?category=community")}
                      className="hover:text-foreground transition-colors"
                    >
                      Community
                    </Link>
                  </li>
                </ul>
              </div>

              {/* Support */}
              <div>
                <h3 className="font-semibold mb-4">Support</h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>
                    <Link href="#" onClick={handlePlaceholderClick} className="hover:text-foreground transition-colors">
                      How It Works
                    </Link>
                  </li>
                  <li>
                    <Link href="#" onClick={handlePlaceholderClick} className="hover:text-foreground transition-colors">
                      FAQs
                    </Link>
                  </li>
                  <li>
                    <Link href="#" onClick={handlePlaceholderClick} className="hover:text-foreground transition-colors">
                      Contact Us
                    </Link>
                  </li>
                  <li>
                    <Link href="#" onClick={handlePlaceholderClick} className="hover:text-foreground transition-colors">
                      Trust & Safety
                    </Link>
                  </li>
                </ul>
              </div>
            </div>

            {/* Bottom bar */}
            <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mt-12 pt-8 border-t border-border/40">
              <p className="text-xs text-muted-foreground">
                © {new Date().getFullYear()} Crowdfunding Central. All rights reserved.
              </p>
              <div className="flex gap-6 text-xs text-muted-foreground">
                <Link href="/privacidad" className="hover:text-foreground transition-colors">
                  Política de Privacidad
                </Link>
                <Link href="/cookies" className="hover:text-foreground transition-colors">
                  Política de Cookies
                </Link>
                <Link href="#" onClick={handlePlaceholderClick} className="hover:text-foreground transition-colors">
                  Términos de Servicio
                </Link>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </>
  )
}
