"use client"

import { MapPin, Phone, Star, Navigation, Users } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import IndianMap from "@/components/indian-map"

export default function LocationsPage() {
  const stats = [
    { label: "Total Locations", value: "7+", icon: MapPin },
    { label: "Cities Covered", value: "6", icon: Navigation },
    { label: "Happy Customers", value: "10K+", icon: Users },
    { label: "Years of Service", value: "15+", icon: Star },
  ]

  const whyVisitUs = [
    {
      title: "Expert Consultation",
      description: "Get personalized advice from our printing experts",
      icon: "👨‍💼",
    },
    {
      title: "Quality Check",
      description: "See and feel the quality of our materials before ordering",
      icon: "✨",
    },
    {
      title: "Instant Service",
      description: "Quick turnaround for urgent printing needs",
      icon: "⚡",
    },
    {
      title: "Custom Solutions",
      description: "Tailored printing solutions for your specific requirements",
      icon: "🎨",
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-red-50 to-pink-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Our Locations</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Find us across major Indian cities. Visit our stores for personalized service, expert consultation, and to
            experience our premium quality firsthand.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
          {stats.map((stat, index) => (
            <Card key={index} className="text-center hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="w-12 h-12 bg-gradient-to-r from-orange-500 to-red-500 rounded-full flex items-center justify-center mx-auto mb-3">
                  <stat.icon className="w-6 h-6 text-white" />
                </div>
                <div className="text-2xl font-bold text-gray-900 mb-1">{stat.value}</div>
                <div className="text-sm text-gray-600">{stat.label}</div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Interactive Map */}
        <div className="mb-12">
          <IndianMap />
        </div>

        {/* Why Visit Us */}
        <div className="mb-12">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Why Visit Our Stores?</h2>
            <p className="text-lg text-gray-600">
              Experience the difference of personalized service and premium quality
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {whyVisitUs.map((item, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="text-4xl mb-4">{item.icon}</div>
                  <h3 className="font-semibold text-lg mb-2">{item.title}</h3>
                  <p className="text-sm text-gray-600">{item.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <Card className="bg-gradient-to-r from-orange-500 to-red-500 text-white">
          <CardContent className="p-8 text-center">
            <h2 className="text-2xl font-bold mb-4">Ready to Visit Us?</h2>
            <p className="text-lg mb-6 opacity-90">
              Find your nearest location and experience our premium printing services
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary" className="bg-white text-orange-600 hover:bg-gray-100">
                <Phone className="w-5 h-5 mr-2" />
                Call Us Now
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-orange-600 bg-transparent"
              >
                <Navigation className="w-5 h-5 mr-2" />
                Get Directions
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
