import Image from "next/image"
import { Award, Users, Zap, Heart, Target, Eye, CheckCircle } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Header } from "@/components/header"

const values = [
  {
    icon: Award,
    title: "Quality Excellence",
    description:
      "We use premium materials and cutting-edge technology to ensure every print meets the highest standards.",
  },
  {
    icon: Users,
    title: "Customer First",
    description: "Your satisfaction is our priority. We go above and beyond to exceed your expectations.",
  },
  {
    icon: Zap,
    title: "Innovation",
    description: "Constantly evolving our processes and technology to deliver the best printing solutions.",
  },
  {
    icon: Heart,
    title: "Passion",
    description: "We're passionate about transforming your precious memories into stunning visual displays.",
  },
]

const achievements = [
  { number: "5M+", label: "Photos Printed" },
  { number: "50K+", label: "Happy Customers" },
  { number: "99.8%", label: "Customer Satisfaction" },
  { number: "24/7", label: "Support Available" },
]

const teamMembers = [
  {
    name: "Sanjay Giri",
    role: "Founder & CEO",
    image: "/images/team-sanjay.jpg",
    description:
      "With 24+ years in digital printing, Sanjay Giri founded RgDigital to revolutionize photo printing in India.",
  },
  {
    name: "Mahendra Verma",
    role: "Head of Operations",
    image: "/images/team-mahendra.jpg",
    description: "Mahendra ensures every order is processed with precision and delivered on time.",
  },
  {
    name: "Ravi Kumar",
    role: "Technology Director",
    image: "/images/team-ravi.jpg",
    description: "Ravi leads our tech innovations, including AI background removal and quality enhancement.",
  },
  {
    name: "Anchal kumari",
    role: "Customer Experience Manager",
    image: "/images/team-anchal.jpg",
    description: "Anchal ensures every customer has an exceptional experience from order to delivery.",
  },
]

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 via-orange-50 to-red-50">
      <Header />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-red-600 via-orange-500 to-yellow-400 text-white py-20 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-5xl font-bold mb-6 drop-shadow-lg">About RgDigital</h1>
          <p className="text-xl text-yellow-100 mb-8 max-w-3xl mx-auto drop-shadow">
            India's premier digital printing company, transforming your precious memories into stunning acrylic photo
            displays with cutting-edge technology and unmatched quality.
          </p>
          <div className="flex items-center justify-center gap-8 text-sm">
            <div className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-yellow-300" />
              <span>ISO 9001 Certified</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-yellow-300" />
              <span>5+ Years Experience</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-yellow-300" />
              <span>Pan-India Delivery</span>
            </div>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-red-800 mb-6">Our Story</h2>
              <div className="space-y-4 text-orange-800">
                <p>
                  Founded in 2019 by Rajesh Gupta, RgDigital began as a small digital printing studio in Mumbai with a
                  simple vision: to make high-quality photo printing accessible to everyone across India.
                </p>
                <p>
                  What started as a passion project quickly grew into India's leading digital printing company. We
                  recognized the need for premium acrylic photo printing services that could preserve and showcase
                  precious memories in the most beautiful way possible.
                </p>
                <p>
                  Today, we've printed over 5 million photos for more than 50,000 satisfied customers across India. Our
                  state-of-the-art facility in Mumbai uses the latest printing technology, including AI-powered
                  background removal and color enhancement systems.
                </p>
                <p>
                  We're not just a printing company – we're memory keepers, helping families and individuals transform
                  their digital photos into tangible, lasting treasures that can be displayed and cherished for
                  generations.
                </p>
              </div>
            </div>
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-orange-200 to-red-200 rounded-xl transform rotate-3"></div>
              <Image
                src="/images/printing-facility.jpg"
                alt="RgDigital printing facility"
                width={600}
                height={500}
                className="relative rounded-xl shadow-2xl object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 px-4 bg-gradient-to-r from-orange-100 to-yellow-100">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8">
            <Card className="border-l-4 border-l-red-500 bg-gradient-to-br from-white to-orange-50 shadow-lg">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <Target className="w-8 h-8 text-red-600" />
                  <CardTitle className="text-2xl text-red-800">Our Mission</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-orange-800 leading-relaxed">
                  To revolutionize the photo printing industry in India by providing premium quality acrylic prints that
                  transform digital memories into stunning visual displays. We strive to make professional-grade photo
                  printing accessible, affordable, and convenient for everyone.
                </p>
              </CardContent>
            </Card>

            <Card className="border-l-4 border-l-orange-500 bg-gradient-to-br from-white to-yellow-50 shadow-lg">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <Eye className="w-8 h-8 text-orange-600" />
                  <CardTitle className="text-2xl text-orange-800">Our Vision</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-red-800 leading-relaxed">
                  To become India's most trusted and innovative digital printing company, setting new standards in
                  quality, technology, and customer service. We envision a future where every precious memory can be
                  beautifully preserved and displayed in homes across the nation.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-red-800 mb-4">Our Values</h2>
            <p className="text-xl text-orange-700">The principles that guide everything we do</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <Card
                key={index}
                className="text-center hover:shadow-xl transition-shadow bg-gradient-to-br from-white to-yellow-50"
              >
                <CardHeader>
                  <div className="w-16 h-16 bg-gradient-to-br from-red-400 to-orange-400 rounded-full flex items-center justify-center mx-auto mb-4">
                    <value.icon className="w-8 h-8 text-white" />
                  </div>
                  <CardTitle className="text-xl text-red-800">{value.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-orange-700">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section className="py-16 px-4 bg-gradient-to-br from-red-600 via-orange-500 to-yellow-400 text-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4 drop-shadow-lg">Our Achievements</h2>
            <p className="text-xl text-yellow-100 drop-shadow">Numbers that speak for our commitment</p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {achievements.map((achievement, index) => (
              <div key={index} className="text-center bg-white/10 rounded-xl p-6 backdrop-blur-sm">
                <div className="text-4xl lg:text-5xl font-bold mb-2 drop-shadow-lg">{achievement.number}</div>
                <div className="text-yellow-100">{achievement.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Team */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-red-800 mb-4">Meet Our Team</h2>
            <p className="text-xl text-orange-700">The passionate people behind RgDigital</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member, index) => (
              <Card
                key={index}
                className="text-center hover:shadow-xl transition-shadow bg-gradient-to-br from-white to-orange-50"
              >
                <CardHeader>
                  <div className="relative w-32 h-32 mx-auto mb-4">
                    <Image
                      src={member.image || "/placeholder.svg"}
                      alt={member.name}
                      fill
                      className="rounded-full object-cover border-4 border-gradient-to-r from-orange-300 to-red-300"
                    />
                  </div>
                  <CardTitle className="text-xl text-red-800">{member.name}</CardTitle>
                  <CardDescription className="text-orange-600 font-medium">{member.role}</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-orange-700 text-sm">{member.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Technology & Quality */}
      <section className="py-16 px-4 bg-gradient-to-r from-yellow-100 to-orange-100">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-red-800 mb-6">Technology & Quality</h2>
              <div className="space-y-4 text-orange-800">
                <p>
                  At RgDigital, we invest heavily in cutting-edge technology to ensure every print meets the highest
                  quality standards. Our facility features:
                </p>
                <ul className="space-y-2">
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-5 h-5 text-green-600" />
                    <span>AI-powered background removal technology</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-5 h-5 text-green-600" />
                    <span>Premium UV-resistant acrylic materials</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-5 h-5 text-green-600" />
                    <span>Color-calibrated printing systems</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-5 h-5 text-green-600" />
                    <span>Multi-stage quality control process</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-5 h-5 text-green-600" />
                    <span>Eco-friendly printing processes</span>
                  </li>
                </ul>
                <p>
                  Every photo undergoes rigorous quality checks before shipping, ensuring you receive a product that
                  exceeds your expectations.
                </p>
              </div>
            </div>
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-red-200 to-yellow-200 rounded-xl transform -rotate-3"></div>
              <Image
                src="/images/technology-equipment.jpg"
                alt="RgDigital technology and equipment"
                width={600}
                height={500}
                className="relative rounded-xl shadow-2xl object-cover"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
