"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import { Send, Mic, MicOff, MessageCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Card } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"

interface Message {
  id: string
  content: string
  isUser: boolean
  timestamp: Date
}

interface ChatInterfaceProps {
  onSearch: (query: string, aiResponse?: string) => void
  isLoading: boolean
}

// Stable counter for message IDs to prevent hydration mismatches
let messageIdCounter = 0
const getNextMessageId = () => {
  messageIdCounter += 1
  return `message-${messageIdCounter}`
}

const suggestions = [
  "Find current golf attire with real pricing",
  "Show me trending business wear for interviews",
  "Search for summer wedding guest outfits under $200", 
  "Find sustainable fashion brands and their latest collections",
  "What are the current fashion trends for fall 2025?",
]

export function ChatInterface({ onSearch, isLoading }: ChatInterfaceProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: getNextMessageId(),
      content: "Hi! I'm your personal shopping assistant with real-time web search capabilities! Tell me what you're looking for, and I'll find current products, prices, and trends just for you! ✨",
      isUser: false,
      timestamp: new Date(),
    },
  ])
  const [input, setInput] = useState("")
  const [isListening, setIsListening] = useState(false)
  const [showSuggestions, setShowSuggestions] = useState(true)
  const [mounted, setMounted] = useState(true) // Changed to true by default
  const [currentResponseId, setCurrentResponseId] = useState<string | null>(null)
  const [webSearchActive, setWebSearchActive] = useState(false)
  const textareaRef = useRef<HTMLTextAreaElement>(null)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSend = async (queryText?: string) => {
    // Removed mounted check that was preventing interactions
    
    const query = queryText || input
    if (!query.trim()) return

    const userMessage: Message = {
      id: getNextMessageId(),
      content: query,
      isUser: true,
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInput("")
    setShowSuggestions(false)

    // Auto-resize textarea
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto"
    }

    try {
      // Show web search indicator if this looks like it might trigger a search
      const searchKeywords = ['find', 'show', 'recommend', 'golf', 'wedding', 'business', 'price', 'brand', 'store']
      const mightSearch = searchKeywords.some(keyword => query.toLowerCase().includes(keyword))
      if (mightSearch) {
        setWebSearchActive(true)
      }

      // Call OpenAI Responses API for personalized recommendations with web search
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: query,
          chatHistory: messages.slice(1), // Exclude the initial greeting message
          previousResponseId: currentResponseId // Continue conversation thread
        }),
      })

      const data = await response.json()
      setWebSearchActive(false)

      if (data.success) {
        // Update the response ID for conversation continuity
        if (data.responseId) {
          setCurrentResponseId(data.responseId)
        }

        let responseContent = data.message
        
        // Add indicator if web search was used
        if (data.webSearchUsed) {
          responseContent = `🔍 *Searched the web for current products and prices*\n\n${responseContent}`
        }

        const aiResponse: Message = {
          id: getNextMessageId(),
          content: responseContent,
          isUser: false,
          timestamp: new Date(),
        }
        setMessages((prev) => [...prev, aiResponse])
        onSearch(query, responseContent) // Pass AI response to product search
      } else {
        throw new Error('API response failed')
      }
    } catch (error) {
      console.error('Error calling chat API:', error)
      setWebSearchActive(false)
      
      // Fallback response if API fails
      const fallbackResponse: Message = {
        id: getNextMessageId(),
        content: `I'd love to help you find ${query.toLowerCase()}! Let me search through our curated collection to find the perfect pieces for you. ✨`,
        isUser: false,
        timestamp: new Date(),
      }
      setMessages((prev) => [...prev, fallbackResponse])
      onSearch(query, fallbackResponse.content) // Pass fallback response to product search
    }
  }

  const handleVoiceToggle = () => {
    setIsListening(!isListening)
    // ElevenLabs integration would go here
    if (!isListening) {
      console.log("Starting voice recognition...")
    } else {
      console.log("Stopping voice recognition...")
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  const handleSuggestionClick = (suggestion: string) => {
    setInput(suggestion)
    handleSend(suggestion)
  }

  // Removed the loading state that was preventing chat from loading

  return (
    <div className="max-w-4xl mx-auto" data-chat-section>
              <div className="inline-flex items-center gap-2 glass-morphism rounded-full px-4 py-2 mb-4">
          <MessageCircle className="h-5 w-5 text-purple-600" />
          <span className="text-sm font-medium">Personal Shopping Assistant</span>
          <Badge variant="secondary" className="text-xs px-2 py-1">
            AI + Web Search
          </Badge>
          {webSearchActive && (
            <Badge variant="outline" className="text-xs px-2 py-1 border-green-500 text-green-600">
              🔍 Searching...
            </Badge>
          )}
        </div>

      <Card className="glass-morphism-strong rounded-3xl p-6 md:p-8 shadow-premium-lg">
        {/* Messages */}
        <div className="h-80 md:h-96 overflow-y-auto scrollbar-premium space-y-6 mb-6">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${message.isUser ? "justify-end" : "justify-start"} animate-fade-in`}
            >
              <div
                className={`flex items-start space-x-3 max-w-[85%] ${
                  message.isUser ? "flex-row-reverse space-x-reverse" : ""
                }`}
              >
                <Avatar className="h-10 w-10 shadow-premium">
                  <AvatarFallback
                    className={`${
                      message.isUser
                        ? "bg-gradient-to-r from-purple-500 to-pink-500 text-white"
                        : "bg-gradient-to-r from-blue-500 to-purple-500 text-white"
                    } font-semibold`}
                  >
                    {message.isUser ? "You" : "AI"}
                  </AvatarFallback>
                </Avatar>
                <div
                  className={`rounded-3xl px-6 py-4 shadow-premium transition-premium hover:shadow-premium-lg ${
                    message.isUser
                      ? "bg-gradient-to-r from-purple-600 to-pink-600 text-white"
                      : "glass-morphism text-foreground"
                  }`}
                >
                  <p className="text-sm md:text-base leading-relaxed">{message.content}</p>
                  <p className="text-xs opacity-70 mt-2">
                    {message.timestamp.toLocaleTimeString([], {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </p>
                </div>
              </div>
            </div>
          ))}

          {(isLoading || webSearchActive) && (
            <div className="flex justify-start animate-fade-in">
              <div className="flex items-start space-x-3 max-w-[85%]">
                <Avatar className="h-10 w-10 shadow-premium">
                  <AvatarFallback className="bg-gradient-to-r from-blue-500 to-purple-500 text-white font-semibold">
                    AI
                  </AvatarFallback>
                </Avatar>
                <div className="glass-morphism rounded-3xl px-6 py-4 shadow-premium">
                  {webSearchActive ? (
                    <div className="flex items-center space-x-3">
                      <div className="flex space-x-1">
                        <div className="w-2 h-2 bg-green-500 rounded-full animate-bounce"></div>
                        <div
                          className="w-2 h-2 bg-green-500 rounded-full animate-bounce"
                          style={{ animationDelay: "0.1s" }}
                        ></div>
                        <div
                          className="w-2 h-2 bg-green-500 rounded-full animate-bounce"
                          style={{ animationDelay: "0.2s" }}
                        ></div>
                      </div>
                      <span className="text-sm text-green-600 font-medium">🔍 Searching the web for current products...</span>
                    </div>
                  ) : (
                    <div className="flex space-x-2">
                      <div className="w-2 h-2 bg-purple-600 rounded-full animate-bounce"></div>
                      <div
                        className="w-2 h-2 bg-purple-600 rounded-full animate-bounce"
                        style={{ animationDelay: "0.1s" }}
                      ></div>
                      <div
                        className="w-2 h-2 bg-purple-600 rounded-full animate-bounce"
                        style={{ animationDelay: "0.2s" }}
                      ></div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Suggestions */}
        {showSuggestions && (
          <div className="mb-6 animate-fade-in">
            <p className="text-sm text-muted-foreground mb-3 font-medium">Try asking about:</p>
            <div className="flex flex-wrap gap-2">
              {suggestions.map((suggestion, index) => (
                <Button
                  key={index}
                  variant="outline"
                  size="sm"
                  onClick={() => handleSuggestionClick(suggestion)}
                  className="btn-ghost-premium text-xs hover-lift-sm"
                >
                  {suggestion}
                </Button>
              ))}
            </div>
          </div>
        )}

        {/* Input */}
        <div className="glass-morphism rounded-3xl px-6 py-4 shadow-premium">
          <div className="flex items-end space-x-4">
            <div className="flex-1">
              <Textarea
                ref={textareaRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Describe what you're looking for..."
                className="resize-none pr-14 rounded-2xl border-0 glass-morphism focus-premium min-h-[60px] text-base"
                style={{ maxHeight: "150px" }}
              />
            </div>
            <div className="flex items-center space-x-2">
              <Button
                variant="ghost"
                size="icon"
                onClick={handleVoiceToggle}
                className={`hover-lift ${isListening ? "text-red-500" : "text-muted-foreground"}`}
              >
                {isListening ? <MicOff className="h-5 w-5" /> : <Mic className="h-5 w-5" />}
              </Button>
              <Button
                onClick={() => handleSend()}
                disabled={!input.trim() || isLoading}
                className="btn-premium hover-lift"
              >
                <Send className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>
      </Card>
    </div>
  )
}
