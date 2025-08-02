"use client"

import { useEffect, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import Link from 'next/link'
import { CheckCircle, Package, ArrowLeft } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'

export default function CheckoutSuccess() {
  const searchParams = useSearchParams()
  const sessionId = searchParams?.get('session_id')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Here you could fetch session details from Stripe if needed
    const timer = setTimeout(() => {
      setLoading(false)
    }, 1000)

    return () => clearTimeout(timer)
  }, [sessionId])

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-purple-50/30 dark:from-gray-900 dark:via-gray-900 dark:to-purple-900/20 flex items-center justify-center">
        <div className="animate-pulse text-center">
          <div className="w-16 h-16 border-4 border-purple-600 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p>Processing your order...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-purple-50/30 dark:from-gray-900 dark:via-gray-900 dark:to-purple-900/20">
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-2xl mx-auto text-center">
          <Card className="glass-morphism-strong shadow-premium-xl">
            <CardContent className="p-8 md:p-12">
              <div className="space-y-6">
                <div className="flex justify-center">
                  <div className="relative">
                    <CheckCircle className="h-20 w-20 text-green-500 animate-scale-in" />
                    <div className="absolute inset-0 h-20 w-20 bg-green-500/20 rounded-full blur-xl animate-pulse" />
                  </div>
                </div>

                <div className="space-y-3">
                  <h1 className="text-3xl md:text-4xl font-bold text-gradient">
                    Payment Successful!
                  </h1>
                  <p className="text-lg text-muted-foreground">
                    Thank you for your purchase. Your order has been confirmed.
                  </p>
                </div>

                <div className="bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-2xl p-6 space-y-4">
                  <div className="flex items-center justify-center space-x-2 text-purple-600">
                    <Package className="h-5 w-5" />
                    <span className="font-medium">What happens next?</span>
                  </div>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>✓ You'll receive a confirmation email shortly</li>
                    <li>✓ Your items will be prepared for shipping</li>
                    <li>✓ You'll get tracking information once shipped</li>
                  </ul>
                </div>

                {sessionId && (
                  <div className="text-xs text-muted-foreground font-mono bg-gray-100 dark:bg-gray-800 rounded-lg p-3">
                    Order ID: {sessionId}
                  </div>
                )}

                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button asChild className="btn-premium">
                    <Link href="/">
                      <ArrowLeft className="h-4 w-4 mr-2" />
                      Continue Shopping
                    </Link>
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
} 