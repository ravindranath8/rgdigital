"use client"

import type React from "react"

import { useState } from "react"
import { Upload, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useCart } from "@/contexts/cart-context"
import { Header } from "@/components/header"

export default function UploadPage() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [previewUrl, setPreviewUrl] = useState<string | null>(null)
  const [selectedFormat, setSelectedFormat] = useState("")
  const [selectedSize, setSelectedSize] = useState("")
  const { addItem } = useCart()

  const formats = [
    { id: "round", name: "Round", price: 599 },
    { id: "square", name: "Square", price: 649 },
    { id: "landscape", name: "Landscape", price: 699 },
    { id: "portrait", name: "Portrait", price: 699 },
    { id: "clear", name: "Clear Background", price: 899 },
  ]

  const sizes = {
    round: [
      { name: "6 inch", price: 599 },
      { name: "8 inch", price: 799 },
      { name: "10 inch", price: 999 },
      { name: "12 inch", price: 1299 },
    ],
    square: [
      { name: "6x6 inch", price: 649 },
      { name: "8x8 inch", price: 849 },
      { name: "10x10 inch", price: 1049 },
      { name: "12x12 inch", price: 1349 },
    ],
    landscape: [
      { name: "8x6 inch", price: 699 },
      { name: "10x8 inch", price: 899 },
      { name: "12x9 inch", price: 1099 },
      { name: "16x12 inch", price: 1499 },
    ],
    portrait: [
      { name: "6x8 inch", price: 699 },
      { name: "8x10 inch", price: 899 },
      { name: "9x12 inch", price: 1099 },
      { name: "12x16 inch", price: 1499 },
    ],
    clear: [
      { name: "8x8 inch", price: 899 },
      { name: "10x10 inch", price: 1199 },
      { name: "12x12 inch", price: 1499 },
      { name: "16x16 inch", price: 1999 },
    ],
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
  }

  const handleAddToCart = () => {
    if (!selectedFile || !selectedFormat || !selectedSize) return

    const format = formats.find((f) => f.id === selectedFormat)
    const sizeInfo = sizes[selectedFormat as keyof typeof sizes]?.find((s) => s.name === selectedSize)

    if (format && sizeInfo) {
      addItem({
        id: `custom-${Date.now()}`,
        name: `Custom ${format.name} Acrylic Photo`,
        price: sizeInfo.price,
        size: selectedSize,
        format: format.name,
        image: previewUrl || "/placeholder.svg?height=300&width=300",
      })

      // Reset form
      handleRemoveFile()
      setSelectedFormat("")
      setSelectedSize("")
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <div className="max-w-4xl mx-auto py-16 px-4">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Upload Your Photo</h1>
          <p className="text-xl text-gray-600">Create a custom acrylic print with your own image</p>
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          {/* Upload Section */}
          <Card>
            <CardHeader>
              <CardTitle>Upload Image</CardTitle>
              <CardDescription>Choose a high-quality image for the best results</CardDescription>
            </CardHeader>
            <CardContent>
              {!selectedFile ? (
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
                  <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-600 mb-4">Drag and drop your image here, or click to browse</p>
                  <input type="file" accept="image/*" onChange={handleFileSelect} className="hidden" id="file-upload" />
                  <Button asChild>
                    <label htmlFor="file-upload" className="cursor-pointer">
                      Choose File
                    </label>
                  </Button>
                </div>
              ) : (
                <div className="relative">
                  <img
                    src={previewUrl! || "/placeholder.svg"}
                    alt="Preview"
                    className="w-full h-64 object-cover rounded-lg"
                  />
                  <Button variant="destructive" size="sm" className="absolute top-2 right-2" onClick={handleRemoveFile}>
                    <X className="w-4 h-4" />
                  </Button>
                  <p className="mt-2 text-sm text-gray-600">{selectedFile.name}</p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Options Section */}
          <Card>
            <CardHeader>
              <CardTitle>Customize Your Print</CardTitle>
              <CardDescription>Select format and size for your acrylic photo</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <label className="text-sm font-medium">Format</label>
                <Select value={selectedFormat} onValueChange={setSelectedFormat}>
                  <SelectTrigger>
                    <SelectValue placeholder="Choose format" />
                  </SelectTrigger>
                  <SelectContent>
                    {formats.map((format) => (
                      <SelectItem key={format.id} value={format.id}>
                        {format.name} - Starting from ₹{format.price}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {selectedFormat && (
                <div className="space-y-2">
                  <label className="text-sm font-medium">Size</label>
                  <Select value={selectedSize} onValueChange={setSelectedSize}>
                    <SelectTrigger>
                      <SelectValue placeholder="Choose size" />
                    </SelectTrigger>
                    <SelectContent>
                      {sizes[selectedFormat as keyof typeof sizes]?.map((size) => (
                        <SelectItem key={size.name} value={size.name}>
                          {size.name} - ₹{size.price}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              )}

              {selectedFormat && selectedSize && (
                <div className="p-4 bg-gray-100 rounded-lg">
                  <div className="flex justify-between items-center">
                    <span className="font-medium">Total Price:</span>
                    <span className="text-2xl font-bold">
                      ₹{sizes[selectedFormat as keyof typeof sizes]?.find((s) => s.name === selectedSize)?.price}
                    </span>
                  </div>
                </div>
              )}

              <Button
                className="w-full"
                onClick={handleAddToCart}
                disabled={!selectedFile || !selectedFormat || !selectedSize}
              >
                Add to Cart
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
