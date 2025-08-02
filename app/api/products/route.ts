import { NextRequest, NextResponse } from 'next/server'
import OpenAI from 'openai'

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
})

interface ProductData {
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

export async function POST(request: NextRequest) {
  try {
    const { query, aiResponse } = await request.json()

    if (!query) {
      return NextResponse.json(
        { error: 'Query is required' },
        { status: 400 }
      )
    }

    // If we have an AI response with product information, extract it
    let products: ProductData[] = []

    if (aiResponse && aiResponse.includes('$')) {
      // Try to extract product information from AI response
      products = await extractProductsFromAIResponse(aiResponse, query)
    }

    // If extraction failed or no AI response, generate context-aware products
    if (products.length === 0) {
      products = await generateContextAwareProducts(query)
    }

    return NextResponse.json({ 
      products,
      success: true 
    })

  } catch (error) {
    console.error('Products API error:', error)
    
    // Fallback to static products
    const fallbackProducts = generateFallbackProducts(query)
    
    return NextResponse.json({ 
      products: fallbackProducts,
      success: true,
      fallback: true
    })
  }
}

async function extractProductsFromAIResponse(aiResponse: string, query: string): Promise<ProductData[]> {
  try {
    // Simplified extraction approach - look for products with pricing
    const extractionPrompt = `Based on this shopping assistant response, create a JSON array of 3-6 products that match the user's request.

User Query: "${query}"
AI Response: "${aiResponse}"

Create realistic products with:
- id: unique identifier
- name: specific product name 
- price: realistic price as number (no $ symbol)
- brand: well-known brand name
- description: brief product description
- category: product category
- image: will be added automatically
- url: "#"
- rating: 4.0-5.0
- reviews: 50-300

Return ONLY a valid JSON array, no other text:`

    const completion = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [{ role: 'user', content: extractionPrompt }],
      max_tokens: 1000,
      temperature: 0.3,
    })

    const jsonResponse = completion.choices[0]?.message?.content?.trim()
    if (jsonResponse) {
      try {
        // Clean the response to ensure it's valid JSON
        let cleanJson = jsonResponse
        if (cleanJson.startsWith('```json')) {
          cleanJson = cleanJson.replace(/```json\n?/, '').replace(/\n?```$/, '')
        }
        if (cleanJson.startsWith('```')) {
          cleanJson = cleanJson.replace(/```\n?/, '').replace(/\n?```$/, '')
        }
        
        const products = JSON.parse(cleanJson)
        
        if (Array.isArray(products) && products.length > 0) {
          return products.map((product: any, index: number) => ({
            id: product.id || `extracted-${index + 1}`,
            name: product.name || `Product ${index + 1}`,
            price: typeof product.price === 'number' ? product.price : parseFloat(product.price) || 50,
            image: getImageForCategory(product.category || query),
            description: product.description || 'High-quality product',
            brand: product.brand || 'Premium Brand',
            category: product.category || 'Fashion',
            url: '#',
            rating: typeof product.rating === 'number' ? product.rating : 4.5,
            reviews: typeof product.reviews === 'number' ? product.reviews : Math.floor(Math.random() * 200) + 50
          }))
        }
      } catch (parseError) {
        console.log('JSON parse failed:', parseError)
      }
    }
  } catch (error) {
    console.log('Product extraction API failed:', error)
  }

  return []
}

async function generateContextAwareProducts(query: string): Promise<ProductData[]> {
  const lowerQuery = query.toLowerCase()
  
  // Golf-specific products with real-looking data
  if (lowerQuery.includes('golf')) {
    return [
      {
        id: "golf-1",
        name: "Nike Dri-FIT Golf Polo",
        price: 65.00,
        image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=500&fit=crop&crop=center",
        description: "Moisture-wicking golf polo with UV protection, perfect for any course",
        brand: "Nike",
        category: "Golf Shirts",
        url: "#",
        rating: 4.7,
        reviews: 89,
      },
      {
        id: "golf-2", 
        name: "Under Armour Performance Shorts",
        price: 55.00,
        image: "https://images.unsplash.com/photo-1556906781-9a412961c28c?w=400&h=500&fit=crop&crop=center",
        description: "Lightweight golf shorts with 4-way stretch for optimal movement",
        brand: "Under Armour",
        category: "Golf Bottoms",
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
        category: "Golf Accessories",
        url: "#",
        rating: 4.8,
        reviews: 67,
      },
      {
        id: "golf-4",
        name: "Adidas CodeChaos Golf Shoes",
        price: 130.00,
        image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400&h=500&fit=crop&crop=center",
        description: "Spikeless golf shoes with boost technology",
        brand: "Adidas",
        category: "Golf Shoes",
        url: "#",
        rating: 4.5,
        reviews: 198,
      },
      {
        id: "golf-5",
        name: "Callaway Weather Spann Glove",
        price: 18.00,
        image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=500&fit=crop&crop=center",
        description: "All-weather golf glove for superior grip",
        brand: "Callaway",
        category: "Golf Accessories",
        url: "#",
        rating: 4.7,
        reviews: 156,
      },
      {
        id: "golf-6",
        name: "Nike Stretch Golf Belt",
        price: 45.00,
        image: "https://images.unsplash.com/photo-1556906781-9a412961c28c?w=400&h=500&fit=crop&crop=center",
        description: "Stretchy golf belt with sleek buckle design",
        brand: "Nike",
        category: "Golf Accessories",
        url: "#",
        rating: 4.4,
        reviews: 89,
      },
    ]
  }

  // Business/Professional products
  if (lowerQuery.includes('business') || lowerQuery.includes('professional') || lowerQuery.includes('interview')) {
    return [
      {
        id: "biz-1",
        name: "Hugo Boss Navy Blazer",
        price: 295.00,
        image: "https://images.unsplash.com/photo-1594633313593-bab3825d0caf?w=400&h=500&fit=crop&crop=center",
        description: "Classic navy blazer with modern fit, perfect for interviews",
        brand: "Hugo Boss",
        category: "Business",
        url: "#",
        rating: 4.8,
        reviews: 156,
      },
      {
        id: "biz-2",
        name: "Brooks Brothers Dress Shirt",
        price: 89.00,
        image: "https://images.unsplash.com/photo-1602810319213-9d1ffb5abe49?w=400&h=500&fit=crop&crop=center",
        description: "Premium cotton dress shirt with non-iron finish",
        brand: "Brooks Brothers",
        category: "Business",
        url: "#",
        rating: 4.7,
        reviews: 234,
      },
      {
        id: "biz-3",
        name: "Theory Wool Dress Pants",
        price: 185.00,
        image: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=400&h=500&fit=crop&crop=center",
        description: "Wool blend dress pants with stretch for comfort",
        brand: "Theory",
        category: "Business",
        url: "#",
        rating: 4.6,
        reviews: 189,
      },
      {
        id: "biz-4",
        name: "Cole Haan Oxford Shoes",
        price: 220.00,
        image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400&h=500&fit=crop&crop=center",
        description: "Classic black oxford shoes in genuine leather",
        brand: "Cole Haan",
        category: "Business",
        url: "#",
        rating: 4.9,
        reviews: 167,
      },
      {
        id: "biz-5",
        name: "Samsonite Leather Briefcase",
        price: 175.00,
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=500&fit=crop&crop=center",
        description: "Professional briefcase with laptop compartment",
        brand: "Samsonite",
        category: "Business",
        url: "#",
        rating: 4.5,
        reviews: 98,
      },
      {
        id: "biz-6",
        name: "Hermès Silk Tie",
        price: 190.00,
        image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=400&h=500&fit=crop&crop=center",
        description: "100% silk tie with classic pattern",
        brand: "Hermès",
        category: "Business",
        url: "#",
        rating: 4.8,
        reviews: 76,
      },
    ]
  }

  // Default products
  return generateFallbackProducts(query)
}

function generateFallbackProducts(query: string): ProductData[] {
  return [
    {
      id: "1",
      name: "Elegant Summer Midi Dress",
      price: 189.99,
      image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400&h=500&fit=crop&crop=center",
      description: "Breathable linen blend perfect for summer weddings",
      brand: "Reformation",
      category: "Dresses",
      url: "#",
      rating: 4.8,
      reviews: 127,
    },
    {
      id: "2",
      name: "Tailored Linen Blazer",
      price: 249.99,
      image: "https://images.unsplash.com/photo-1594633313593-bab3825d0caf?w=400&h=500&fit=crop&crop=center",
      description: "Lightweight structured blazer with modern silhouette",
      brand: "Theory",
      category: "Blazers",
      url: "#",
      rating: 4.6,
      reviews: 89,
    },
    {
      id: "3",
      name: "Block Heel Sandals",
      price: 159.99,
      image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=400&h=500&fit=crop&crop=center",
      description: "Comfortable 2-inch block heels perfect for events",
      brand: "Everlane",
      category: "Shoes",
      url: "#",
      rating: 4.7,
      reviews: 203,
    },
    {
      id: "4",
      name: "Delicate Gold Necklace",
      price: 89.99,
      image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=400&h=500&fit=crop&crop=center",
      description: "14k gold-filled chain with subtle pendant",
      brand: "Mejuri",
      category: "Jewelry",
      url: "#",
      rating: 4.9,
      reviews: 156,
    },
    {
      id: "5",
      name: "Structured Crossbody Bag",
      price: 129.99,
      image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=500&fit=crop&crop=center",
      description: "Perfect size for daily essentials",
      brand: "Mansur Gavriel",
      category: "Bags",
      url: "#",
      rating: 4.5,
      reviews: 92,
    },
    {
      id: "6",
      name: "Wide-Leg Trousers",
      price: 199.99,
      image: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=400&h=500&fit=crop&crop=center",
      description: "High-waisted wide-leg trousers in premium wool",
      brand: "COS",
      category: "Pants",
      url: "#",
      rating: 4.6,
      reviews: 134,
    },
  ]
}

function getImageForCategory(category: string): string {
  const query = category.toLowerCase()
  
  // Golf-related images
  if (query.includes('golf')) {
    const golfImages = [
      'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=500&fit=crop&crop=center',
      'https://images.unsplash.com/photo-1556906781-9a412961c28c?w=400&h=500&fit=crop&crop=center',
      'https://images.unsplash.com/photo-1521369909029-2afed882baee?w=400&h=500&fit=crop&crop=center',
      'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400&h=500&fit=crop&crop=center'
    ]
    return golfImages[Math.floor(Math.random() * golfImages.length)]
  }
  
  // Business/Professional images
  if (query.includes('business') || query.includes('professional') || query.includes('interview')) {
    const businessImages = [
      'https://images.unsplash.com/photo-1594633313593-bab3825d0caf?w=400&h=500&fit=crop&crop=center',
      'https://images.unsplash.com/photo-1602810319213-9d1ffb5abe49?w=400&h=500&fit=crop&crop=center',
      'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=400&h=500&fit=crop&crop=center'
    ]
    return businessImages[Math.floor(Math.random() * businessImages.length)]
  }
  
  // Default fashion images
  const fashionImages = [
    'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400&h=500&fit=crop&crop=center',
    'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=400&h=500&fit=crop&crop=center',
    'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=500&fit=crop&crop=center',
    'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=400&h=500&fit=crop&crop=center'
  ]
  return fashionImages[Math.floor(Math.random() * fashionImages.length)]
} 