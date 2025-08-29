"use client"

import type React from "react"

import { useState, useEffect, Suspense } from "react"
import { useSearchParams } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import { Search, Filter, SortAsc, Grid, List } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { EnhancedHeader } from "@/components/enhanced-header"
import { EnhancedFooter } from "@/components/enhanced-footer"
import { Breadcrumb } from "@/components/breadcrumb"
import { ComponentLoader } from "@/components/loading-spinner"

const mockProducts = [
  {
    id: "1",
    name: "Round Acrylic Photo",
    price: 599,
    image: "/placeholder.svg?height=300&width=300",
    description: "Perfect circular acrylic print for modern displays",
    category: "round",
    rating: 4.8,
    reviews: 124,
  },
  {
    id: "2",
    name: "Square Acrylic Photo",
    price: 649,
    image: "/placeholder.svg?height=300&width=300",
    description: "Classic square format for balanced compositions",
    category: "square",
    rating: 4.9,
    reviews: 89,
  },
  {
    id: "3",
    name: "Landscape Acrylic Photo",
    price: 699,
    image: "/placeholder.svg?height=200&width=300",
    description: "Wide format perfect for panoramic shots",
    category: "landscape",
    rating: 4.7,
    reviews: 156,
  },
  {
    id: "4",
    name: "Portrait Acrylic Photo",
    price: 699,
    image: "/placeholder.svg?height=400&width=300",
    description: "Vertical format ideal for portraits",
    category: "portrait",
    rating: 4.8,
    reviews: 203,
  },
]

function SearchResults() {
  const searchParams = useSearchParams()
  const [searchQuery, setSearchQuery] = useState(searchParams.get("q") || "")
  const [sortBy, setSortBy] = useState("relevance")
  const [filterBy, setFilterBy] = useState("all")
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")
  const [isLoading, setIsLoading] = useState(false)
  const [results, setResults] = useState(mockProducts)

  useEffect(() => {
    const query = searchParams.get("q")
    if (query) {
      setSearchQuery(query)
      performSearch(query)
    }
  }, [searchParams])

  const performSearch = async (query: string) => {
    setIsLoading(true)
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000))

    const filtered = mockProducts.filter(
      (product) =>
        product.name.toLowerCase().includes(query.toLowerCase()) ||
        product.description.toLowerCase().includes(query.toLowerCase()),
    )

    setResults(filtered)
    setIsLoading(false)
  }

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      performSearch(searchQuery)
      window.history.pushState({}, "", `/search?q=${encodeURIComponent(searchQuery)}`)
    }
  }

  const sortedResults = [...results].sort((a, b) => {
    switch (sortBy) {
      case "price-low":
        return a.price - b.price
      case "price-high":
        return b.price - a.price
      case "rating":
        return b.rating - a.rating
      case "name":
        return a.name.localeCompare(b.name)
      default:
        return 0
    }
  })

  const filteredResults =
    filterBy === "all" ? sortedResults : sortedResults.filter((product) => product.category === filterBy)

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 via-orange-50 to-red-50">
      <EnhancedHeader />

      <div className="max-w-7xl mx-auto px-4 py-8">
        <Breadcrumb
          items={[{ label: "Search", href: "/search" }, { label: searchQuery || "Results" }]}
          className="mb-6"
        />

        {/* Search Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-red-800 mb-4">
            {searchQuery ? `Search results for "${searchQuery}"` : "Search Products"}
          </h1>

          <form onSubmit={handleSearch} className="flex gap-4 mb-6">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <Input
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search for acrylic photos, wall prints..."
                className="pl-10 h-12 text-lg"
              />
            </div>
            <Button type="submit" size="lg" className="px-8">
              Search
            </Button>
          </form>

          {/* Filters and Sort */}
          <div className="flex flex-wrap items-center justify-between gap-4 p-4 bg-white rounded-xl shadow-sm">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <Filter className="w-4 h-4 text-gray-600" />
                <Select value={filterBy} onValueChange={setFilterBy}>
                  <SelectTrigger className="w-40">
                    <SelectValue placeholder="Filter by" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Categories</SelectItem>
                    <SelectItem value="round">Round</SelectItem>
                    <SelectItem value="square">Square</SelectItem>
                    <SelectItem value="landscape">Landscape</SelectItem>
                    <SelectItem value="portrait">Portrait</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="flex items-center gap-2">
                <SortAsc className="w-4 h-4 text-gray-600" />
                <Select value={sortBy} onValueChange={setSortBy}>
                  <SelectTrigger className="w-40">
                    <SelectValue placeholder="Sort by" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="relevance">Relevance</SelectItem>
                    <SelectItem value="price-low">Price: Low to High</SelectItem>
                    <SelectItem value="price-high">Price: High to Low</SelectItem>
                    <SelectItem value="rating">Highest Rated</SelectItem>
                    <SelectItem value="name">Name A-Z</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-600">{filteredResults.length} results</span>
              <div className="flex border rounded-lg overflow-hidden">
                <Button
                  variant={viewMode === "grid" ? "default" : "ghost"}
                  size="sm"
                  onClick={() => setViewMode("grid")}
                  className="rounded-none"
                >
                  <Grid className="w-4 h-4" />
                </Button>
                <Button
                  variant={viewMode === "list" ? "default" : "ghost"}
                  size="sm"
                  onClick={() => setViewMode("list")}
                  className="rounded-none"
                >
                  <List className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Results */}
        {isLoading ? (
          <ComponentLoader message="Searching products..." />
        ) : filteredResults.length === 0 ? (
          <div className="text-center py-16">
            <div className="w-24 h-24 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="w-12 h-12 text-gray-400" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No results found</h3>
            <p className="text-gray-600 mb-6">Try adjusting your search terms or filters</p>
            <Button asChild>
              <Link href="/shop">Browse All Products</Link>
            </Button>
          </div>
        ) : (
          <div
            className={
              viewMode === "grid" ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6" : "space-y-4"
            }
          >
            {filteredResults.map((product) => (
              <Card
                key={product.id}
                className={`hover:shadow-xl transition-all duration-300 ${viewMode === "list" ? "flex flex-row" : ""}`}
              >
                <div
                  className={`relative ${
                    viewMode === "list" ? "w-48 h-32" : "aspect-square"
                  } bg-gradient-to-br from-orange-100 to-red-100`}
                >
                  <Image
                    src={product.image || "/placeholder.svg"}
                    alt={product.name}
                    fill
                    className="object-cover rounded-t-lg"
                  />
                </div>
                <div className="flex-1">
                  <CardHeader className={viewMode === "list" ? "pb-2" : ""}>
                    <CardTitle className="text-red-800 text-lg">{product.name}</CardTitle>
                    <CardDescription className="text-orange-700">{product.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-2xl font-bold text-red-700">₹{product.price}</span>
                      <div className="flex items-center gap-1">
                        <span className="text-yellow-500">★</span>
                        <span className="text-sm text-gray-600">
                          {product.rating} ({product.reviews})
                        </span>
                      </div>
                    </div>
                    <Button asChild className="w-full">
                      <Link href={`/product/${product.id}`}>View Details</Link>
                    </Button>
                  </CardContent>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>

      <EnhancedFooter />
    </div>
  )
}

export default function SearchPage() {
  return (
    <Suspense fallback={<ComponentLoader message="Loading search..." />}>
      <SearchResults />
    </Suspense>
  )
}
