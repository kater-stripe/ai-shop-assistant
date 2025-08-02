"use client"

import { ArrowDown, Sparkles, Heart, Zap } from "lucide-react"
import { Button } from "@/components/ui/button"

export function HeroSection() {
  const handleGetStarted = () => {
    // Only access document on client side
    if (typeof document !== "undefined") {
      const chatSection = document.querySelector("[data-chat-section]")
      chatSection?.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-100/20 via-pink-100/20 to-blue-100/20 dark:from-purple-900/10 dark:via-pink-900/10 dark:to-blue-900/10" />

      {/* Floating Elements */}
      <div className="absolute top-20 left-10 animate-float">
        <div className="w-16 h-16 rounded-full bg-gradient-to-r from-purple-400 to-pink-400 opacity-20 blur-xl" />
      </div>
      <div className="absolute top-40 right-20 animate-float" style={{ animationDelay: "2s" }}>
        <div className="w-24 h-24 rounded-full bg-gradient-to-r from-blue-400 to-purple-400 opacity-20 blur-xl" />
      </div>
      <div className="absolute bottom-40 left-20 animate-float" style={{ animationDelay: "4s" }}>
        <div className="w-20 h-20 rounded-full bg-gradient-to-r from-pink-400 to-blue-400 opacity-20 blur-xl" />
      </div>

      <div className="container mx-auto px-4 md:px-6 lg:px-8 text-center relative z-10">
        <div className="max-w-4xl mx-auto space-y-8 md:space-y-12">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 glass-morphism rounded-full px-6 py-3 animate-scale-in">
            <Sparkles className="w-4 h-4 text-purple-600" />
            <span className="text-sm font-medium">AI-Powered Personal Styling</span>
          </div>

          {/* Main Heading */}
          <div className="space-y-6 animate-slide-up">
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold leading-tight">
              <span className="text-gradient">Your Perfect</span>
              <br />
              <span className="text-gradient-subtle">Style Assistant</span>
            </h1>

            <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Tell me about your occasion, and I'll curate the perfect outfit just for you. From summer weddings to
              business meetings, I've got your style covered.
            </p>
          </div>

          {/* CTA Buttons */}
          <div
            className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-fade-in"
            style={{ animationDelay: "0.4s" }}
          >
            <Button onClick={handleGetStarted} className="btn-premium text-lg px-8 py-4 h-auto">
              Start Styling
              <ArrowDown className="ml-2 w-5 h-5" />
            </Button>

            <div className="flex items-center gap-6 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <Heart className="w-4 h-4 text-red-500" />
                <span>Loved by 10k+ users</span>
              </div>
              <div className="flex items-center gap-2">
                <Zap className="w-4 h-4 text-yellow-500" />
                <span>Instant recommendations</span>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div
            className="grid grid-cols-3 gap-8 md:gap-12 max-w-2xl mx-auto pt-12 animate-fade-in"
            style={{ animationDelay: "0.6s" }}
          >
            {[
              { number: "50K+", label: "Outfits Curated" },
              { number: "98%", label: "Satisfaction Rate" },
              { number: "24/7", label: "AI Assistant" },
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-2xl md:text-3xl font-bold text-gradient mb-2">{stat.number}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-gray-300 dark:border-gray-600 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-gray-400 rounded-full mt-2 animate-pulse" />
        </div>
      </div>
    </section>
  )
}
