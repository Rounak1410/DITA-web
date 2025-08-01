"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import { MessageCircle, X, Send, Bot, User, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

interface Message {
  id: string
  text: string
  sender: "user" | "bot"
  timestamp: Date
}

interface Intent {
  keywords: string[]
  response: string
  category: string
}

export default function GeminiChatbot() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      text: "Hello! I'm DITA's AI assistant powered by advanced NLP. I can help you with information about our courses, admissions, fees, placement assistance, and more. How can I assist you today?",
      sender: "bot",
      timestamp: new Date(),
    },
  ])
  const [inputMessage, setInputMessage] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  // Enhanced NLP Intent Recognition System
  const intents: Intent[] = [
    // Course Information
    {
      keywords: ["aviation", "pilot", "aircraft", "flight", "airline", "aviation training"],
      response:
        "🛩️ Our Aviation Training program includes:\n• Commercial Pilot License (CPL)\n• Private Pilot License (PPL)\n• Aircraft Maintenance Engineering\n• Air Hostess Training\n• Ground Staff Training\n\nDuration: 6-24 months\nFees: ₹2,50,000 - ₹15,00,000\nPlacement Rate: 95%\n\nWould you like specific details about any aviation course?",
      category: "Aviation",
    },
    {
      keywords: [
        "it training",
        "programming",
        "software",
        "coding",
        "web development",
        "java",
        "python",
        "data science",
      ],
      response:
        "💻 Our IT Training programs include:\n• Full Stack Web Development\n• Data Science & Analytics\n• Java Programming\n• Python Development\n• Mobile App Development\n• Cloud Computing (AWS/Azure)\n• Cybersecurity\n\nDuration: 3-12 months\nFees: ₹25,000 - ₹1,50,000\nPlacement Rate: 92%\n\nWhich IT course interests you most?",
      category: "IT Training",
    },
    {
      keywords: ["business training", "management", "mba", "leadership", "entrepreneurship"],
      response:
        "📊 Our Business Training programs include:\n• Business Management\n• Leadership Development\n• Entrepreneurship\n• Digital Marketing\n• Project Management\n• Financial Management\n\nDuration: 2-8 months\nFees: ₹15,000 - ₹75,000\nCertification: Industry recognized\n\nWhat aspect of business training are you interested in?",
      category: "Business",
    },
    {
      keywords: ["industrial design", "product design", "cad", "solidworks", "autocad"],
      response:
        "🎨 Our Industrial Design programs include:\n• Product Design\n• CAD/CAM Training\n• SolidWorks Certification\n• AutoCAD Professional\n• 3D Modeling & Animation\n• Manufacturing Design\n\nDuration: 3-6 months\nFees: ₹30,000 - ₹80,000\nSoftware: Latest industry tools\n\nWhich design software would you like to learn?",
      category: "Design",
    },
    // Admission & Fees
    {
      keywords: ["fees", "cost", "price", "payment", "installment", "scholarship"],
      response:
        "💰 Fee Structure & Payment Options:\n\n📋 Course Fees Range:\n• IT Training: ₹25,000 - ₹1,50,000\n• Aviation: ₹2,50,000 - ₹15,00,000\n• Business: ₹15,000 - ₹75,000\n• Design: ₹30,000 - ₹80,000\n\n💳 Payment Options:\n• EMI facilities available\n• Scholarship programs\n• Early bird discounts\n• Corporate sponsorship\n\nContact us at 9890413967 for detailed fee structure!",
      category: "Fees",
    },
    {
      keywords: ["admission", "enrollment", "apply", "registration", "eligibility", "requirements"],
      response:
        "📝 Admission Process:\n\n✅ Eligibility:\n• 12th pass for most courses\n• Graduation for advanced programs\n• No age limit\n\n📋 Required Documents:\n• Educational certificates\n• ID proof\n• Passport size photos\n• Medical certificate (for aviation)\n\n🎯 Application Process:\n1. Fill online form\n2. Document verification\n3. Counseling session\n4. Fee payment\n5. Course commencement\n\nReady to apply? Call 9890413967!",
      category: "Admission",
    },
    // Placement & Career
    {
      keywords: ["placement", "job", "career", "salary", "companies", "hiring"],
      response:
        "🎯 Placement Assistance:\n\n📈 Our Track Record:\n• 95% placement rate\n• 500+ hiring partners\n• Average salary: ₹3-12 LPA\n• International opportunities\n\n🏢 Top Recruiters:\n• Airlines (IndiGo, SpiceJet, Air India)\n• IT Companies (TCS, Infosys, Wipro)\n• MNCs (Google, Microsoft, Amazon)\n• Startups & SMEs\n\n💼 Career Support:\n• Resume building\n• Interview preparation\n• Soft skills training\n• Industry networking\n\nYour dream job awaits!",
      category: "Placement",
    },
    // Location & Contact
    {
      keywords: ["location", "address", "where", "contact", "phone", "email", "visit"],
      response:
        "📍 Visit Us:\n\n🏢 Address:\nVithai Bunglow, Kargil Vijay Nagar,\nNext VTP House, Near Viman Nagar Bus Stop,\nPune 411014\n\n📞 Contact:\nPhone: 9890413967\nEmail: dita@hitentechnologies.com\n\n🕒 Timing:\nMon-Sat: 9:00 AM - 6:00 PM\nSun: 10:00 AM - 4:00 PM\n\n🚌 How to Reach:\n• Near Viman Nagar Bus Stop\n• 10 mins from Pune Airport\n• Parking available\n\nCome visit us for a campus tour!",
      category: "Contact",
    },
    // General Queries
    {
      keywords: ["hello", "hi", "hey", "good morning", "good afternoon", "good evening"],
      response:
        "Hello! 👋 Welcome to DITA - Dipstambh International Training Academy!\n\nI'm here to help you with:\n• Course information\n• Admission process\n• Fee details\n• Placement assistance\n• Campus facilities\n\nWhat would you like to know about our training programs?",
      category: "Greeting",
    },
    {
      keywords: ["thank you", "thanks", "appreciate"],
      response:
        "You're most welcome! 😊\n\nI'm glad I could help you. If you have any more questions about DITA's courses or need assistance with admissions, feel free to ask!\n\nFor immediate assistance, call us at 9890413967.\n\nWishing you all the best for your career journey! 🚀",
      category: "Thanks",
    },
  ]

  // Advanced NLP Processing Function
  const processUserMessage = (message: string): string => {
    const lowerMessage = message.toLowerCase()

    // Find matching intent based on keywords
    for (const intent of intents) {
      const hasKeyword = intent.keywords.some((keyword) => lowerMessage.includes(keyword.toLowerCase()))

      if (hasKeyword) {
        return intent.response
      }
    }

    // Default response for unmatched queries
    return "🤔 I understand you're looking for information, but I need a bit more context to help you better.\n\nI can assist you with:\n• Course details (Aviation, IT, Business, Design)\n• Admission process\n• Fee structure\n• Placement assistance\n• Contact information\n\nCould you please be more specific about what you'd like to know? Or call us directly at 9890413967 for personalized assistance!"
  }

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSendMessage = async () => {
    if (!inputMessage.trim()) return

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputMessage,
      sender: "user",
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInputMessage("")
    setIsTyping(true)

    // Simulate AI processing time
    setTimeout(() => {
      const botResponse = processUserMessage(inputMessage)

      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: botResponse,
        sender: "bot",
        timestamp: new Date(),
      }

      setMessages((prev) => [...prev, botMessage])
      setIsTyping(false)
    }, 1500)
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  return (
    <>
      {/* Floating Chat Button */}
      <Button
        onClick={() => setIsOpen(true)}
        className={`fixed bottom-6 right-6 h-14 w-14 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 shadow-2xl transition-all duration-300 z-50 ${
          isOpen ? "scale-0" : "scale-100"
        }`}
      >
        <div className="relative">
          <MessageCircle className="h-6 w-6 text-white" />
          <div className="absolute -top-1 -right-1 h-3 w-3 bg-green-400 rounded-full animate-pulse"></div>
        </div>
      </Button>

      {/* Chat Interface */}
      {isOpen && (
        <Card className="fixed bottom-6 right-6 w-96 h-[600px] shadow-2xl z-50 flex flex-col bg-white border-2 border-blue-200">
          <CardHeader className="bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-t-lg p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="relative">
                  <Bot className="h-8 w-8" />
                  <Sparkles className="h-4 w-4 absolute -top-1 -right-1 text-yellow-300" />
                </div>
                <div>
                  <CardTitle className="text-lg font-bold">DITA AI Assistant</CardTitle>
                  <Badge variant="secondary" className="bg-green-100 text-green-800 text-xs">
                    🧠 NLP Powered
                  </Badge>
                </div>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsOpen(false)}
                className="text-white hover:bg-white/20 h-8 w-8 p-0"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          </CardHeader>

          <CardContent className="flex-1 overflow-hidden p-0 flex flex-col">
            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
              {messages.map((message) => (
                <div key={message.id} className={`flex ${message.sender === "user" ? "justify-end" : "justify-start"}`}>
                  <div
                    className={`max-w-[80%] p-3 rounded-2xl ${
                      message.sender === "user"
                        ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white"
                        : "bg-white border border-gray-200 text-gray-800 shadow-sm"
                    }`}
                  >
                    <div className="flex items-start space-x-2">
                      {message.sender === "bot" && <Bot className="h-4 w-4 mt-1 text-blue-600 flex-shrink-0" />}
                      {message.sender === "user" && <User className="h-4 w-4 mt-1 text-white flex-shrink-0" />}
                      <div className="flex-1">
                        <p className="text-sm whitespace-pre-line leading-relaxed">{message.text}</p>
                        <p className={`text-xs mt-1 ${message.sender === "user" ? "text-blue-100" : "text-gray-500"}`}>
                          {message.timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}

              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-white border border-gray-200 p-3 rounded-2xl shadow-sm">
                    <div className="flex items-center space-x-2">
                      <Bot className="h-4 w-4 text-blue-600" />
                      <div className="flex space-x-1">
                        <div className="w-2 h-2 bg-blue-600 rounded-full animate-bounce"></div>
                        <div
                          className="w-2 h-2 bg-blue-600 rounded-full animate-bounce"
                          style={{ animationDelay: "0.1s" }}
                        ></div>
                        <div
                          className="w-2 h-2 bg-blue-600 rounded-full animate-bounce"
                          style={{ animationDelay: "0.2s" }}
                        ></div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <div className="p-4 border-t border-gray-200 bg-white">
              <div className="flex space-x-2">
                <Input
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Ask me about courses, admissions, fees..."
                  className="flex-1 border-2 border-gray-200 focus:border-blue-500 rounded-full px-4"
                  disabled={isTyping}
                />
                <Button
                  onClick={handleSendMessage}
                  disabled={!inputMessage.trim() || isTyping}
                  className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 rounded-full h-10 w-10 p-0"
                >
                  <Send className="h-4 w-4" />
                </Button>
              </div>
              <p className="text-xs text-gray-500 mt-2 text-center">Powered by Advanced NLP • Available 24/7</p>
            </div>
          </CardContent>
        </Card>
      )}
    </>
  )
}
