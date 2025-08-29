"use client"

import type React from "react"

import { useState, useRef } from "react"
import { useParams, useRouter } from "next/navigation"
import Image from "next/image"
import { Upload, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useCart } from "@/contexts/cart-context"
import { Header } from "@/components/header"

const productDetails = {
  "portrait-wall-photo": {
    name: "Portrait Acrylic Wall Photo",
    description: "Perfect for vertical portraits and family photos",
    basePrice: 899,
    sizes: [
      { name: "8x10 inch", price: 899 },
      { name: "11x14 inch", price: 1199 },
      { name: "12x16 inch", price: 1499 },
      { name: "16x20 inch", price: 1999 },
    ],
  },
  "portrait-wall-photo-dual-border": {
    name: "Portrait Acrylic Wall Photo Dual Border",
    description: "Elegant dual border design for enhanced visual appeal",
    basePrice: 1099,
    sizes: [
      { name: "8x10 inch", price: 1099 },
      { name: "11x14 inch", price: 1399 },
      { name: "12x16 inch", price: 1699 },
      { name: "16x20 inch", price: 2199 },
    ],
  },
  "landscape-wall-photo": {
    name: "Landscape Acrylic Wall Photo",
    description: "Ideal for wide scenic shots and group photos",
    basePrice: 949,
    sizes: [
      { name: "10x8 inch", price: 949 },
      { name: "14x11 inch", price: 1249 },
      { name: "16x12 inch", price: 1549 },
      { name: "20x16 inch", price: 2049 },
    ],
  },
  "square-wall-photo": {
    name: "Square Acrylic Wall Photo",
    description: "Modern square format for Instagram-style photos",
    basePrice: 849,
    sizes: [
      { name: "8x8 inch", price: 849 },
      { name: "10x10 inch", price: 1149 },
      { name: "12x12 inch", price: 1449 },
      { name: "16x16 inch", price: 1949 },
    ],
  },
  "square-wall-photo-dual-border": {
    name: "Square Acrylic Wall Photo Dual Border",
    description: "Square format with elegant dual border styling",
    basePrice: 1049,
    sizes: [
      { name: "8x8 inch", price: 1049 },
      { name: "10x10 inch", price: 1349 },
      { name: "12x12 inch", price: 1649 },
      { name: "16x16 inch", price: 2149 },
    ],
  },
  "collage-wall-photo": {
    name: "Collage Acrylic Wall Photo",
    description: "Multiple photos combined in artistic collage layout",
    basePrice: 1299,
    sizes: [
      { name: "12x12 inch", price: 1299 },
      { name: "16x16 inch", price: 1699 },
      { name: "20x20 inch", price: 2199 },
      { name: "24x24 inch", price: 2799 },
    ],
  },
  "couple-wall-photo": {
    name: "Couple Acrylic Wall Photo",
    description: "Romantic designs perfect for couple photography",
    basePrice: 999,
    sizes: [
      { name: "8x10 inch", price: 999 },
      { name: "11x14 inch", price: 1299 },
      { name: "12x16 inch", price: 1599 },
      { name: "16x20 inch", price: 2099 },
    ],
  },
  "baby-birth-wall-photo": {
    name: "Baby Birth Acrylic Wall Photo",
    description: "Special designs to celebrate new arrivals",
    basePrice: 799,
    sizes: [
      { name: "8x10 inch", price: 799 },
      { name: "10x12 inch", price: 1099 },
      { name: "12x14 inch", price: 1399 },
      { name: "14x16 inch", price: 1799 },
    ],
  },
}

export default function CustomizePage() {
  const params = useParams()
  const router = useRouter()
  const { addItem } = useCart()
  const fileInputRef = useRef<HTMLInputElement>(null)

  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [previewUrl, setPreviewUrl] = useState<string | null>(null)
  const [selectedSize, setSelectedSize] = useState("")

  const productId = params.productId as string
  const product = productDetails[productId as keyof typeof productDetails]

  if (!product) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <div className="max-w-2xl mx-auto py-16 px-4 text-center">
          <h1 className="text-2xl font-bold mb-4">Product Not Found</h1>
          <Button onClick={() => router.back()}>Go Back</Button>
        </div>
      </div>
    )
  }

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      setSelectedFile(file)
      const url = URL.createObjectURL(file)
      setPreviewUrl(url)
    }
  }

  const handleRemoveFile = () => {
    setSelectedFile(null)
    if (previewUrl) {
      URL.revokeObjectURL(previewUrl)
      setPreviewUrl(null)
    }
    if (fileInputRef.current) {
      fileInputRef.current.value = ""
    }
  }

  const handleAddToCart = () => {
    if (!selectedFile || !selectedSize) return

    const sizeInfo = product.sizes.find((s) => s.name === selectedSize)
    if (sizeInfo) {
      addItem({
        id: `${productId}-${selectedSize}-${Date.now()}`,
        name: product.name,
        price: sizeInfo.price,
        size: selectedSize,
        format: "Wall Photo",
        image: previewUrl || "/placeholder.svg?height=300&width=300",
      })

      router.push("/cart")
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <div className="max-w-6xl mx-auto py-16 px-4">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Customize Your {product.name}</h1>
          <p className="text-xl text-gray-600">{product.description}</p>
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          {/* Upload Section */}
          <Card>
            <CardHeader>
              <CardTitle>Upload Your Photo</CardTitle>
              <CardDescription>Choose a high-quality image for the best results</CardDescription>
            </CardHeader>
            <CardContent>
              {!selectedFile ? (
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
                  <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-600 mb-4">Drag and drop your image here, or click to browse</p>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleFileSelect}
                    className="hidden"
                    id="file-upload"
                  />
                  <Button asChild>
                    <label htmlFor="file-upload" className="cursor-pointer">
                      Choose File
                    </label>
                  </Button>
                </div>
              ) : (
                <div className="relative">
                  <div className="relative aspect-square bg-gray-100 rounded-lg overflow-hidden">
                    <Image src={previewUrl || "/placeholder.svg"} alt="Preview" fill className="object-cover" />
                  </div>
                  <Button variant="destructive" size="sm" className="absolute top-2 right-2" onClick={handleRemoveFile}>
                    <X className="w-4 h-4" />
                  </Button>
                  <p className="mt-2 text-sm text-gray-600">{selectedFile.name}</p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Customization Options */}
          <Card>
            <CardHeader>
              <CardTitle>Customize Your Print</CardTitle>
              <CardDescription>Select size and finalize your order</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <label className="text-sm font-medium">Size</label>
                <Select value={selectedSize} onValueChange={setSelectedSize}>
                  <SelectTrigger>
                    <SelectValue placeholder="Choose size" />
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

              {selectedSize && (
                <div className="p-4 bg-gray-100 rounded-lg">
                  <div className="flex justify-between items-center">
                    <span className="font-medium">Total Price:</span>
                    <span className="text-2xl font-bold">
                      ₹{product.sizes.find((s) => s.name === selectedSize)?.price}
                    </span>
                  </div>
                </div>
              )}

              <div className="space-y-4">
                <Button className="w-full" onClick={handleAddToCart} disabled={!selectedFile || !selectedSize}>
                  Add to Cart
                </Button>
                <Button variant="outline" className="w-full" onClick={() => router.back()}>
                  Back to Products
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
