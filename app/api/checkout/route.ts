import { NextRequest, NextResponse } from 'next/server'
import { createCheckoutSession, CheckoutItem } from '@/lib/stripe'

export async function POST(request: NextRequest) {
  try {
    const { items, customerEmail }: { items: CheckoutItem[], customerEmail?: string } = await request.json()

    if (!items || items.length === 0) {
      return NextResponse.json(
        { error: 'No items provided' },
        { status: 400 }
      )
    }

    // Create the checkout session
    const session = await createCheckoutSession({
      items,
      successUrl: `${process.env.NEXT_PUBLIC_BASE_URL}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
      cancelUrl: `${process.env.NEXT_PUBLIC_BASE_URL}/checkout/cancel`,
      customerEmail,
    })

    return NextResponse.json({ sessionId: session.id })
  } catch (error) {
    console.error('Error creating checkout session:', error)
    return NextResponse.json(
      { error: 'Failed to create checkout session' },
      { status: 500 }
    )
  }
} 