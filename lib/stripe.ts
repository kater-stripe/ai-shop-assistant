import Stripe from 'stripe'
import { loadStripe } from '@stripe/stripe-js'

// Initialize Stripe on the server side (only when running on server)
export const getStripe = () => {
  if (typeof window !== 'undefined') {
    throw new Error('getStripe should only be called on the server side')
  }
  
  if (!process.env.STRIPE_SECRET_KEY) {
    throw new Error('STRIPE_SECRET_KEY is not set')
  }
  
  return new Stripe(process.env.STRIPE_SECRET_KEY, {
    apiVersion: '2025-07-30.basil',
  })
}

// Initialize Stripe on the client side
const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!)

export { stripePromise }

// Types for our checkout session
export interface CheckoutItem {
  id: string
  name: string
  price: number
  quantity: number
  image?: string
}

export interface CreateCheckoutSessionParams {
  items: CheckoutItem[]
  successUrl: string
  cancelUrl: string
  customerEmail?: string
}

// Helper function to create a checkout session
export async function createCheckoutSession({
  items,
  successUrl,
  cancelUrl,
  customerEmail,
}: CreateCheckoutSessionParams): Promise<Stripe.Checkout.Session> {
  const stripe = getStripe()
  
  const session = await stripe.checkout.sessions.create({
    payment_method_types: ['card'],
    line_items: items.map((item) => ({
      price_data: {
        currency: 'usd',
        product_data: {
          name: item.name,
          images: item.image ? [item.image] : [],
        },
        unit_amount: Math.round(item.price * 100), // Convert to cents
      },
      quantity: item.quantity,
    })),
    mode: 'payment',
    success_url: successUrl,
    cancel_url: cancelUrl,
    customer_email: customerEmail,
    billing_address_collection: 'auto',
    allow_promotion_codes: true,
    // Removed automatic_tax and shipping_address_collection for simpler setup
  })

  return session
}
