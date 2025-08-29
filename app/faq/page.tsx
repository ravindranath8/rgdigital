"use client"

import { useState } from "react"
import { ChevronDown, ChevronUp, Search, HelpCircle } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { EnhancedHeader } from "@/components/enhanced-header"
import { EnhancedFooter } from "@/components/enhanced-footer"
import { Breadcrumb } from "@/components/breadcrumb"

const faqCategories = [
  {
    title: "Orders & Shipping",
    icon: "📦",
    faqs: [
      {
        question: "How long does it take to process my order?",
        answer:
          "Orders are typically processed within 2-3 business days. Custom acrylic prints require additional time for quality checks and printing. You'll receive email updates throughout the process.",
      },
      {
        question: "What are your shipping options?",
        answer:
          "We offer free standard shipping (5-7 business days) across India. Express shipping (2-3 business days) is available for ₹199. We also provide same-day delivery in Mumbai and Delhi for ₹499.",
      },
      {
        question: "Can I track my order?",
        answer:
          "Yes! Once your order ships, you'll receive a tracking number via email and SMS. You can also track your order in real-time through your account dashboard.",
      },
      {
        question: "Do you ship internationally?",
        answer:
          "Currently, we only ship within India. International shipping is coming soon! Sign up for our newsletter to be notified when it becomes available.",
      },
    ],
  },
  {
    title: "Product Quality",
    icon: "⭐",
    faqs: [
      {
        question: "What photo resolution do you recommend?",
        answer:
          "For best results, we recommend high-resolution images (at least 300 DPI) in JPEG or PNG format. The minimum recommended resolution is 1500x1500 pixels for square prints and proportionally for other formats.",
      },
      {
        question: "What materials do you use for acrylic prints?",
        answer:
          "We use premium 3mm thick acrylic sheets with UV-resistant properties. Our prints are made using advanced direct-to-substrate printing technology for vibrant, long-lasting colors.",
      },
      {
        question: "How do I ensure the best print quality?",
        answer:
          "Upload high-resolution images, avoid heavily compressed files, and ensure good lighting in your photos. Our AI enhancement technology will automatically optimize your images for printing.",
      },
      {
        question: "What's your quality guarantee?",
        answer:
          "We offer a 100% satisfaction guarantee. If you're not completely happy with your print quality, we'll reprint it for free or provide a full refund within 30 days.",
      },
    ],
  },
  {
    title: "Customization",
    icon: "🎨",
    faqs: [
      {
        question: "Can you remove backgrounds from my photos?",
        answer:
          "Yes! Our AI-powered background removal technology can automatically remove backgrounds from your photos. This service is included free with all clear acrylic photo orders.",
      },
      {
        question: "What sizes are available?",
        answer:
          "We offer sizes ranging from 6 inches to 24 inches in various formats: round, square, landscape, and portrait. Custom sizes are also available upon request.",
      },
      {
        question: "Can I preview my design before ordering?",
        answer:
          "Our online design tool provides a real-time preview of your acrylic print. You can adjust size, format, and see exactly how your final product will look.",
      },
      {
        question: "Do you offer bulk discounts?",
        answer:
          "Yes! We offer discounts for orders of 10+ prints. Contact our sales team at bulk@rgdigital.in for custom pricing on large orders.",
      },
    ],
  },
  {
    title: "Payment & Returns",
    icon: "💳",
    faqs: [
      {
        question: "What payment methods do you accept?",
        answer:
          "We accept all major credit/debit cards, UPI, net banking, and cash on delivery (COD). All payments are processed securely through our encrypted payment gateway.",
      },
      {
        question: "Can I cancel or modify my order?",
        answer:
          "Orders can be cancelled or modified within 2 hours of placement. After that, please contact our support team immediately. Once printing begins, cancellations may not be possible.",
      },
      {
        question: "What's your return policy?",
        answer:
          "We accept returns within 30 days for manufacturing defects or damage during shipping. Custom prints are non-returnable unless there's a quality issue on our end.",
      },
      {
        question: "How do refunds work?",
        answer:
          "Refunds are processed within 5-7 business days to your original payment method. For COD orders, refunds are processed via bank transfer after verification.",
      },
    ],
  },
]

export default function FAQPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [expandedItems, setExpandedItems] = useState<string[]>([])

  const toggleExpanded = (id: string) => {
    setExpandedItems((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]))
  }

  const filteredFAQs = faqCategories
    .map((category) => ({
      ...category,
      faqs: category.faqs.filter(
        (faq) =>
          faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
          faq.answer.toLowerCase().includes(searchQuery.toLowerCase()),
      ),
    }))
    .filter((category) => category.faqs.length > 0)

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 via-orange-50 to-red-50">
      <EnhancedHeader />

      <div className="max-w-4xl mx-auto px-4 py-8">
        <Breadcrumb items={[{ label: "FAQ" }]} className="mb-6" />

        {/* Header */}
        <div className="text-center mb-12">
          <div className="w-16 h-16 bg-gradient-to-br from-orange-400 to-red-400 rounded-full flex items-center justify-center mx-auto mb-4">
            <HelpCircle className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-4xl font-bold text-red-800 mb-4">Frequently Asked Questions</h1>
          <p className="text-xl text-orange-700 mb-8">Find answers to common questions about our services</p>

          {/* Search */}
          <div className="max-w-md mx-auto relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <Input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search FAQs..."
              className="pl-10 h-12"
            />
          </div>
        </div>

        {/* FAQ Categories */}
        {filteredFAQs.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-600 mb-4">No FAQs found matching your search.</p>
            <Button onClick={() => setSearchQuery("")}>Clear Search</Button>
          </div>
        ) : (
          <div className="space-y-8">
            {filteredFAQs.map((category, categoryIndex) => (
              <div key={categoryIndex}>
                <h2 className="text-2xl font-bold text-red-800 mb-4 flex items-center gap-3">
                  <span className="text-3xl">{category.icon}</span>
                  {category.title}
                </h2>

                <div className="space-y-4">
                  {category.faqs.map((faq, faqIndex) => {
                    const itemId = `${categoryIndex}-${faqIndex}`
                    const isExpanded = expandedItems.includes(itemId)

                    return (
                      <Card key={faqIndex} className="overflow-hidden">
                        <CardHeader
                          className="cursor-pointer hover:bg-orange-50 transition-colors"
                          onClick={() => toggleExpanded(itemId)}
                        >
                          <div className="flex items-center justify-between">
                            <CardTitle className="text-lg text-red-800 pr-4">{faq.question}</CardTitle>
                            {isExpanded ? (
                              <ChevronUp className="w-5 h-5 text-orange-600 flex-shrink-0" />
                            ) : (
                              <ChevronDown className="w-5 h-5 text-orange-600 flex-shrink-0" />
                            )}
                          </div>
                        </CardHeader>

                        {isExpanded && (
                          <CardContent className="pt-0">
                            <p className="text-orange-800 leading-relaxed">{faq.answer}</p>
                          </CardContent>
                        )}
                      </Card>
                    )
                  })}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Contact Support */}
        <Card className="mt-12 bg-gradient-to-br from-orange-100 to-yellow-100 border-orange-200">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl text-red-800">Still have questions?</CardTitle>
            <CardDescription className="text-orange-700">Our support team is here to help you 24/7</CardDescription>
          </CardHeader>
          <CardContent className="text-center space-y-4">
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg">
                <a href="/contact">Contact Support</a>
              </Button>
              <Button asChild variant="outline" size="lg">
                <a href="tel:+919876543210">Call Us: +91 98765 43210</a>
              </Button>
            </div>
            <p className="text-sm text-orange-600">Average response time: 2 hours during business hours</p>
          </CardContent>
        </Card>
      </div>

      <EnhancedFooter />
    </div>
  )
}
