"use client"

import { useState, useEffect } from "react"
import { Header } from "./header"
import { HeroSection } from "./hero-section"
import { ChatInterface } from "./chat-interface"
import { ProductGrid } from "./product-grid"
import { ShoppingCart } from "./shopping-cart"
import { PaymentModal } from "./payment-modal"
import { LoadingSpinner } from "./loading-spinner"
import { useToast } from "@/hooks/use-toast"

export interface Product {
  id: string
  name: string
  price: number
  image: string
  description: string
  brand: string
  category: string
  url: string
  rating: number
  reviews: number
}

export interface CartItem extends Product {
  quantity: number
}

export function PersonalShopperApp() {
  const [products, setProducts] = useState<Product[]>([])
  const [cartItems, setCartItems] = useState<CartItem[]>([])
  const [isCartOpen, setIsCartOpen] = useState(false)
  const [isPaymentOpen, setIsPaymentOpen] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [currentQuery, setCurrentQuery] = useState("")
  const [showProducts, setShowProducts] = useState(false)
  const { toast } = useToast()

  useEffect(() => {
    // Only run on client side to prevent hydration mismatch
    if (typeof document === "undefined") return
    
    // Animate elements on mount
    const elements = document.querySelectorAll(".animate-on-scroll")
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-fade-in")
          }
        })
      },
      { threshold: 0.1 },
    )

    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  const handleSearch = async (query: string, aiResponse?: string) => {
    setIsLoading(true)
    setCurrentQuery(query)

    try {
      // Call the new products API that can extract real product data
      const response = await fetch('/api/products', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          query,
          aiResponse // Pass the AI response to extract real product info
        }),
      })

      const data = await response.json()

      if (data.success && data.products) {
        setProducts(data.products)
        setShowProducts(true)
        setIsLoading(false)
      } else {
        throw new Error('Products API failed')
      }
    } catch (error) {
      console.error('Error fetching products:', error)
      
      // Fallback to basic context-aware products
      const fallbackProducts = generateContextProducts(query)
      setProducts(fallbackProducts)
      setShowProducts(true)
      setIsLoading(false)
    }
  }

  // Keep a simplified fallback function
  const generateContextProducts = (query: string): Product[] => {
    const lowerQuery = query.toLowerCase()
    
    if (lowerQuery.includes('golf')) {
      return [
        {
          id: "golf-1",
          name: "Nike Dri-FIT Golf Polo",
          price: 65.00,
          image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=500&fit=crop&crop=center",
          description: "Moisture-wicking golf polo with UV protection",
          brand: "Nike",
          category: "Golf",
          url: "#",
          rating: 4.7,
          reviews: 89,
        },
        {
          id: "golf-2", 
          name: "Under Armour Performance Shorts",
          price: 55.00,
          image: "https://images.unsplash.com/photo-1556906781-9a412961c28c?w=400&h=500&fit=crop&crop=center",
          description: "Lightweight golf shorts with 4-way stretch",
          brand: "Under Armour",
          category: "Golf",
          url: "#",
          rating: 4.6,
          reviews: 124,
        },
        {
          id: "golf-3",
          name: "Titleist Tour Golf Cap",
          price: 32.00,
          image: "https://images.unsplash.com/photo-1521369909029-2afed882baee?w=400&h=500&fit=crop&crop=center",
          description: "Adjustable golf cap with moisture-wicking sweatband",
          brand: "Titleist",
          category: "Golf",
          url: "#",
          rating: 4.8,
          reviews: 67,
        },
      ]
    }

    // Default products for other queries
    return [
      {
        id: "1",
        name: "Elegant Summer Dress",
        price: 189.99,
        image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400&h=500&fit=crop&crop=center",
        description: "Perfect for summer occasions",
        brand: "Reformation",
        category: "Dresses",
        url: "#",
        rating: 4.8,
        reviews: 127,
      },
      {
        id: "2",
        name: "Tailored Blazer",
        price: 249.99,
        image: "https://images.unsplash.com/photo-1594633313593-bab3825d0caf?w=400&h=500&fit=crop&crop=center",
        description: "Modern structured blazer",
        brand: "Theory",
        category: "Blazers",
        url: "#",
        rating: 4.6,
        reviews: 89,
      },
      {
        id: "3",
        name: "Comfort Sandals",
        price: 159.99,
        image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=400&h=500&fit=crop&crop=center",
        description: "Comfortable block heels for all day wear",
        brand: "Everlane",
        category: "Shoes",
        url: "#",
        rating: 4.7,
        reviews: 203,
      },
    ]
  }

  const addToCart = (product: Product) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.id === product.id)
      if (existing) {
        return prev.map((item) => (item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item))
      }
      return [...prev, { ...product, quantity: 1 }]
    })

    toast({
      title: "✨ Added to cart",
      description: `${product.name} is now in your cart`,
      duration: 3000,
    })
  }

  const removeFromCart = (productId: string) => {
    setCartItems((prev) => prev.filter((item) => item.id !== productId))
  }

  const updateQuantity = (productId: string, quantity: number) => {
    if (quantity === 0) {
      removeFromCart(productId)
      return
    }
    setCartItems((prev) => prev.map((item) => (item.id === productId ? { ...item, quantity } : item)))
  }

  const getTotalPrice = () => {
    return cartItems.reduce((total, item) => total + item.price * item.quantity, 0)
  }

  const cartItemCount = cartItems.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-purple-50/30 dark:from-gray-900 dark:via-gray-900 dark:to-purple-900/20">
      <Header cartItemCount={cartItemCount} onCartClick={() => setIsCartOpen(true)} />

      <main className="relative">
        {/* Hero Section */}
        <HeroSection />

        {/* Chat Interface */}
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4 md:px-6 lg:px-8">
            <ChatInterface onSearch={handleSearch} isLoading={isLoading} />
          </div>
        </section>

        {/* Loading State */}
        {isLoading && (
          <section className="py-16">
            <div className="container mx-auto px-4 md:px-6 lg:px-8">
              <LoadingSpinner />
            </div>
          </section>
        )}

        {/* Products Section */}
        {showProducts && products.length > 0 && (
          <section className="py-16 md:py-24 animate-on-scroll">
            <div className="container mx-auto px-4 md:px-6 lg:px-8">
              <div className="text-center mb-12 md:mb-16">
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gradient mb-4">Perfect Matches</h2>
                <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
                  Curated specifically for "{currentQuery}" • {products.length} items found
                </p>
              </div>

              <ProductGrid
                products={products}
                onAddToCart={addToCart}
                onFindComplements={(product) => {
                  toast({
                    title: "🔍 Finding complements",
                    description: `Searching for items that pair beautifully with ${product.name}`,
                    duration: 4000,
                  })
                  setTimeout(() => {
                    handleSearch(`complementary items for ${product.category.toLowerCase()}`)
                  }, 1500)
                }}
              />
            </div>
          </section>
        )}

        {/* Features Section */}
        <section className="py-16 md:py-24 bg-gradient-to-r from-purple-50/50 to-pink-50/50 dark:from-purple-900/10 dark:to-pink-900/10">
          <div className="container mx-auto px-4 md:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
              {[
                {
                  title: "AI-Powered Styling",
                  description: "Get personalized recommendations based on your style preferences and occasion",
                  icon: "🤖",
                },
                {
                  title: "Curated Selection",
                  description: "Hand-picked items from premium brands that match your aesthetic",
                  icon: "✨",
                },
                {
                  title: "Seamless Shopping",
                  description: "Complete your purchase without leaving the platform",
                  icon: "🛍️",
                },
              ].map((feature, index) => (
                <div
                  key={index}
                  className="card-premium text-center animate-on-scroll"
                  style={{ animationDelay: `${index * 0.2}s` }}
                >
                  <div className="text-4xl mb-4">{feature.icon}</div>
                  <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Shopping Cart */}
      <ShoppingCart
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onUpdateQuantity={updateQuantity}
        onRemoveItem={removeFromCart}
        onCheckout={() => {
          setIsCartOpen(false)
          setIsPaymentOpen(true)
        }}
        totalPrice={getTotalPrice()}
      />

      {/* Payment Modal */}
      <PaymentModal
        isOpen={isPaymentOpen}
        onClose={() => setIsPaymentOpen(false)}
        items={cartItems}
        totalPrice={getTotalPrice()}
        onPaymentSuccess={() => {
          setCartItems([])
          setIsPaymentOpen(false)
          toast({
            title: "🎉 Order confirmed!",
            description: "Your items are on their way. Check your email for tracking details.",
            duration: 5000,
          })
        }}
      />
    </div>
  )
}
