# Stripe Checkout Setup Guide

## 1. Create a Stripe Account

1. Go to [https://dashboard.stripe.com/register](https://dashboard.stripe.com/register)
2. Sign up for a free Stripe account
3. Complete your account verification

## 2. Get Your API Keys

1. Navigate to the [Stripe Dashboard](https://dashboard.stripe.com)
2. Click on "Developers" in the left sidebar
3. Click on "API keys"
4. You'll see two keys:
   - **Publishable key** (starts with `pk_test_`)
   - **Secret key** (starts with `sk_test_`) - click "Reveal test key token"

## 3. Create Environment Variables File

Create a file named `.env.local` in your project root with the following content:

```env
# Stripe Configuration
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_your_publishable_key_here
STRIPE_SECRET_KEY=sk_test_your_secret_key_here

# Your domain for success/cancel URLs
NEXT_PUBLIC_BASE_URL=http://localhost:3000
```

Replace the placeholder values with your actual Stripe keys.

## 4. Test the Integration

1. Start your development server: `npm run dev`
2. Add items to your cart
3. Click "Proceed to Checkout"
4. Enter your email and click "Continue to Stripe Checkout"
5. You'll be redirected to Stripe's secure checkout page

### Test Credit Card Numbers

Use these test card numbers in Stripe's test mode:

- **Visa**: 4242 4242 4242 4242
- **Visa (debit)**: 4000 0566 5566 5556
- **Mastercard**: 5555 5555 5555 4444
- **American Express**: 3782 822463 10005

- **Expiry**: Any future date (e.g., 12/34)
- **CVC**: Any 3-4 digits (e.g., 123)
- **ZIP**: Any 5 digits (e.g., 12345)

## 5. Webhook Setup (Optional)

For production, you'll want to set up webhooks to handle payment confirmations:

1. Go to "Developers" > "Webhooks" in your Stripe Dashboard
2. Click "Add endpoint"
3. Add your endpoint URL: `https://yourdomain.com/api/webhooks/stripe`
4. Select events to listen for: `checkout.session.completed`

## 6. Going Live

When ready for production:

1. Complete your Stripe account activation
2. Replace test API keys with live keys (they start with `pk_live_` and `sk_live_`)
3. Update your `NEXT_PUBLIC_BASE_URL` to your production domain
4. Set up proper webhook endpoints

## Features Included

✅ **Secure Stripe Checkout** - Industry-standard payment processing  
✅ **Multiple Payment Methods** - Credit cards, Apple Pay, Google Pay  
✅ **Real-time Tax Calculation** - Automatic tax calculation based on location  
✅ **Shipping Address Collection** - Collects shipping information  
✅ **Order Confirmation** - Beautiful success and cancel pages  
✅ **Mobile Optimized** - Works perfectly on all devices  

## Troubleshooting

### Common Issues:

1. **"Stripe failed to load"** - Check your publishable key in `.env.local`
2. **"Failed to create checkout session"** - Check your secret key and ensure the API route is working
3. **Redirect not working** - Ensure your `NEXT_PUBLIC_BASE_URL` is correct

### Debug Steps:

1. Check browser console for errors
2. Check terminal logs for API errors
3. Verify your `.env.local` file is in the project root
4. Restart your development server after adding environment variables

Need help? Check the [Stripe Documentation](https://stripe.com/docs) or reach out for support! 