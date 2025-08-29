"use client"

import type React from "react"

import { useState } from "react"
import { Search, Package, Truck, CheckCircle, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { EnhancedHeader } from "@/components/enhanced-header"
import { EnhancedFooter } from "@/components/enhanced-footer"
import { Breadcrumb } from "@/components/breadcrumb"
import { ComponentLoader } from "@/components/loading-spinner"

const mockOrderData = {
  OMGS123456789: {
    id: "OMGS123456789",
    status: "in_transit",
    orderDate: "2024-01-15",
    estimatedDelivery: "2024-01-22",
    items: [{ name: "Round Acrylic Photo", size: "8 inch", quantity: 1, image: "/placeholder.svg?height=80&width=80" }],
    total: 1299,
    shippingAddress: {
      name: "John Doe",
      address: "123 Main Street, Apartment 4B",
      city: "Mumbai",
      state: "Maharashtra",
      pincode: "400001",
    },
    trackingSteps: [
      {
        status: "Order Placed",
        date: "2024-01-15 10:30 AM",
        completed: true,
        description: "Your order has been confirmed",
      },
      {
        status: "Processing",
        date: "2024-01-16 02:15 PM",
        completed: true,
        description: "Your acrylic photo is being printed",
      },
      {
        status: "Quality Check",
        date: "2024-01-17 11:45 AM",
        completed: true,
        description: "Quality inspection completed",
      },
      {
        status: "Shipped",
        date: "2024-01-18 09:20 AM",
        completed: true,
        description: "Package dispatched from Mumbai facility",
      },
      {
        status: "In Transit",
        date: "2024-01-19 03:30 PM",
        completed: true,
        description: "Package is on the way to your location",
        current: true,
      },
      { status: "Out for Delivery", date: "", completed: false, description: "Package will be delivered today" },
      { status: "Delivered", date: "", completed: false, description: "Package delivered successfully" },
    ],
    carrier: "Blue Dart",
    trackingNumber: "BD123456789IN",
  },
}

export default function TrackOrderPage() {
  const [orderNumber, setOrderNumber] = useState("")
  const [orderData, setOrderData] = useState<any>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")

  const handleTrackOrder = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!orderNumber.trim()) return

    setIsLoading(true)
    setError("")

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500))

    const data = mockOrderData[orderNumber as keyof typeof mockOrderData]
    if (data) {
      setOrderData(data)
    } else {
      setError("Order not found. Please check your order number and try again.")
    }

    setIsLoading(false)
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "processing":
        return "bg-yellow-100 text-yellow-800"
      case "shipped":
        return "bg-blue-100 text-blue-800"
      case "in_transit":
        return "bg-purple-100 text-purple-800"
      case "delivered":
        return "bg-green-100 text-green-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "processing":
        return <Clock className="w-4 h-4" />
      case "shipped":
        return <Package className="w-4 h-4" />
      case "in_transit":
        return <Truck className="w-4 h-4" />
      case "delivered":
        return <CheckCircle className="w-4 h-4" />
      default:
        return <Package className="w-4 h-4" />
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 via-orange-50 to-red-50">
      <EnhancedHeader />

      <div className="max-w-4xl mx-auto px-4 py-8">
        <Breadcrumb items={[{ label: "Track Order" }]} className="mb-6" />

        {/* Header */}
        <div className="text-center mb-12">
          <div className="w-16 h-16 bg-gradient-to-br from-orange-400 to-red-400 rounded-full flex items-center justify-center mx-auto mb-4">
            <Package className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-4xl font-bold text-red-800 mb-4">Track Your Order</h1>
          <p className="text-xl text-orange-700">Enter your order number to get real-time updates</p>
        </div>

        {/* Track Order Form */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="text-center text-red-800">Enter Order Details</CardTitle>
            <CardDescription className="text-center">
              You can find your order number in the confirmation email
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleTrackOrder} className="space-y-4">
              <div className="flex gap-4">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <Input
                    value={orderNumber}
                    onChange={(e) => setOrderNumber(e.target.value)}
                    placeholder="Enter order number (e.g., OMGS123456789)"
                    className="pl-10 h-12"
                  />
                </div>
                <Button type="submit" size="lg" disabled={isLoading}>
                  {isLoading ? "Tracking..." : "Track Order"}
                </Button>
              </div>
              {error && <p className="text-red-600 text-sm text-center">{error}</p>}
            </form>
          </CardContent>
        </Card>

        {/* Loading State */}
        {isLoading && <ComponentLoader message="Tracking your order..." />}

        {/* Order Results */}
        {orderData && (
          <div className="space-y-6">
            {/* Order Summary */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-red-800">Order #{orderData.id}</CardTitle>
                    <CardDescription>Placed on {new Date(orderData.orderDate).toLocaleDateString()}</CardDescription>
                  </div>
                  <Badge className={`${getStatusColor(orderData.status)} flex items-center gap-1`}>
                    {getStatusIcon(orderData.status)}
                    {orderData.status.replace("_", " ").toUpperCase()}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-semibold text-red-800 mb-2">Order Items</h4>
                    {orderData.items.map((item: any, index: number) => (
                      <div key={index} className="flex items-center gap-3 p-3 bg-orange-50 rounded-lg">
                        <div className="w-12 h-12 bg-orange-200 rounded"></div>
                        <div>
                          <p className="font-medium text-red-800">{item.name}</p>
                          <p className="text-sm text-orange-600">
                            {item.size} × {item.quantity}
                          </p>
                        </div>
                      </div>
                    ))}
                    <div className="mt-3 text-right">
                      <span className="text-lg font-bold text-red-700">Total: ₹{orderData.total}</span>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold text-red-800 mb-2">Shipping Address</h4>
                    <div className="p-3 bg-orange-50 rounded-lg">
                      <p className="font-medium">{orderData.shippingAddress.name}</p>
                      <p className="text-sm text-gray-600">{orderData.shippingAddress.address}</p>
                      <p className="text-sm text-gray-600">
                        {orderData.shippingAddress.city}, {orderData.shippingAddress.state}{" "}
                        {orderData.shippingAddress.pincode}
                      </p>
                    </div>

                    <div className="mt-4">
                      <h4 className="font-semibold text-red-800 mb-2">Shipping Details</h4>
                      <div className="text-sm space-y-1">
                        <p>
                          <span className="font-medium">Carrier:</span> {orderData.carrier}
                        </p>
                        <p>
                          <span className="font-medium">Tracking #:</span> {orderData.trackingNumber}
                        </p>
                        <p>
                          <span className="font-medium">Est. Delivery:</span>{" "}
                          {new Date(orderData.estimatedDelivery).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Tracking Timeline */}
            <Card>
              <CardHeader>
                <CardTitle className="text-red-800">Order Timeline</CardTitle>
                <CardDescription>Track your order progress</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {orderData.trackingSteps.map((step: any, index: number) => (
                    <div key={index} className="flex items-start gap-4">
                      <div
                        className={`w-8 h-8 rounded-full flex items-center justify-center ${
                          step.completed
                            ? step.current
                              ? "bg-orange-500 text-white"
                              : "bg-green-500 text-white"
                            : "bg-gray-200 text-gray-400"
                        }`}
                      >
                        {step.completed ? (
                          step.current ? (
                            <Truck className="w-4 h-4" />
                          ) : (
                            <CheckCircle className="w-4 h-4" />
                          )
                        ) : (
                          <Clock className="w-4 h-4" />
                        )}
                      </div>

                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <h4 className={`font-medium ${step.completed ? "text-red-800" : "text-gray-500"}`}>
                            {step.status}
                          </h4>
                          {step.date && <span className="text-sm text-gray-500">{step.date}</span>}
                        </div>
                        <p className={`text-sm ${step.completed ? "text-orange-700" : "text-gray-400"}`}>
                          {step.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Actions */}
            <div className="flex gap-4 justify-center">
              <Button
                variant="outline"
                onClick={() => {
                  setOrderData(null)
                  setOrderNumber("")
                }}
              >
                Track Another Order
              </Button>
              <Button asChild>
                <a href={`mailto:support@rgdigital.in?subject=Order ${orderData.id} Inquiry`}>Contact Support</a>
              </Button>
            </div>
          </div>
        )}

        {/* Help Section */}
        {!orderData && !isLoading && (
          <Card className="bg-gradient-to-br from-orange-100 to-yellow-100 border-orange-200">
            <CardHeader>
              <CardTitle className="text-red-800">Need Help?</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-semibold text-red-800 mb-2">Can't find your order number?</h4>
                  <p className="text-sm text-orange-700 mb-2">
                    Check your email for the order confirmation. The order number starts with "OMGS".
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold text-red-800 mb-2">Still having trouble?</h4>
                  <p className="text-sm text-orange-700 mb-2">
                    Contact our support team with your email address or phone number.
                  </p>
                </div>
              </div>
              <div className="flex gap-4 justify-center">
                <Button asChild variant="outline">
                  <a href="/contact">Contact Support</a>
                </Button>
                <Button asChild variant="outline">
                  <a href="tel:+919876543210">Call: +91 98765 43210</a>
                </Button>
              </div>
            </CardContent>
          </Card>
        )}
      </div>

      <EnhancedFooter />
    </div>
  )
}
