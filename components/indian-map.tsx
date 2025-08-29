"use client"

import { useState } from "react"
import { MapPin, Phone, Mail, Clock, Star, Navigation } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

interface Location {
  id: string
  name: string
  type: "head-office" | "branch" | "service-center"
  address: string
  city: string
  state: string
  pincode: string
  phone: string
  email: string
  hours: string
  services: string[]
  rating: number
  reviews: number
  coordinates: { x: number; y: number }
}

const locations: Location[] = [
  {
    id: "head-office",
    name: "Head Office",
    type: "head-office",
    address: "Plot No. 45, Sector 18",
    city: "Vashi, Navi Mumbai",
    state: "Maharashtra",
    pincode: "400703",
    phone: "+91 98765 43210",
    email: "info@rgdigital.com",
    hours: "Mon-Sat: 9:00 AM - 7:00 PM",
    services: ["Photo Printing", "Canvas Prints", "Custom Frames", "Digital Services"],
    rating: 4.8,
    reviews: 245,
    coordinates: { x: 72, y: 65 },
  },
  {
    id: "delhi-branch",
    name: "Delhi Branch",
    type: "branch",
    address: "Shop No. 12, Connaught Place",
    city: "New Delhi",
    state: "Delhi",
    pincode: "110001",
    phone: "+91 98765 43211",
    email: "delhi@rgdigital.com",
    hours: "Mon-Sat: 10:00 AM - 8:00 PM",
    services: ["Photo Printing", "Canvas Prints", "Wedding Albums"],
    rating: 4.6,
    reviews: 189,
    coordinates: { x: 77, y: 28 },
  },
  {
    id: "bangalore-branch",
    name: "Bangalore Branch",
    type: "branch",
    address: "MG Road, Brigade Road Junction",
    city: "Bangalore",
    state: "Karnataka",
    pincode: "560001",
    phone: "+91 98765 43212",
    email: "bangalore@rgdigital.com",
    hours: "Mon-Sat: 9:30 AM - 8:30 PM",
    services: ["Photo Printing", "Metal Prints", "Corporate Services"],
    rating: 4.7,
    reviews: 156,
    coordinates: { x: 77.5, y: 75 },
  },
  {
    id: "chennai-branch",
    name: "Chennai Branch",
    type: "branch",
    address: "T. Nagar, Pondy Bazaar",
    city: "Chennai",
    state: "Tamil Nadu",
    pincode: "600017",
    phone: "+91 98765 43213",
    email: "chennai@rgdigital.com",
    hours: "Mon-Sat: 9:00 AM - 8:00 PM",
    services: ["Photo Printing", "Canvas Prints", "Event Photography"],
    rating: 4.5,
    reviews: 134,
    coordinates: { x: 80, y: 80 },
  },
  {
    id: "hyderabad-branch",
    name: "Hyderabad Branch",
    type: "branch",
    address: "Banjara Hills, Road No. 12",
    city: "Hyderabad",
    state: "Telangana",
    pincode: "500034",
    phone: "+91 98765 43214",
    email: "hyderabad@rgdigital.com",
    hours: "Mon-Sat: 10:00 AM - 7:30 PM",
    services: ["Photo Printing", "Acrylic Prints", "Custom Gifts"],
    rating: 4.6,
    reviews: 167,
    coordinates: { x: 78.5, y: 72 },
  },
  {
    id: "pune-branch",
    name: "Pune Branch",
    type: "branch",
    address: "FC Road, Near Fergusson College",
    city: "Pune",
    state: "Maharashtra",
    pincode: "411004",
    phone: "+91 98765 43215",
    email: "pune@rgdigital.com",
    hours: "Mon-Sat: 9:00 AM - 7:00 PM",
    services: ["Photo Printing", "Canvas Prints", "Student Discounts"],
    rating: 4.4,
    reviews: 123,
    coordinates: { x: 73.8, y: 68 },
  },
  {
    id: "kolkata-service",
    name: "Kolkata Service Center",
    type: "service-center",
    address: "Park Street, Near Metro Station",
    city: "Kolkata",
    state: "West Bengal",
    pincode: "700016",
    phone: "+91 98765 43216",
    email: "kolkata@rgdigital.com",
    hours: "Mon-Fri: 10:00 AM - 6:00 PM",
    services: ["Customer Support", "Order Pickup", "Consultations"],
    rating: 4.3,
    reviews: 89,
    coordinates: { x: 88.3, y: 50 },
  },
]

export default function IndianMap() {
  const [selectedLocation, setSelectedLocation] = useState<Location | null>(locations[0])

  const getMarkerColor = (type: Location["type"]) => {
    switch (type) {
      case "head-office":
        return "#ef4444" // red
      case "branch":
        return "#3b82f6" // blue
      case "service-center":
        return "#10b981" // green
      default:
        return "#6b7280" // gray
    }
  }

  const getTypeLabel = (type: Location["type"]) => {
    switch (type) {
      case "head-office":
        return "Head Office"
      case "branch":
        return "Branch Office"
      case "service-center":
        return "Service Center"
      default:
        return "Location"
    }
  }

  return (
    <div className="w-full max-w-6xl mx-auto p-6">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Map Section */}
        <div className="lg:col-span-2">
          <Card className="h-full">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MapPin className="w-5 h-5 text-orange-500" />
                Our Locations Across India
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="relative w-full h-96 bg-gradient-to-br from-blue-50 to-green-50 rounded-lg overflow-hidden">
                {/* Simplified India Map SVG */}
                <svg
                  viewBox="0 0 100 100"
                  className="w-full h-full"
                  style={{ filter: "drop-shadow(0 2px 4px rgba(0,0,0,0.1))" }}
                >
                  {/* India Outline */}
                  <path
                    d="M20,20 L25,15 L35,18 L45,15 L55,20 L65,18 L75,25 L80,35 L85,45 L80,55 L75,65 L70,75 L60,85 L50,88 L40,85 L30,80 L25,70 L20,60 L18,50 L20,40 L20,20 Z"
                    fill="#f0f9ff"
                    stroke="#0ea5e9"
                    strokeWidth="0.5"
                    className="hover:fill-blue-50 transition-colors"
                  />

                  {/* State Boundaries (simplified) */}
                  <g stroke="#cbd5e1" strokeWidth="0.2" fill="none">
                    <path d="M20,30 L30,25 L40,30 L35,40 L25,35 Z" />
                    <path d="M40,30 L50,25 L60,30 L55,40 L45,35 Z" />
                    <path d="M30,40 L40,35 L50,40 L45,50 L35,45 Z" />
                    <path d="M50,40 L60,35 L70,40 L65,50 L55,45 Z" />
                    <path d="M35,50 L45,45 L55,50 L50,60 L40,55 Z" />
                    <path d="M55,50 L65,45 L75,50 L70,60 L60,55 Z" />
                    <path d="M40,60 L50,55 L60,60 L55,70 L45,65 Z" />
                    <path d="M50,70 L60,65 L70,70 L65,80 L55,75 Z" />
                  </g>

                  {/* Location Markers */}
                  {locations.map((location) => (
                    <g key={location.id}>
                      <circle
                        cx={location.coordinates.x}
                        cy={location.coordinates.y}
                        r={selectedLocation?.id === location.id ? "2.5" : "2"}
                        fill={getMarkerColor(location.type)}
                        stroke="white"
                        strokeWidth="0.5"
                        className="cursor-pointer hover:r-3 transition-all duration-200"
                        onClick={() => setSelectedLocation(location)}
                      />
                      <circle
                        cx={location.coordinates.x}
                        cy={location.coordinates.y}
                        r={selectedLocation?.id === location.id ? "4" : "3"}
                        fill={getMarkerColor(location.type)}
                        opacity="0.3"
                        className="cursor-pointer animate-pulse"
                        onClick={() => setSelectedLocation(location)}
                      />
                    </g>
                  ))}
                </svg>

                {/* Legend */}
                <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm rounded-lg p-3 shadow-lg">
                  <div className="text-sm font-medium mb-2">Legend</div>
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-red-500"></div>
                      <span className="text-xs">Head Office</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-blue-500"></div>
                      <span className="text-xs">Branch Office</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-green-500"></div>
                      <span className="text-xs">Service Center</span>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Location Details */}
        <div className="space-y-4">
          {selectedLocation && (
            <Card className="border-2 border-orange-200">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg">{selectedLocation.name}</CardTitle>
                  <Badge
                    variant={
                      selectedLocation.type === "head-office"
                        ? "destructive"
                        : selectedLocation.type === "branch"
                          ? "default"
                          : "secondary"
                    }
                  >
                    {getTypeLabel(selectedLocation.type)}
                  </Badge>
                </div>
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${
                        i < Math.floor(selectedLocation.rating) ? "text-yellow-400 fill-current" : "text-gray-300"
                      }`}
                    />
                  ))}
                  <span className="text-sm text-gray-600 ml-1">
                    {selectedLocation.rating} ({selectedLocation.reviews} reviews)
                  </span>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex items-start gap-2">
                    <MapPin className="w-4 h-4 text-gray-500 mt-0.5 flex-shrink-0" />
                    <div className="text-sm">
                      <div>{selectedLocation.address}</div>
                      <div>{selectedLocation.city}</div>
                      <div>
                        {selectedLocation.state} {selectedLocation.pincode}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <Phone className="w-4 h-4 text-gray-500" />
                    <span className="text-sm">{selectedLocation.phone}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <Mail className="w-4 h-4 text-gray-500" />
                    <span className="text-sm">{selectedLocation.email}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-gray-500" />
                    <span className="text-sm">{selectedLocation.hours}</span>
                  </div>
                </div>

                <div>
                  <div className="text-sm font-medium mb-2">Services Available</div>
                  <div className="flex flex-wrap gap-1">
                    {selectedLocation.services.map((service) => (
                      <Badge key={service} variant="outline" className="text-xs">
                        {service}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div className="flex gap-2">
                  <Button
                    size="sm"
                    className="flex-1 bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600"
                  >
                    <Phone className="w-4 h-4 mr-1" />
                    Call
                  </Button>
                  <Button size="sm" variant="outline" className="flex-1 bg-transparent">
                    <Navigation className="w-4 h-4 mr-1" />
                    Directions
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Quick Location List */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">All Locations</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {locations.map((location) => (
                  <div
                    key={location.id}
                    className={`p-2 rounded-lg cursor-pointer transition-colors ${
                      selectedLocation?.id === location.id
                        ? "bg-orange-50 border border-orange-200"
                        : "hover:bg-gray-50"
                    }`}
                    onClick={() => setSelectedLocation(location)}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-medium text-sm">{location.name}</div>
                        <div className="text-xs text-gray-600">{location.city}</div>
                      </div>
                      <div
                        className="w-3 h-3 rounded-full"
                        style={{ backgroundColor: getMarkerColor(location.type) }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
