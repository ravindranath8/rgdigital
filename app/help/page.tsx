import Link from "next/link"
import { HelpCircle, Phone, Mail, MessageCircle, FileText, Truck, RotateCcw } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Header } from "@/components/header"

const helpCategories = [
  {
    title: "Orders & Shipping",
    icon: Truck,
    links: [
      { title: "Track Your Order", href: "/track-order" },
      { title: "Shipping Information", href: "/shipping" },
      { title: "Order Status", href: "/orders" },
      { title: "Delivery Times", href: "/delivery-times" },
    ],
  },
  {
    title: "Returns & Refunds",
    icon: RotateCcw,
    links: [
      { title: "Return Policy", href: "/returns" },
      { title: "Refund Process", href: "/refunds" },
      { title: "Exchange Items", href: "/exchanges" },
      { title: "Damaged Items", href: "/damaged-items" },
    ],
  },
  {
    title: "Product Information",
    icon: FileText,
    links: [
      { title: "Size Guide", href: "/size-guide" },
      { title: "Quality Standards", href: "/quality" },
      { title: "Photo Requirements", href: "/photo-requirements" },
      { title: "Customization Options", href: "/customization" },
    ],
  },
  {
    title: "Account & Payment",
    icon: HelpCircle,
    links: [
      { title: "Account Settings", href: "/profile" },
      { title: "Payment Methods", href: "/payment-methods" },
      { title: "Billing Issues", href: "/billing" },
      { title: "Security", href: "/security" },
    ],
  },
]

const faqs = [
  {
    question: "How long does it take to process my order?",
    answer:
      "Orders are typically processed within 2-3 business days. Custom acrylic prints require additional time for quality checks.",
  },
  {
    question: "What photo resolution do you recommend?",
    answer: "For best results, we recommend high-resolution images (at least 300 DPI) in JPEG or PNG format.",
  },
  {
    question: "Can I cancel or modify my order?",
    answer:
      "Orders can be cancelled or modified within 2 hours of placement. After that, please contact our support team.",
  },
  {
    question: "Do you offer international shipping?",
    answer: "Currently, we only ship within India. International shipping options are coming soon.",
  },
]

export default function HelpPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <div className="max-w-6xl mx-auto py-16 px-4">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Help Center</h1>
          <p className="text-xl text-gray-600">Find answers to your questions and get support</p>
        </div>

        {/* Contact Options */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <Card>
            <CardHeader className="text-center">
              <Phone className="w-8 h-8 text-blue-600 mx-auto mb-2" />
              <CardTitle>Call Us</CardTitle>
              <CardDescription>Mon-Fri, 9 AM - 6 PM</CardDescription>
            </CardHeader>
            <CardContent className="text-center">
              <p className="font-semibold text-lg mb-2">+91 98765 43210</p>
              <Button variant="outline" size="sm">
                Call Now
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="text-center">
              <Mail className="w-8 h-8 text-green-600 mx-auto mb-2" />
              <CardTitle>Email Support</CardTitle>
              <CardDescription>We'll respond within 24 hours</CardDescription>
            </CardHeader>
            <CardContent className="text-center">
              <p className="font-semibold text-lg mb-2">support@omgs.in</p>
              <Button variant="outline" size="sm">
                Send Email
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="text-center">
              <MessageCircle className="w-8 h-8 text-purple-600 mx-auto mb-2" />
              <CardTitle>Live Chat</CardTitle>
              <CardDescription>Chat with our support team</CardDescription>
            </CardHeader>
            <CardContent className="text-center">
              <p className="font-semibold text-lg mb-2">Available Now</p>
              <Button variant="outline" size="sm">
                Start Chat
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Help Categories */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {helpCategories.map((category) => (
            <Card key={category.title}>
              <CardHeader>
                <div className="flex items-center gap-3">
                  <category.icon className="w-6 h-6 text-gray-600" />
                  <CardTitle>{category.title}</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {category.links.map((link) => (
                    <Link
                      key={link.title}
                      href={link.href}
                      className="block text-blue-600 hover:text-blue-800 hover:underline"
                    >
                      {link.title}
                    </Link>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* FAQs */}
        <Card>
          <CardHeader>
            <CardTitle>Frequently Asked Questions</CardTitle>
            <CardDescription>Quick answers to common questions</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {faqs.map((faq, index) => (
                <div key={index} className="border-b border-gray-200 pb-4 last:border-b-0">
                  <h3 className="font-semibold text-gray-900 mb-2">{faq.question}</h3>
                  <p className="text-gray-600">{faq.answer}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
