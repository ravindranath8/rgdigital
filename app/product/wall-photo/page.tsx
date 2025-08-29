"use client"

import { useState } from "react"
import { Heart, ShoppingCart, Star, Filter, Grid, List, ArrowLeft, Share2, Eye } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Separator } from "@/components/ui/separator"
import Link from "next/link"
import { useCart } from "@/contexts/cart-context"
import { useAuth } from "@/contexts/auth-context"

interface WallPhotoProduct {
  id: string
  name: string
  category: string
  price: number
  originalPrice?: number
  rating: number
  reviews: number
  image: string
  sizes: string[]
  materials: string[]
  features: string[]
  description: string
  isPopular?: boolean
  isNew?: boolean
}

const wallPhotoProducts: WallPhotoProduct[] = [
  // Landscape Photos
  {
    id: "landscape-1",
    name: "Premium Mountain Landscape",
    category: "landscape",
    price: 1299,
    originalPrice: 1599,
    rating: 4.8,
    reviews: 156,
    image: "/images/landscape-mountain.jpg",
    sizes: ["12x8 inch", "16x12 inch", "20x16 inch", "24x18 inch", "30x20 inch"],
    materials: ["Acrylic", "Canvas", "Metal", "Wood"],
    features: ["HD Print Quality", "UV Resistant", "Scratch Resistant", "Easy Mounting"],
    description:
      "Transform your space with stunning mountain landscape photography printed on premium acrylic material.",
    isPopular: true,
  },
  {
    id: "landscape-2",
    name: "Forest Nature Canvas",
    category: "landscape",
    price: 899,
    rating: 4.6,
    reviews: 89,
    image: "/images/landscape-forest.jpg",
    sizes: ["12x8 inch", "16x12 inch", "20x16 inch", "24x18 inch"],
    materials: ["Canvas", "Acrylic"],
    features: ["Eco-Friendly Inks", "Gallery Wrapped", "Ready to Hang"],
    description: "Bring nature indoors with this beautiful forest landscape canvas print.",
  },
  {
    id: "landscape-3",
    name: "Golden Sunset Metal Print",
    category: "landscape",
    price: 1599,
    rating: 4.9,
    reviews: 203,
    image: "/images/landscape-sunset.jpg",
    sizes: ["16x12 inch", "20x16 inch", "24x18 inch", "30x20 inch"],
    materials: ["Metal", "Acrylic"],
    features: ["Vibrant Colors", "Waterproof", "Modern Look", "Floating Mount"],
    description: "Capture the magic of golden hour with this stunning metal print.",
    isNew: true,
  },
  {
    id: "landscape-4",
    name: "Ocean Waves Seascape",
    category: "landscape",
    price: 1099,
    originalPrice: 1299,
    rating: 4.7,
    reviews: 134,
    image: "/images/landscape-ocean.jpg",
    sizes: ["16x12 inch", "20x16 inch", "24x18 inch", "30x20 inch"],
    materials: ["Canvas", "Acrylic", "Metal"],
    features: ["Calming Blue Tones", "High Resolution", "Fade Resistant"],
    description: "Peaceful ocean waves to bring tranquility to your living space.",
    isPopular: true,
  },
  {
    id: "landscape-5",
    name: "Desert Dunes Minimalist",
    category: "landscape",
    price: 1199,
    rating: 4.5,
    reviews: 78,
    image: "/images/landscape-desert.jpg",
    sizes: ["12x8 inch", "16x12 inch", "20x16 inch", "24x18 inch"],
    materials: ["Canvas", "Wood", "Metal"],
    features: ["Warm Earth Tones", "Textured Finish", "Minimalist Design"],
    description: "Minimalist desert landscape with warm, earthy tones.",
  },

  // Square Photos
  {
    id: "square-1",
    name: "Modern Square Acrylic Art",
    category: "square",
    price: 999,
    originalPrice: 1199,
    rating: 4.7,
    reviews: 124,
    image: "/images/square-modern.jpg",
    sizes: ["8x8 inch", "12x12 inch", "16x16 inch", "20x20 inch", "24x24 inch"],
    materials: ["Acrylic", "Canvas", "Metal"],
    features: ["Perfect Square Format", "Contemporary Design", "Multiple Sizes"],
    description: "Perfect square format for modern interior design and Instagram-style displays.",
    isPopular: true,
  },
  {
    id: "square-2",
    name: "Minimalist Square Canvas",
    category: "square",
    price: 799,
    rating: 4.5,
    reviews: 67,
    image: "/images/square-minimalist.jpg",
    sizes: ["8x8 inch", "12x12 inch", "16x16 inch", "20x20 inch"],
    materials: ["Canvas", "Wood"],
    features: ["Clean Design", "Neutral Colors", "Versatile Placement"],
    description: "Clean and minimalist design perfect for any modern space.",
  },
  {
    id: "square-3",
    name: "Geometric Square Metal Art",
    category: "square",
    price: 1399,
    rating: 4.8,
    reviews: 91,
    image: "/images/square-geometric.jpg",
    sizes: ["12x12 inch", "16x16 inch", "20x20 inch", "24x24 inch"],
    materials: ["Metal", "Acrylic"],
    features: ["Geometric Patterns", "Metallic Finish", "Contemporary Style"],
    description: "Bold geometric patterns on premium metal for a contemporary look.",
    isNew: true,
  },
  {
    id: "square-4",
    name: "Abstract Square Canvas",
    category: "square",
    price: 899,
    originalPrice: 1099,
    rating: 4.6,
    reviews: 112,
    image: "/images/square-abstract.jpg",
    sizes: ["10x10 inch", "12x12 inch", "16x16 inch", "20x20 inch"],
    materials: ["Canvas", "Acrylic"],
    features: ["Bold Colors", "Abstract Design", "Gallery Quality"],
    description: "Vibrant abstract art in perfect square format.",
    isPopular: true,
  },
  {
    id: "square-5",
    name: "Botanical Square Print",
    category: "square",
    price: 699,
    rating: 4.4,
    reviews: 89,
    image: "/images/square-botanical.jpg",
    sizes: ["8x8 inch", "12x12 inch", "16x16 inch"],
    materials: ["Canvas", "Wood"],
    features: ["Natural Theme", "Green Tones", "Eco-Friendly"],
    description: "Beautiful botanical prints in square format for nature lovers.",
  },

  // Collage Photos
  {
    id: "collage-1",
    name: "Family Memory Collage",
    category: "collage",
    price: 1599,
    originalPrice: 1899,
    rating: 4.9,
    reviews: 234,
    image: "/images/collage-family.jpg",
    sizes: ["16x12 inch", "20x16 inch", "24x18 inch", "30x20 inch"],
    materials: ["Acrylic", "Canvas", "Wood"],
    features: ["Multiple Photos", "Custom Layout", "Professional Design", "High Resolution"],
    description: "Create a beautiful collage of your favorite family memories in one stunning piece.",
    isPopular: true,
  },
  {
    id: "collage-2",
    name: "Travel Adventure Collage",
    category: "collage",
    price: 1299,
    rating: 4.7,
    reviews: 156,
    image: "/images/collage-travel.jpg",
    sizes: ["16x12 inch", "20x16 inch", "24x18 inch"],
    materials: ["Canvas", "Acrylic"],
    features: ["Travel Theme", "Map Background", "Multiple Layouts"],
    description: "Showcase your travel adventures with a professionally designed photo collage.",
  },
  {
    id: "collage-3",
    name: "Wedding Moments Collage",
    category: "collage",
    price: 1799,
    rating: 4.8,
    reviews: 189,
    image: "/images/collage-wedding.jpg",
    sizes: ["20x16 inch", "24x18 inch", "30x20 inch", "36x24 inch"],
    materials: ["Acrylic", "Canvas", "Metal"],
    features: ["Romantic Design", "Gold Accents", "Premium Quality", "Custom Text"],
    description: "Preserve your special wedding moments in an elegant collage design.",
    isNew: true,
  },
  {
    id: "collage-4",
    name: "Pet Memories Collage",
    category: "collage",
    price: 1199,
    originalPrice: 1399,
    rating: 4.8,
    reviews: 167,
    image: "/images/collage-pet.jpg",
    sizes: ["12x12 inch", "16x12 inch", "20x16 inch", "24x18 inch"],
    materials: ["Canvas", "Acrylic", "Wood"],
    features: ["Pet Theme", "Playful Design", "Multiple Photos", "Custom Names"],
    description: "Celebrate your furry friends with a delightful pet photo collage.",
    isPopular: true,
  },
  {
    id: "collage-5",
    name: "Graduation Milestone Collage",
    category: "collage",
    price: 1399,
    rating: 4.6,
    reviews: 98,
    image: "/images/collage-graduation.jpg",
    sizes: ["16x12 inch", "20x16 inch", "24x18 inch"],
    materials: ["Acrylic", "Canvas"],
    features: ["Academic Theme", "Achievement Focus", "Custom Text", "Professional Layout"],
    description: "Commemorate academic achievements with this graduation milestone collage.",
  },

  // Couple Photos
  {
    id: "couple-1",
    name: "Romantic Couple Portrait",
    category: "couple",
    price: 1199,
    originalPrice: 1399,
    rating: 4.8,
    reviews: 167,
    image: "/images/couple-romantic.jpg",
    sizes: ["12x8 inch", "16x12 inch", "20x16 inch", "24x18 inch"],
    materials: ["Acrylic", "Canvas", "Metal"],
    features: ["Romantic Theme", "Soft Lighting", "Professional Editing", "Heart Frame Option"],
    description: "Celebrate your love with a beautifully crafted romantic couple portrait.",
    isPopular: true,
  },
  {
    id: "couple-2",
    name: "Anniversary Special Print",
    category: "couple",
    price: 1399,
    rating: 4.9,
    reviews: 145,
    image: "/images/couple-anniversary.jpg",
    sizes: ["16x12 inch", "20x16 inch", "24x18 inch", "30x20 inch"],
    materials: ["Acrylic", "Canvas", "Wood"],
    features: ["Anniversary Theme", "Custom Date", "Elegant Design", "Gift Packaging"],
    description: "Perfect anniversary gift featuring your favorite couple photo with custom date.",
  },
  {
    id: "couple-3",
    name: "Engagement Memory Print",
    category: "couple",
    price: 999,
    rating: 4.6,
    reviews: 98,
    image: "/images/couple-engagement.jpg",
    sizes: ["12x8 inch", "16x12 inch", "20x16 inch"],
    materials: ["Canvas", "Acrylic"],
    features: ["Engagement Theme", "Ring Highlight", "Soft Colors", "Romantic Border"],
    description: "Commemorate your engagement with this beautiful memory print.",
    isNew: true,
  },
  {
    id: "couple-4",
    name: "Pre-Wedding Canvas",
    category: "couple",
    price: 1299,
    originalPrice: 1499,
    rating: 4.7,
    reviews: 123,
    image: "/images/couple-prewedding.jpg",
    sizes: ["16x12 inch", "20x16 inch", "24x18 inch"],
    materials: ["Canvas", "Acrylic", "Metal"],
    features: ["Pre-Wedding Theme", "Dreamy Effects", "Custom Text", "Premium Quality"],
    description: "Capture the excitement before your big day with this pre-wedding canvas.",
    isPopular: true,
  },
  {
    id: "couple-5",
    name: "Love Story Timeline",
    category: "couple",
    price: 1599,
    rating: 4.8,
    reviews: 134,
    image: "/images/couple-lovestory.jpg",
    sizes: ["20x16 inch", "24x18 inch", "30x20 inch"],
    materials: ["Acrylic", "Canvas"],
    features: ["Timeline Design", "Multiple Photos", "Story Text", "Romantic Layout"],
    description: "Tell your love story through a beautiful timeline of memories.",
  },

  // Baby Birth Photos
  {
    id: "baby-1",
    name: "Newborn Baby Portrait",
    category: "baby",
    price: 1099,
    originalPrice: 1299,
    rating: 4.9,
    reviews: 278,
    image: "/images/baby-newborn.jpg",
    sizes: ["8x10 inch", "12x8 inch", "16x12 inch", "20x16 inch"],
    materials: ["Acrylic", "Canvas", "Wood"],
    features: ["Soft Pastel Colors", "Baby-Safe Materials", "Gentle Lighting", "Custom Text"],
    description: "Capture your precious newborn's first moments with this tender portrait.",
    isPopular: true,
  },
  {
    id: "baby-2",
    name: "Baby Milestone Collage",
    category: "baby",
    price: 1399,
    rating: 4.8,
    reviews: 156,
    image: "/images/baby-milestone.jpg",
    sizes: ["16x12 inch", "20x16 inch", "24x18 inch"],
    materials: ["Canvas", "Acrylic"],
    features: ["Monthly Milestones", "Growth Chart", "Cute Graphics", "Personalized"],
    description: "Document your baby's first year with this adorable milestone collage.",
  },
  {
    id: "baby-3",
    name: "Birth Announcement Print",
    category: "baby",
    price: 899,
    rating: 4.7,
    reviews: 134,
    image: "/images/baby-announcement.jpg",
    sizes: ["8x10 inch", "12x8 inch", "16x12 inch"],
    materials: ["Canvas", "Wood"],
    features: ["Birth Details", "Cute Design", "Pastel Colors", "Gift Ready"],
    description: "Announce your little one's arrival with this beautiful birth print.",
    isNew: true,
  },
  {
    id: "baby-4",
    name: "Baby Hand & Footprint Art",
    category: "baby",
    price: 799,
    originalPrice: 999,
    rating: 4.8,
    reviews: 189,
    image: "/images/baby-handprint.jpg",
    sizes: ["8x10 inch", "12x8 inch", "16x12 inch"],
    materials: ["Canvas", "Wood", "Acrylic"],
    features: ["Hand & Foot Prints", "Custom Text", "Keepsake Quality", "Safe Inks"],
    description: "Preserve those tiny hands and feet forever with this keepsake art.",
    isPopular: true,
  },
  {
    id: "baby-5",
    name: "Baby Growth Chart Canvas",
    category: "baby",
    price: 1199,
    rating: 4.6,
    reviews: 112,
    image: "/images/baby-growth.jpg",
    sizes: ["12x36 inch", "16x48 inch", "20x60 inch"],
    materials: ["Canvas", "Wood"],
    features: ["Growth Tracking", "Cute Animals", "Personalized Name", "Durable"],
    description: "Track your little one's growth with this adorable personalized chart.",
  },

  // Dual Border Photos
  {
    id: "dual-1",
    name: "Classic Dual Border Print",
    category: "dual-border",
    price: 1299,
    originalPrice: 1499,
    rating: 4.7,
    reviews: 123,
    image: "/images/dual-classic.jpg",
    sizes: ["12x8 inch", "16x12 inch", "20x16 inch", "24x18 inch"],
    materials: ["Acrylic", "Canvas", "Metal"],
    features: ["Double Frame Effect", "Elegant Borders", "Premium Finish", "Multiple Colors"],
    description: "Elegant dual border design that adds sophistication to any photo.",
    isPopular: true,
  },
  {
    id: "dual-2",
    name: "Modern Dual Frame Art",
    category: "dual-border",
    price: 1499,
    rating: 4.8,
    reviews: 167,
    image: "/images/dual-modern.jpg",
    sizes: ["16x12 inch", "20x16 inch", "24x18 inch", "30x20 inch"],
    materials: ["Metal", "Acrylic"],
    features: ["Contemporary Design", "Metallic Borders", "3D Effect", "Premium Quality"],
    description: "Modern dual frame design with metallic borders for a contemporary look.",
  },
  {
    id: "dual-3",
    name: "Vintage Dual Border Canvas",
    category: "dual-border",
    price: 1199,
    rating: 4.6,
    reviews: 89,
    image: "/images/dual-vintage.jpg",
    sizes: ["12x8 inch", "16x12 inch", "20x16 inch"],
    materials: ["Canvas", "Wood"],
    features: ["Vintage Style", "Ornate Borders", "Antique Finish", "Classic Appeal"],
    description: "Vintage-inspired dual border design perfect for classic interiors.",
    isNew: true,
  },
  {
    id: "dual-4",
    name: "Gold Dual Border Luxury",
    category: "dual-border",
    price: 1699,
    originalPrice: 1999,
    rating: 4.9,
    reviews: 145,
    image: "/images/dual-gold.jpg",
    sizes: ["16x12 inch", "20x16 inch", "24x18 inch", "30x20 inch"],
    materials: ["Acrylic", "Metal"],
    features: ["Gold Finish", "Luxury Design", "Premium Materials", "Elegant Look"],
    description: "Luxurious gold dual border for your most precious memories.",
    isPopular: true,
  },
  {
    id: "dual-5",
    name: "Silver Dual Border Elite",
    category: "dual-border",
    price: 1599,
    rating: 4.7,
    reviews: 134,
    image: "/images/dual-silver.jpg",
    sizes: ["16x12 inch", "20x16 inch", "24x18 inch"],
    materials: ["Metal", "Acrylic"],
    features: ["Silver Finish", "Elite Quality", "Modern Appeal", "Durable"],
    description: "Sophisticated silver dual border with elite craftsmanship.",
  },
]

export default function WallPhotoPage() {
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [sortBy, setSortBy] = useState("popular")
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")
  const [selectedProduct, setSelectedProduct] = useState<WallPhotoProduct | null>(null)
  const { addItem } = useCart()
  const { user } = useAuth()

  const categories = [
    { id: "all", name: "All Photos", count: wallPhotoProducts.length },
    { id: "landscape", name: "Landscape", count: wallPhotoProducts.filter((p) => p.category === "landscape").length },
    { id: "square", name: "Square", count: wallPhotoProducts.filter((p) => p.category === "square").length },
    { id: "collage", name: "Collage", count: wallPhotoProducts.filter((p) => p.category === "collage").length },
    { id: "couple", name: "Couple", count: wallPhotoProducts.filter((p) => p.category === "couple").length },
    { id: "baby", name: "Baby Birth", count: wallPhotoProducts.filter((p) => p.category === "baby").length },
    {
      id: "dual-border",
      name: "Dual Border",
      count: wallPhotoProducts.filter((p) => p.category === "dual-border").length,
    },
  ]

  const filteredProducts = wallPhotoProducts
    .filter((product) => selectedCategory === "all" || product.category === selectedCategory)
    .sort((a, b) => {
      switch (sortBy) {
        case "price-low":
          return a.price - b.price
        case "price-high":
          return b.price - a.price
        case "rating":
          return b.rating - a.rating
        case "popular":
        default:
          return (b.isPopular ? 1 : 0) - (a.isPopular ? 1 : 0)
      }
    })

  const handleAddToCart = (product: WallPhotoProduct) => {
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      size: product.sizes[0],
      format: product.materials[0],
    })
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-red-50 to-pink-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <Link href="/">
                <Button variant="ghost" size="sm">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back to Home
                </Button>
              </Link>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Wall Photo Prints</h1>
                <p className="text-sm text-gray-600">Transform your memories into stunning wall art</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Button variant="outline" size="sm">
                <Share2 className="w-4 h-4 mr-2" />
                Share
              </Button>
              <div className="flex items-center gap-1">
                <Button
                  variant={viewMode === "grid" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setViewMode("grid")}
                >
                  <Grid className="w-4 h-4" />
                </Button>
                <Button
                  variant={viewMode === "list" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setViewMode("list")}
                >
                  <List className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Premium Wall Photo Prints</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Choose from our extensive collection of wall photo formats - from stunning landscapes to precious baby
            moments, romantic couple portraits to creative collages. Each print is crafted with premium materials for
            lasting beauty.
          </p>
        </div>

        {/* Category Tabs */}
        <Tabs value={selectedCategory} onValueChange={setSelectedCategory} className="mb-8">
          <TabsList className="grid w-full grid-cols-3 lg:grid-cols-7 h-auto p-1 bg-white shadow-sm">
            {categories.map((category) => (
              <TabsTrigger
                key={category.id}
                value={category.id}
                className="flex flex-col items-center gap-1 py-3 px-2 data-[state=active]:bg-gradient-to-r data-[state=active]:from-orange-500 data-[state=active]:to-red-500 data-[state=active]:text-white"
              >
                <span className="font-medium text-sm">{category.name}</span>
                <Badge variant="secondary" className="text-xs">
                  {category.count}
                </Badge>
              </TabsTrigger>
            ))}
          </TabsList>

          {/* Filters and Sort */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mt-6 mb-6">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <Filter className="w-4 h-4 text-gray-600" />
                <span className="text-sm font-medium text-gray-700">{filteredProducts.length} products found</span>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="popular">Most Popular</SelectItem>
                  <SelectItem value="price-low">Price: Low to High</SelectItem>
                  <SelectItem value="price-high">Price: High to Low</SelectItem>
                  <SelectItem value="rating">Highest Rated</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Product Grid/List */}
          {categories.map((category) => (
            <TabsContent key={category.id} value={category.id} className="mt-0">
              <div
                className={
                  viewMode === "grid"
                    ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
                    : "space-y-4"
                }
              >
                {filteredProducts.map((product) => (
                  <Card
                    key={product.id}
                    className={`group hover:shadow-xl transition-all duration-300 border-2 border-gray-100 hover:border-orange-200 ${
                      viewMode === "list" ? "flex flex-row" : ""
                    }`}
                  >
                    <div className={`relative overflow-hidden ${viewMode === "list" ? "w-48 flex-shrink-0" : ""}`}>
                      <div className="absolute top-3 left-3 z-10 flex flex-col gap-2">
                        {product.isNew && <Badge className="bg-green-500 hover:bg-green-600 text-white">New</Badge>}
                        {product.isPopular && (
                          <Badge className="bg-orange-500 hover:bg-orange-600 text-white">Popular</Badge>
                        )}
                        {product.originalPrice && (
                          <Badge variant="destructive">
                            {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}% OFF
                          </Badge>
                        )}
                      </div>
                      <div className="absolute top-3 right-3 z-10">
                        <Button
                          variant="ghost"
                          size="sm"
                          className="bg-white/80 hover:bg-white text-gray-700 hover:text-red-500"
                        >
                          <Heart className="w-4 h-4" />
                        </Button>
                      </div>
                      <img
                        src={product.image || "/placeholder.svg"}
                        alt={product.name}
                        className={`w-full object-cover group-hover:scale-105 transition-transform duration-300 ${
                          viewMode === "list" ? "h-full" : "h-64"
                        }`}
                      />
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 flex items-center justify-center">
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button
                              variant="secondary"
                              size="sm"
                              className="opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                              onClick={() => setSelectedProduct(product)}
                            >
                              <Eye className="w-4 h-4 mr-2" />
                              Quick View
                            </Button>
                          </DialogTrigger>
                        </Dialog>
                      </div>
                    </div>

                    <CardContent className={`p-4 ${viewMode === "list" ? "flex-1" : ""}`}>
                      <div className="flex items-start justify-between mb-2">
                        <h3 className="font-semibold text-gray-900 group-hover:text-orange-600 transition-colors line-clamp-2">
                          {product.name}
                        </h3>
                      </div>

                      <div className="flex items-center gap-2 mb-2">
                        <div className="flex items-center">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={`w-4 h-4 ${
                                i < Math.floor(product.rating) ? "text-yellow-400 fill-current" : "text-gray-300"
                              }`}
                            />
                          ))}
                        </div>
                        <span className="text-sm text-gray-600">
                          {product.rating} ({product.reviews} reviews)
                        </span>
                      </div>

                      <p className="text-sm text-gray-600 mb-3 line-clamp-2">{product.description}</p>

                      <div className="flex flex-wrap gap-1 mb-3">
                        {product.features.slice(0, 2).map((feature) => (
                          <Badge key={feature} variant="outline" className="text-xs">
                            {feature}
                          </Badge>
                        ))}
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className="text-2xl font-bold text-gray-900">₹{product.price.toLocaleString()}</span>
                          {product.originalPrice && (
                            <span className="text-sm text-gray-500 line-through">
                              ₹{product.originalPrice.toLocaleString()}
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="flex gap-2 mt-4">
                        <Button
                          onClick={() => handleAddToCart(product)}
                          className="flex-1 bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600"
                        >
                          <ShoppingCart className="w-4 h-4 mr-2" />
                          Add to Cart
                        </Button>
                        <Link href={`/customize/${product.id}`}>
                          <Button variant="outline" className="hover:bg-orange-50 bg-transparent">
                            Customize
                          </Button>
                        </Link>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
          ))}
        </Tabs>

        {/* Quick View Dialog */}
        {selectedProduct && (
          <Dialog open={!!selectedProduct} onOpenChange={() => setSelectedProduct(null)}>
            <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle className="text-2xl">{selectedProduct.name}</DialogTitle>
              </DialogHeader>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <img
                    src={selectedProduct.image || "/placeholder.svg"}
                    alt={selectedProduct.name}
                    className="w-full h-80 object-cover rounded-lg"
                  />
                  <div className="grid grid-cols-4 gap-2">
                    {[1, 2, 3, 4].map((i) => (
                      <img
                        key={i}
                        src={selectedProduct.image || "/placeholder.svg"}
                        alt={`${selectedProduct.name} view ${i}`}
                        className="w-full h-20 object-cover rounded border-2 border-gray-200 hover:border-orange-400 cursor-pointer"
                      />
                    ))}
                  </div>
                </div>

                <div className="space-y-6">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <div className="flex items-center">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`w-4 h-4 ${
                              i < Math.floor(selectedProduct.rating) ? "text-yellow-400 fill-current" : "text-gray-300"
                            }`}
                          />
                        ))}
                      </div>
                      <span className="text-sm text-gray-600">
                        {selectedProduct.rating} ({selectedProduct.reviews} reviews)
                      </span>
                    </div>

                    <div className="flex items-center gap-3 mb-4">
                      <span className="text-3xl font-bold text-gray-900">
                        ₹{selectedProduct.price.toLocaleString()}
                      </span>
                      {selectedProduct.originalPrice && (
                        <span className="text-xl text-gray-500 line-through">
                          ₹{selectedProduct.originalPrice.toLocaleString()}
                        </span>
                      )}
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold mb-2">Description</h4>
                    <p className="text-gray-600">{selectedProduct.description}</p>
                  </div>

                  <div>
                    <h4 className="font-semibold mb-2">Available Sizes</h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedProduct.sizes.map((size) => (
                        <Badge key={size} variant="outline" className="cursor-pointer hover:bg-orange-50">
                          {size}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold mb-2">Materials</h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedProduct.materials.map((material) => (
                        <Badge key={material} variant="outline" className="cursor-pointer hover:bg-orange-50">
                          {material}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold mb-2">Features</h4>
                    <ul className="space-y-1">
                      {selectedProduct.features.map((feature) => (
                        <li key={feature} className="text-sm text-gray-600 flex items-center gap-2">
                          <div className="w-1.5 h-1.5 bg-orange-500 rounded-full"></div>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Separator />

                  <div className="flex gap-3">
                    <Button
                      onClick={() => handleAddToCart(selectedProduct)}
                      className="flex-1 bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600"
                    >
                      <ShoppingCart className="w-4 h-4 mr-2" />
                      Add to Cart
                    </Button>
                    <Link href={`/customize/${selectedProduct.id}`}>
                      <Button variant="outline" className="hover:bg-orange-50 bg-transparent">
                        Customize Now
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        )}
      </div>
    </div>
  )
}
