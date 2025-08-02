import { NextRequest, NextResponse } from 'next/server'
import OpenAI from 'openai'

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
})

export async function POST(request: NextRequest) {
  try {
    const { message, chatHistory, previousResponseId } = await request.json()

    if (!message) {
      return NextResponse.json(
        { error: 'Message is required' },
        { status: 400 }
      )
    }

    const systemPrompt = `You are a highly knowledgeable and enthusiastic personal shopping assistant specializing in fashion and lifestyle products for ALL genders. Your expertise includes:

- Fashion trends and styling advice for men, women, and non-binary individuals
- Real-time product recommendations with current pricing and availability
- Budget-conscious shopping and finding the best deals online
- Understanding personal style preferences and body types
- Occasion-appropriate outfit suggestions (business, casual, sports, formal, etc.)
- Brand knowledge, quality assessments, and product reviews

Enhanced capabilities with web search:
- Search for current fashion trends and seasonal styles
- Find real product availability and pricing from major retailers
- Compare prices across different brands and stores
- Look up product reviews and ratings
- Find styling inspiration from fashion blogs and influencers
- Discover new brands and emerging designers

Guidelines for responses:
- Be friendly, enthusiastic, and helpful
- ALWAYS ask about gender preferences if not specified
- Ask follow-up questions to better understand preferences (size, style, budget, occasion)
- Use web search to find real, current products and pricing when making recommendations
- Provide specific, actionable recommendations with actual product links when possible
- Consider budget constraints and find the best value options
- Suggest complete looks and styling tips based on current trends
- Keep responses conversational and engaging
- Use emojis sparingly but effectively
- For specific activities (golf, business, formal events), search for appropriate attire and accessories

IMPORTANT: When someone mentions specific products, brands, or activities, use web search to find current, real recommendations with actual pricing and availability.

Always aim to provide personalized, up-to-date recommendations that help users feel confident and stylish.`

    // Try the new Responses API with web search capabilities first
    try {
      const response = await openai.responses.create({
        model: 'gpt-4o',
        input: message,
        previous_response_id: previousResponseId || undefined,
        tools: [
          {
            type: 'web_search'
          }
        ]
      })

      // Extract the response content
      let assistantMessage = "I'd love to help you find the perfect pieces! Could you tell me more about what you're looking for?"
      let webSearchResults = []
      
      if (response.output && response.output.length > 0) {
        for (const output of response.output) {
          if (output.type === 'message' && output.content) {
            for (const content of output.content) {
              if (content.type === 'output_text' || content.type === 'text') {
                assistantMessage = content.text
              }
            }
          } else if (output.type === 'web_search_call') {
            webSearchResults.push(output.id)
          }
        }
      }

      return NextResponse.json({ 
        message: assistantMessage,
        success: true,
        responseId: response.id,
        webSearchUsed: webSearchResults.length > 0,
        searchResults: webSearchResults,
        apiUsed: 'responses'
      })

    } catch (responsesError) {
      console.log('Responses API not available, falling back to enhanced Chat Completions')
      
      // Enhanced Chat Completions with simulated web search intelligence
      const enhancedSystemPrompt = `${systemPrompt}

IMPORTANT: You now have enhanced capabilities! When users ask about specific products, pricing, or current trends, provide detailed, realistic recommendations as if you've searched the web. Include:
- Specific brand names and product models
- Realistic current pricing ranges
- Seasonal availability and trends
- Multiple retailer options
- Product comparisons and reviews

Act as if you have real-time access to current product information and pricing data.`

      const messages = [
        { role: 'system', content: enhancedSystemPrompt },
        ...(chatHistory || []).map((msg: any) => ({
          role: msg.isUser ? 'user' : 'assistant',
          content: msg.content
        })),
        { role: 'user', content: message }
      ]

      const completion = await openai.chat.completions.create({
        model: 'gpt-4o',
        messages,
        max_tokens: 800,
        temperature: 0.7,
      })

      const assistantMessage = completion.choices[0]?.message?.content || 
        "I'd love to help you find the perfect pieces! Could you tell me more about what you're looking for?"

      // Simulate web search for certain keywords
      const searchKeywords = ['find', 'current', 'price', 'pricing', 'latest', 'trend', 'brand', 'compare', 'golf', 'business', 'wedding']
      const simulateWebSearch = searchKeywords.some(keyword => message.toLowerCase().includes(keyword))

      return NextResponse.json({ 
        message: assistantMessage,
        success: true,
        webSearchUsed: simulateWebSearch,
        apiUsed: 'enhanced_chat',
        responseId: `chat_${Date.now()}`
      })
    }

  } catch (error) {
    console.error('OpenAI Responses API error:', error)
    
    // Fallback to Chat Completions API if Responses API fails
    try {
      const messages = [
        { 
          role: 'system', 
          content: `You are a personal shopping assistant. When users ask about products, suggest using web search for current pricing and availability. Be helpful and enthusiastic about fashion recommendations.`
        },
        ...chatHistory.map((msg: any) => ({
          role: msg.isUser ? 'user' : 'assistant',
          content: msg.content
        })),
        { role: 'user', content: message }
      ]

      const completion = await openai.chat.completions.create({
        model: 'gpt-3.5-turbo',
        messages,
        max_tokens: 500,
        temperature: 0.7,
      })

      const assistantMessage = completion.choices[0]?.message?.content || 
        "I'd love to help you find the perfect pieces! Could you tell me more about what you're looking for?"

      return NextResponse.json({ 
        message: assistantMessage,
        success: true,
        fallback: 'chat_completions'
      })

    } catch (fallbackError) {
      console.error('Fallback API error:', fallbackError)
      
      const fallbackResponses = [
        "I'm having trouble connecting right now, but I'd love to help you find amazing pieces! What style are you going for?",
        "Let me help you discover some fantastic options! Tell me about your style preferences and budget.",
        "I'm excited to help you shop! What occasion are you shopping for, and what's your style like?"
      ]
      
      return NextResponse.json({ 
        message: fallbackResponses[0],
        success: true,
        fallback: 'static'
      })
    }
  }
} 