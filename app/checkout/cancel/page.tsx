"use client"

import Link from 'next/link'
import { XCircle, ArrowLeft, ShoppingBag } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'

export default function CheckoutCancel() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-purple-50/30 dark:from-gray-900 dark:via-gray-900 dark:to-purple-900/20">
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-2xl mx-auto text-center">
          <Card className="glass-morphism-strong shadow-premium-xl">
            <CardContent className="p-8 md:p-12">
              <div className="space-y-6">
                <div className="flex justify-center">
                  <div className="relative">
                    <XCircle className="h-20 w-20 text-orange-500 animate-scale-in" />
                    <div className="absolute inset-0 h-20 w-20 bg-orange-500/20 rounded-full blur-xl animate-pulse" />
                  </div>
                </div>

                <div className="space-y-3">
                  <h1 className="text-3xl md:text-4xl font-bold text-gradient-subtle">
                    Checkout Cancelled
                  </h1>
                  <p className="text-lg text-muted-foreground">
                    No worries! Your items are still waiting for you.
                  </p>
                </div>

                <div className="bg-gradient-to-r from-orange-50 to-yellow-50 dark:from-orange-900/20 dark:to-yellow-900/20 rounded-2xl p-6 space-y-4">
                  <div className="flex items-center justify-center space-x-2 text-orange-600">
                    <ShoppingBag className="h-5 w-5" />
                    <span className="font-medium">Your cart is saved</span>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    All the items you selected are still in your cart. You can continue shopping or checkout when you're ready.
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button asChild className="btn-premium">
                    <Link href="/">
                      <ArrowLeft className="h-4 w-4 mr-2" />
                      Continue Shopping
                    </Link>
                  </Button>
                  <Button asChild variant="outline" className="hover-lift">
                    <Link href="/#cart">
                      <ShoppingBag className="h-4 w-4 mr-2" />
                      View Cart
                    </Link>
                  </Button>
                </div>

                <p className="text-xs text-muted-foreground">
                  Need help? Contact our support team anytime.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
} 