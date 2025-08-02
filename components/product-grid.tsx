"use client"

import { Heart, Plus, Star, Sparkles, ExternalLink } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import type { Product } from "./personal-shopper-app"
import { useState } from "react"

interface ProductGridProps {
  products: Product[]
  onAddToCart: (product: Product) => void
  onFindComplements: (product: Product) => void
}

export function ProductGrid({ products, onAddToCart, onFindComplements }: ProductGridProps) {
  const [likedProducts, setLikedProducts] = useState<Set<string>>(new Set())

  const toggleLike = (productId: string) => {
    setLikedProducts((prev) => {
      const newSet = new Set(prev)
      if (newSet.has(productId)) {
        newSet.delete(productId)
      } else {
        newSet.add(productId)
      }
      return newSet
    })
  }

  return (
    <div className="grid grid-auto-fit gap-6 md:gap-8">
      {products.map((product, index) => (
        <Card
          key={product.id}
          className="group card-interactive overflow-hidden animate-fade-in"
          style={{ animationDelay: `${index * 0.1}s` }}
        >
          <div className="relative overflow-hidden">
            <img
              src={product.image || "/placeholder.svg"}
              alt={product.name}
              className="w-full h-72 md:h-80 object-cover transition-premium group-hover:scale-110"
            />

            {/* Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-premium" />

            {/* Actions Overlay */}
            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-premium">
              <div className="flex space-x-3">
                <Button
                  size="icon"
                  className="rounded-full bg-white/90 text-gray-900 hover:bg-white shadow-premium-lg"
                  onClick={() => onAddToCart(product)}
                >
                  <Plus className="h-4 w-4" />
                </Button>
                <Button
                  size="icon"
                  variant="outline"
                  className="rounded-full bg-white/90 border-white/50 text-gray-900 hover:bg-white shadow-premium-lg"
                  onClick={() => onFindComplements(product)}
                >
                  <Sparkles className="h-4 w-4" />
                </Button>
                <Button
                  size="icon"
                  variant="outline"
                  className="rounded-full bg-white/90 border-white/50 text-gray-900 hover:bg-white shadow-premium-lg"
                >
                  <ExternalLink className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Top Actions */}
            <div className="absolute top-4 left-4 right-4 flex justify-between">
              <Badge className="bg-white/90 text-gray-900 shadow-premium">{product.category}</Badge>
              <Button
                size="icon"
                variant="ghost"
                onClick={() => toggleLike(product.id)}
                className={`rounded-full h-10 w-10 shadow-premium transition-premium ${
                  likedProducts.has(product.id)
                    ? "bg-red-500 text-white hover:bg-red-600"
                    : "bg-white/90 text-gray-900 hover:bg-white"
                }`}
              >
                <Heart className={`h-4 w-4 ${likedProducts.has(product.id) ? "fill-current" : ""}`} />
              </Button>
            </div>
          </div>

          <CardContent className="p-6 space-y-4">
            {/* Brand */}
            <div className="text-sm font-medium text-purple-600">{product.brand}</div>

            {/* Title */}
            <h3 className="font-bold text-lg leading-tight line-clamp-2 group-hover:text-purple-600 transition-smooth">
              {product.name}
            </h3>

            {/* Description */}
            <p className="text-sm text-muted-foreground line-clamp-2 leading-relaxed">{product.description}</p>

            {/* Rating */}
            <div className="flex items-center space-x-2">
              <div className="flex items-center space-x-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`h-4 w-4 ${
                      i < Math.floor(product.rating) ? "text-yellow-400 fill-current" : "text-gray-300"
                    }`}
                  />
                ))}
              </div>
              <span className="text-sm font-medium">{product.rating}</span>
              <span className="text-sm text-muted-foreground">({product.reviews} reviews)</span>
            </div>

            {/* Price and Actions */}
            <div className="flex items-center justify-between pt-2">
              <div className="space-y-1">
                <div className="text-2xl font-bold text-gradient">${product.price}</div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex space-x-3 pt-2">
              <Button onClick={() => onAddToCart(product)} className="flex-1 btn-premium">
                <Plus className="h-4 w-4 mr-2" />
                Add to Cart
              </Button>
              <Button
                variant="outline"
                size="icon"
                onClick={() => onFindComplements(product)}
                className="hover-lift-sm rounded-xl"
                title="Find complementary items"
              >
                <Sparkles className="h-4 w-4" />
              </Button>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
