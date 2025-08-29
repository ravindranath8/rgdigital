"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { AdSpace } from "./ad-space"
import { TrendingUp, Star, Gift, Zap } from "lucide-react"
import Link from "next/link"

export function Sidebar() {
  const quickLinks = [
    { title: "Track Order", href: "/track-order", icon: TrendingUp },
    { title: "Size Guide", href: "/size-guide", icon: Star },
    { title: "Special Offers", href: "/offers", icon: Gift },
    { title: "Quick Upload", href: "/upload", icon: Zap },
  ]

  const featuredProducts = [
    { name: "Premium Round Photo", price: "₹899", image: "/placeholder.svg?height=80&width=80" },
    { name: "Square Acrylic Print", price: "₹749", image: "/placeholder.svg?height=80&width=80" },
    { name: "Landscape Photo", price: "₹999", image: "/placeholder.svg?height=80&width=80" },
  ]

  return (
    <div className="w-80 space-y-6 p-4">
      {/* Sidebar Ad Space */}
      <div className="flex justify-center">
        <AdSpace position="sidebar" size="medium" />
      </div>

      {/* Quick Links */}
      <Card className="bg-gradient-to-br from-orange-50 to-yellow-50 border-orange-200 shadow-lg">
        <CardHeader className="pb-3">
          <CardTitle className="text-lg text-red-800 flex items-center gap-2">
            <Zap className="w-5 h-5 text-orange-600" />
            Quick Actions
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          {quickLinks.map((link) => (
            <Button
              key={link.href}
              asChild
              variant="ghost"
              className="w-full justify-start hover:bg-orange-100 text-orange-800 hover:text-red-700"
            >
              <Link href={link.href} className="flex items-center gap-3">
                <link.icon className="w-4 h-4" />
                {link.title}
              </Link>
            </Button>
          ))}
        </CardContent>
      </Card>

      {/* Featured Products */}
      <Card className="bg-gradient-to-br from-red-50 to-orange-50 border-red-200 shadow-lg">
        <CardHeader className="pb-3">
          <CardTitle className="text-lg text-red-800 flex items-center gap-2">
            <Star className="w-5 h-5 text-yellow-500" />
            Featured Products
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {featuredProducts.map((product, index) => (
            <div key={index} className="flex items-center gap-3 p-2 rounded-lg hover:bg-orange-100 transition-colors">
              <div className="w-12 h-12 bg-gradient-to-br from-orange-200 to-red-200 rounded-lg"></div>
              <div className="flex-1">
                <div className="text-sm font-medium text-red-800">{product.name}</div>
                <div className="text-sm text-orange-600 font-semibold">{product.price}</div>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Newsletter Signup */}
      <Card className="bg-gradient-to-br from-yellow-50 to-orange-50 border-yellow-300 shadow-lg">
        <CardHeader className="pb-3">
          <CardTitle className="text-lg text-red-800">Stay Updated</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-orange-700 mb-3">Get exclusive offers and updates!</p>
          <Button className="w-full bg-gradient-to-r from-red-500 to-orange-500 hover:from-red-600 hover:to-orange-600">
            Subscribe Now
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
