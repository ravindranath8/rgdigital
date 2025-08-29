"use client"

import type React from "react"

import { useState } from "react"
import { Star, ThumbsUp, ThumbsDown } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"

interface Review {
  id: string
  user: string
  rating: number
  date: string
  title: string
  content: string
  verified: boolean
  helpful: number
  images?: string[]
}

interface ProductReviewsProps {
  productId: string
  reviews: Review[]
}

const mockReviews: Review[] = [
  {
    id: "1",
    user: "Priya S.",
    rating: 5,
    date: "2024-01-15",
    title: "Absolutely stunning quality!",
    content:
      "The acrylic print exceeded my expectations. The colors are vibrant and the clarity is amazing. Perfect for my living room wall.",
    verified: true,
    helpful: 12,
    images: ["/placeholder.svg?height=100&width=100"],
  },
  {
    id: "2",
    user: "Rajesh K.",
    rating: 5,
    date: "2024-01-12",
    title: "Fast delivery and great packaging",
    content:
      "Ordered on Monday, received on Wednesday. The packaging was excellent and the print quality is top-notch. Will definitely order again.",
    verified: true,
    helpful: 8,
  },
  {
    id: "3",
    user: "Anita M.",
    rating: 4,
    date: "2024-01-10",
    title: "Good quality, minor color difference",
    content:
      "Overall very happy with the print. There's a slight color difference from what I expected, but still looks great on the wall.",
    verified: true,
    helpful: 5,
  },
]

export function ProductReviews({ productId, reviews = mockReviews }: ProductReviewsProps) {
  const [showReviewForm, setShowReviewForm] = useState(false)
  const [newReview, setNewReview] = useState({ rating: 5, title: "", content: "" })

  const averageRating = reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length
  const ratingDistribution = [5, 4, 3, 2, 1].map((rating) => ({
    rating,
    count: reviews.filter((review) => review.rating === rating).length,
    percentage: (reviews.filter((review) => review.rating === rating).length / reviews.length) * 100,
  }))

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle review submission
    console.log("Submitting review:", newReview)
    setShowReviewForm(false)
    setNewReview({ rating: 5, title: "", content: "" })
  }

  return (
    <div className="space-y-8">
      {/* Review Summary */}
      <Card>
        <CardHeader>
          <CardTitle className="text-red-800">Customer Reviews</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-red-800 mb-2">{averageRating.toFixed(1)}</div>
              <div className="flex justify-center mb-2">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-5 h-5 ${
                      i < Math.floor(averageRating) ? "text-yellow-400 fill-current" : "text-gray-300"
                    }`}
                  />
                ))}
              </div>
              <p className="text-gray-600">Based on {reviews.length} reviews</p>
            </div>

            <div className="space-y-2">
              {ratingDistribution.map(({ rating, count, percentage }) => (
                <div key={rating} className="flex items-center gap-3">
                  <span className="text-sm w-8">{rating}★</span>
                  <div className="flex-1 bg-gray-200 rounded-full h-2">
                    <div className="bg-yellow-400 h-2 rounded-full" style={{ width: `${percentage}%` }} />
                  </div>
                  <span className="text-sm text-gray-600 w-8">{count}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 text-center">
            <Button onClick={() => setShowReviewForm(true)}>Write a Review</Button>
          </div>
        </CardContent>
      </Card>

      {/* Review Form */}
      {showReviewForm && (
        <Card>
          <CardHeader>
            <CardTitle className="text-red-800">Write Your Review</CardTitle>
            <CardDescription>Share your experience with this product</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmitReview} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Rating</label>
                <div className="flex gap-1">
                  {[1, 2, 3, 4, 5].map((rating) => (
                    <button
                      key={rating}
                      type="button"
                      onClick={() => setNewReview((prev) => ({ ...prev, rating }))}
                      className="p-1"
                    >
                      <Star
                        className={`w-6 h-6 ${
                          rating <= newReview.rating ? "text-yellow-400 fill-current" : "text-gray-300"
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Review Title</label>
                <input
                  type="text"
                  value={newReview.title}
                  onChange={(e) => setNewReview((prev) => ({ ...prev, title: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                  placeholder="Summarize your experience"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Your Review</label>
                <Textarea
                  value={newReview.content}
                  onChange={(e) => setNewReview((prev) => ({ ...prev, content: e.target.value }))}
                  placeholder="Tell others about your experience with this product"
                  rows={4}
                  required
                />
              </div>

              <div className="flex gap-3">
                <Button type="submit">Submit Review</Button>
                <Button type="button" variant="outline" onClick={() => setShowReviewForm(false)}>
                  Cancel
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      {/* Reviews List */}
      <div className="space-y-4">
        {reviews.map((review) => (
          <Card key={review.id}>
            <CardContent className="pt-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-orange-400 to-red-400 rounded-full flex items-center justify-center text-white font-bold">
                    {review.user.charAt(0)}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-medium">{review.user}</span>
                      {review.verified && (
                        <Badge variant="secondary" className="text-xs">
                          Verified Purchase
                        </Badge>
                      )}
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="flex">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`w-4 h-4 ${
                              i < review.rating ? "text-yellow-400 fill-current" : "text-gray-300"
                            }`}
                          />
                        ))}
                      </div>
                      <span className="text-sm text-gray-600">{new Date(review.date).toLocaleDateString()}</span>
                    </div>
                  </div>
                </div>
              </div>

              <h4 className="font-semibold text-red-800 mb-2">{review.title}</h4>
              <p className="text-gray-700 mb-4">{review.content}</p>

              {review.images && (
                <div className="flex gap-2 mb-4">
                  {review.images.map((image, index) => (
                    <div key={index} className="w-20 h-20 bg-gray-200 rounded-lg overflow-hidden">
                      <img src={image || "/placeholder.svg"} alt="Review" className="w-full h-full object-cover" />
                    </div>
                  ))}
                </div>
              )}

              <div className="flex items-center gap-4 text-sm text-gray-600">
                <button className="flex items-center gap-1 hover:text-green-600">
                  <ThumbsUp className="w-4 h-4" />
                  Helpful ({review.helpful})
                </button>
                <button className="flex items-center gap-1 hover:text-red-600">
                  <ThumbsDown className="w-4 h-4" />
                  Not helpful
                </button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
