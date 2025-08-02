"use client"

import { Sparkles } from "lucide-react"

export function LoadingSpinner() {
  return (
    <div className="text-center py-16 animate-fade-in">
      <div className="relative inline-block mb-6">
        <div className="w-16 h-16 border-4 border-purple-200 dark:border-purple-800 rounded-full animate-spin">
          <div className="absolute top-0 left-0 w-16 h-16 border-4 border-transparent border-t-purple-600 rounded-full animate-spin"></div>
        </div>
        <Sparkles className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-6 h-6 text-purple-600 animate-pulse" />
      </div>

      <h3 className="text-xl font-semibold text-gradient mb-2">Curating your perfect style</h3>
      <p className="text-muted-foreground max-w-md mx-auto">
        Our AI is searching through thousands of premium items to find pieces that match your style perfectly
      </p>

      <div className="flex justify-center space-x-1 mt-6">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="w-2 h-2 bg-purple-500 rounded-full animate-bounce"
            style={{ animationDelay: `${i * 0.2}s` }}
          />
        ))}
      </div>
    </div>
  )
}
