"use client"

import Image from "next/image"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useCart } from "@/contexts/cart-context"
import { Header } from "@/components/header"

const products = [
  {
    id: "1",
    name: "Round Acrylic Photo",
    basePrice: 599,
    image: "/images/shop-round.jpg",
    description: "Perfect circular acrylic print for modern displays",
    sizes: [
      { name: "6 inch", price: 599 },
      { name: "8 inch", price: 799 },
      { name: "10 inch", price: 999 },
      { name: "12 inch", price: 1299 },
    ],
  },
  {
    id: "2",
    name: "Square Acrylic Photo",
    basePrice: 649,
    image: "/images/shop-square.jpg",
    description: "Classic square format for balanced compositions",
    sizes: [
      { name: "6x6 inch", price: 649 },
      { name: "8x8 inch", price: 849 },
      { name: "10x10 inch", price: 1049 },
      { name: "12x12 inch", price: 1349 },
    ],
  },
  {
    id: "3",
    name: "Landscape Acrylic Photo",
    basePrice: 699,
    image: "/images/shop-landscape.jpg",
    description: "Wide format perfect for panoramic shots",
    sizes: [
      { name: "8x6 inch", price: 699 },
      { name: "10x8 inch", price: 899 },
      { name: "12x9 inch", price: 1099 },
      { name: "16x12 inch", price: 1499 },
    ],
  },
  {
    id: "4",
    name: "Portrait Acrylic Photo",
    basePrice: 699,
    image: "/images/shop-portrait.jpg",
    description: "Vertical format ideal for portraits",
    sizes: [
      { name: "6x8 inch", price: 699 },
      { name: "8x10 inch", price: 899 },
      { name: "9x12 inch", price: 1099 },
      { name: "12x16 inch", price: 1499 },
    ],
  },
  {
    id: "5",
    name: "Clear Background Acrylic",
    basePrice: 899,
    image: "/images/shop-clear-bg.jpg",
    description: "AI-powered background removal for stunning effects",
    sizes: [
      { name: "8x8 inch", price: 899 },
      { name: "10x10 inch", price: 1199 },
      { name: "12x12 inch", price: 1499 },
      { name: "16x16 inch", price: 1999 },
    ],
  },
  {
    id: "6",
    name: "Premium Acrylic Photo",
    basePrice: 1299,
    image: "/images/shop-premium.jpg",
    description: "Ultra-premium quality with enhanced clarity",
    sizes: [
      { name: "8x10 inch", price: 1299 },
      { name: "11x14 inch", price: 1699 },
      { name: "16x20 inch", price: 2299 },
      { name: "20x24 inch", price: 2999 },
    ],
  },
]

export default function ShopPage() {
  const { addItem } = useCart()
  const [selectedSizes, setSelectedSizes] = useState<Record<string, string>>({})

  const handleAddToCart = (product: (typeof products)[0]) => {
    const selectedSize = selectedSizes[product.id] || product.sizes[0].name
    const sizeInfo = product.sizes.find((s) => s.name === selectedSize)

    if (sizeInfo) {
      addItem({
        id: `${product.id}-${selectedSize}`,
        name: product.name,
        price: sizeInfo.price,
        size: selectedSize,
        format: product.name.split(" ")[0],
        image: product.image,
      })
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 via-orange-50 to-red-50">
      <Header />

      <div className="max-w-7xl mx-auto py-16 px-4">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-red-800 mb-4">Shop Acrylic Photos</h1>
          <p className="text-xl text-orange-700">Choose from our premium collection of acrylic photo prints</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <Card
              key={product.id}
              className="overflow-hidden hover:shadow-xl transition-shadow bg-gradient-to-br from-white to-yellow-50"
            >
              <div className="aspect-square relative bg-gradient-to-br from-orange-100 to-red-100">
                <Image src={product.image || "/placeholder.svg"} alt={product.name} fill className="object-cover" />
              </div>
              <CardHeader>
                <CardTitle className="text-red-800">{product.name}</CardTitle>
                <CardDescription className="text-orange-700">{product.description}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-orange-800">Size</label>
                  <Select
                    value={selectedSizes[product.id] || product.sizes[0].name}
                    onValueChange={(value) => setSelectedSizes((prev) => ({ ...prev, [product.id]: value }))}
                  >
                    <SelectTrigger className="border-orange-200 focus:border-red-400">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {product.sizes.map((size) => (
                        <SelectItem key={size.name} value={size.name}>
                          {size.name} - ₹{size.price}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-red-700">
                    ₹{product.sizes.find((s) => s.name === (selectedSizes[product.id] || product.sizes[0].name))?.price}
                  </span>
                  <Button
                    onClick={() => handleAddToCart(product)}
                    className="bg-gradient-to-r from-red-500 to-orange-500 hover:from-red-600 hover:to-orange-600"
                  >
                    Add to Cart
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
