"use client"

import { ShoppingBag, Sparkles, Menu } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ThemeToggle } from "./theme-toggle"
import { Badge } from "@/components/ui/badge"
import { useState } from "react"

interface HeaderProps {
  cartItemCount: number
  onCartClick: () => void
}

export function Header({ cartItemCount, onCartClick }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 glass-morphism-strong border-b border-white/10">
      <div className="container mx-auto px-4 md:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <div className="relative">
              <Sparkles className="h-8 w-8 text-purple-600 animate-pulse" />
              <div className="absolute inset-0 h-8 w-8 bg-purple-600/20 rounded-full blur-lg" />
            </div>
            <span className="text-2xl md:text-3xl font-bold text-gradient">StyleAI</span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#" className="text-sm font-medium hover:text-purple-600 transition-smooth">
              How it works
            </a>
            <a href="#" className="text-sm font-medium hover:text-purple-600 transition-smooth">
              Brands
            </a>
            <a href="#" className="text-sm font-medium hover:text-purple-600 transition-smooth">
              About
            </a>
          </nav>

          {/* Actions */}
          <div className="flex items-center space-x-3 md:space-x-4">
            <ThemeToggle />

            <Button variant="ghost" size="icon" onClick={onCartClick} className="relative hover-lift-sm rounded-full">
              <ShoppingBag className="h-5 w-5" />
              {cartItemCount > 0 && (
                <Badge
                  variant="destructive"
                  className="absolute -top-2 -right-2 h-5 w-5 rounded-full p-0 flex items-center justify-center text-xs font-bold animate-scale-in"
                >
                  {cartItemCount > 99 ? "99+" : cartItemCount}
                </Badge>
              )}
            </Button>

            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden hover-lift-sm rounded-full"
            >
              <Menu className="h-5 w-5" />
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-white/10 animate-slide-up">
            <nav className="flex flex-col space-y-4">
              <a href="#" className="text-sm font-medium hover:text-purple-600 transition-smooth py-2">
                How it works
              </a>
              <a href="#" className="text-sm font-medium hover:text-purple-600 transition-smooth py-2">
                Brands
              </a>
              <a href="#" className="text-sm font-medium hover:text-purple-600 transition-smooth py-2">
                About
              </a>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}
