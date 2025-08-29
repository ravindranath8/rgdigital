import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { EnhancedHeader } from "@/components/enhanced-header"
import { EnhancedFooter } from "@/components/enhanced-footer"
import { Sidebar } from "@/components/sidebar"
import { AdSpace } from "@/components/ad-space"
import { Star, Shield, Truck, Headphones, Sparkles, Award } from "lucide-react"

const features = [
  {
    icon: Star,
    title: "Premium Quality",
    description: "Ultra-clear acrylic prints with vibrant colors",
  },
  {
    icon: Shield,
    title: "100% Satisfaction",
    description: "Money-back guarantee on all orders",
  },
  {
    icon: Truck,
    title: "Fast Delivery",
    description: "Free shipping across India in 3-5 days",
  },
  {
    icon: Headphones,
    title: "24/7 Support",
    description: "Expert customer service always available",
  },
]

const testimonials = [
  {
    name: "Priya Sharma",
    rating: 5,
    comment: "Amazing quality! My family photos look stunning on acrylic.",
    location: "Mumbai",
  },
  {
    name: "Rajesh Kumar",
    rating: 5,
    comment: "Fast delivery and excellent customer service. Highly recommended!",
    location: "Delhi",
  },
  {
    name: "Anita Patel",
    rating: 5,
    comment: "The AI background removal feature is incredible. Perfect results!",
    location: "Bangalore",
  },
]

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 via-orange-50 to-red-50">
      <EnhancedHeader />

      <div className="flex max-w-7xl mx-auto">
        {/* Main Content */}
        <div className="flex-1">
          {/* Hero Section */}
          <section className="bg-gradient-to-br from-red-600 via-orange-500 to-yellow-400 text-white py-20 px-4 relative overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-20">
              <div className="absolute top-10 left-10 w-32 h-32 bg-yellow-300 rounded-full blur-3xl"></div>
              <div className="absolute bottom-10 right-10 w-40 h-40 bg-red-300 rounded-full blur-3xl"></div>
              <div className="absolute top-1/2 left-1/2 w-24 h-24 bg-orange-300 rounded-full blur-2xl"></div>
            </div>

            <div className="relative max-w-6xl mx-auto">
              <div className="grid lg:grid-cols-2 gap-12 items-center">
                {/* Left Side - Product Showcase */}
                <div className="bg-gradient-to-br from-white/95 to-yellow-50/95 p-8 rounded-3xl shadow-2xl backdrop-blur-sm">
                  <div className="flex items-center justify-center gap-2 mb-6">
                    <Sparkles className="w-6 h-6 text-orange-600" />
                    <h2 className="text-red-800 text-3xl font-bold text-center">Ultra Clear Brilliance</h2>
                    <Sparkles className="w-6 h-6 text-orange-600" />
                  </div>

                  <div className="grid grid-cols-3 gap-4 mb-6">
                    {[
                      { type: "Round", image: "/images/shop-round.jpg" },
                      { type: "Landscape", image: "/images/landscape-mountain.jpg" },
                      { type: "Square", image: "/images/square-modern.jpg" },
                    ].map((item, index) => (
                      <div key={item.type} className="text-center group">
                        <div className="bg-gradient-to-br from-yellow-100 to-orange-100 rounded-2xl p-4 mb-3 shadow-lg group-hover:shadow-xl transition-all duration-300 group-hover:scale-105">
                          <Image
                            src={item.image || "/placeholder.svg"}
                            alt={`${item.type} acrylic photo`}
                            width={120}
                            height={120}
                            className={`mx-auto object-cover ${item.type === "Round" ? "rounded-full" : "rounded-lg"}`}
                          />
                        </div>
                        <p className="text-red-800 font-bold text-sm">{item.type}</p>
                      </div>
                    ))}
                  </div>

                  <div className="grid grid-cols-3 gap-4">
                    {["/images/couple-romantic.jpg", "/images/baby-newborn.jpg", "/images/collage-family.jpg"].map(
                      (image, index) => (
                        <div
                          key={index}
                          className="bg-gradient-to-br from-orange-100 to-red-100 rounded-2xl p-4 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
                        >
                          <Image
                            src={image || "/placeholder.svg"}
                            alt="Acrylic photo sample"
                            width={120}
                            height={120}
                            className="mx-auto object-cover rounded-lg"
                          />
                        </div>
                      ),
                    )}
                  </div>
                </div>

                {/* Right Side - Product Info */}
                <div className="text-center lg:text-left">
                  <div className="flex items-center justify-center lg:justify-start gap-3 mb-4">
                    <Award className="w-8 h-8 text-yellow-300" />
                    <span className="text-yellow-200 font-semibold">India's #1 Choice</span>
                  </div>
                  <h1 className="text-5xl lg:text-6xl font-bold mb-6 drop-shadow-lg leading-tight">
                    RgDigital<sup className="text-2xl">®</sup>
                    <br />
                    <span className="bg-gradient-to-r from-yellow-300 to-orange-300 bg-clip-text text-transparent">
                      ACRYLIC PHOTO
                    </span>
                  </h1>
                  <p className="text-yellow-100 text-xl mb-8 leading-relaxed drop-shadow max-w-lg">
                    Experience the brilliance and vibrancy of our acrylic prints, expertly crafted to bring your images
                    to life. Create a captivating visual display that truly reflects your style.
                  </p>
                  <div className="flex gap-4 justify-center lg:justify-start mb-8">
                    <Button
                      asChild
                      size="lg"
                      className="bg-gradient-to-r from-yellow-400 to-orange-400 text-red-800 hover:from-yellow-500 hover:to-orange-500 px-8 py-4 text-lg font-bold shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 rounded-2xl"
                    >
                      <Link href="/shop">
                        <Sparkles className="w-5 h-5 mr-2" />
                        Shop Now
                      </Link>
                    </Button>
                    <Button
                      asChild
                      variant="outline"
                      size="lg"
                      className="bg-white/20 border-white/50 text-white hover:bg-white hover:text-red-600 px-8 py-4 text-lg font-bold shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 rounded-2xl backdrop-blur-sm"
                    >
                      <Link href="/product/wall-photo">Wall Photos</Link>
                    </Button>
                  </div>

                  {/* Trust Indicators */}
                  <div className="flex items-center justify-center lg:justify-start gap-6 text-sm">
                    <div className="flex items-center gap-2">
                      <div className="flex text-yellow-300">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="w-4 h-4 fill-current" />
                        ))}
                      </div>
                      <span>50K+ Reviews</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Shield className="w-4 h-4 text-green-300" />
                      <span>100% Secure</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Content Ad Space */}
          <div className="py-8 px-4">
            <div className="max-w-6xl mx-auto flex justify-center">
              <AdSpace position="content" size="large" />
            </div>
          </div>

          {/* Features Section */}
          <section className="py-16 px-4">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-4xl font-bold text-red-800 mb-4">Why Choose RgDigital?</h2>
                <p className="text-xl text-orange-700">Experience the difference with our premium services</p>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                {features.map((feature, index) => (
                  <Card
                    key={index}
                    className="text-center hover:shadow-xl transition-all duration-300 hover:scale-105 bg-gradient-to-br from-white to-orange-50 border-orange-200"
                  >
                    <CardHeader>
                      <div className="w-16 h-16 bg-gradient-to-br from-red-400 to-orange-400 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
                        <feature.icon className="w-8 h-8 text-white" />
                      </div>
                      <CardTitle className="text-xl text-red-800">{feature.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-orange-700">{feature.description}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </section>

          {/* Between Components Ad Space */}
          <div className="py-8 px-4">
            <div className="max-w-6xl mx-auto flex justify-center">
              <AdSpace position="between" size="medium" />
            </div>
          </div>

          {/* Second Section */}
          <section className="py-20 px-4 bg-gradient-to-br from-orange-50 via-yellow-50 to-red-50">
            <div className="max-w-6xl mx-auto">
              <div className="grid lg:grid-cols-2 gap-12 items-center">
                {/* Left Side - Images */}
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-orange-200 to-red-200 rounded-3xl transform rotate-3 shadow-2xl"></div>
                  <div className="absolute inset-0 bg-gradient-to-br from-yellow-200 to-orange-200 rounded-3xl transform -rotate-1 shadow-xl"></div>
                  <Image
                    src="/images/acrylic-wall-display.jpg"
                    alt="Acrylic photos on wooden wall"
                    width={600}
                    height={400}
                    className="relative rounded-3xl shadow-2xl object-cover"
                  />
                  <div className="absolute -bottom-4 -right-4 bg-gradient-to-r from-red-500 to-orange-500 text-white px-6 py-3 rounded-2xl shadow-lg">
                    <div className="text-sm font-bold">5M+ Photos Printed</div>
                  </div>
                </div>

                {/* Right Side - Content */}
                <div className="text-center lg:text-left">
                  <div className="flex items-center justify-center lg:justify-start gap-2 mb-4">
                    <Sparkles className="w-6 h-6 text-orange-600" />
                    <span className="text-orange-600 font-semibold">AI-Powered Technology</span>
                  </div>
                  <h2 className="text-4xl lg:text-5xl font-bold mb-6 text-red-800 leading-tight">
                    RgDigital<sup className="text-xl">®</sup> Clear Acrylic Photo
                  </h2>
                  <p className="text-orange-800 text-lg leading-relaxed mb-8">
                    Showcase your loved ones in a striking way with the RgDigital<sup>®</sup> Clear Acrylic Photo,
                    featuring a personalized, people-only design® Clear Acrylic Photo, featuring a personalized,
                    people-only design where the background is removed, allowing your wall to seamlessly integrate
                    through the transparent areas.
                  </p>
                  <div className="flex gap-4 justify-center lg:justify-start">
                    <Button
                      asChild
                      size="lg"
                      className="bg-gradient-to-r from-red-500 to-orange-500 hover:from-red-600 hover:to-orange-600 text-white px-8 py-4 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 rounded-2xl"
                    >
                      <Link href="/upload">
                        <Sparkles className="w-5 h-5 mr-2" />
                        Upload Your Photo
                      </Link>
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Testimonials Section */}
          <section className="py-16 px-4">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-4xl font-bold text-red-800 mb-4">What Our Customers Say</h2>
                <p className="text-xl text-orange-700">Join thousands of satisfied customers</p>
              </div>

              <div className="grid md:grid-cols-3 gap-8">
                {testimonials.map((testimonial, index) => (
                  <Card
                    key={index}
                    className="hover:shadow-xl transition-all duration-300 hover:scale-105 bg-gradient-to-br from-white to-yellow-50 border-yellow-200"
                  >
                    <CardHeader>
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 bg-gradient-to-br from-orange-400 to-red-400 rounded-full flex items-center justify-center text-white font-bold">
                          {testimonial.name.charAt(0)}
                        </div>
                        <div>
                          <CardTitle className="text-lg text-red-800">{testimonial.name}</CardTitle>
                          <CardDescription className="text-orange-600">{testimonial.location}</CardDescription>
                        </div>
                      </div>
                      <div className="flex text-yellow-500">
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <Star key={i} className="w-4 h-4 fill-current" />
                        ))}
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-orange-800 italic">"{testimonial.comment}"</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </section>
        </div>

        {/* Sidebar */}
        <div className="hidden xl:block">
          <Sidebar />
        </div>
      </div>

      <EnhancedFooter />
    </div>
  )
}
