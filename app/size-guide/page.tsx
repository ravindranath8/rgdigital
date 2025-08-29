import { Ruler, Info, CheckCircle } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { EnhancedHeader } from "@/components/enhanced-header"
import { EnhancedFooter } from "@/components/enhanced-footer"
import { Breadcrumb } from "@/components/breadcrumb"

const sizeCategories = [
  {
    title: "Round Acrylic Photos",
    description: "Perfect circular prints for modern displays",
    sizes: [
      { size: "6 inch", dimensions: '6" diameter', price: 599, recommended: "Small spaces, desk displays" },
      { size: "8 inch", dimensions: '8" diameter', price: 799, recommended: "Medium wall displays", popular: true },
      { size: "10 inch", dimensions: '10" diameter', price: 999, recommended: "Large wall features" },
      { size: "12 inch", dimensions: '12" diameter', price: 1299, recommended: "Statement pieces" },
    ],
  },
  {
    title: "Square Acrylic Photos",
    description: "Classic square format for balanced compositions",
    sizes: [
      { size: "6x6 inch", dimensions: '6" × 6"', price: 649, recommended: "Gallery walls, small spaces" },
      { size: "8x8 inch", dimensions: '8" × 8"', price: 849, recommended: "Medium displays", popular: true },
      { size: "10x10 inch", dimensions: '10" × 10"', price: 1049, recommended: "Large wall art" },
      { size: "12x12 inch", dimensions: '12" × 12"', price: 1349, recommended: "Statement pieces" },
    ],
  },
  {
    title: "Landscape Acrylic Photos",
    description: "Wide format perfect for panoramic shots",
    sizes: [
      { size: "8x6 inch", dimensions: '8" × 6"', price: 699, recommended: "Small landscape photos" },
      { size: "10x8 inch", dimensions: '10" × 8"', price: 899, recommended: "Medium displays", popular: true },
      { size: "12x9 inch", dimensions: '12" × 9"', price: 1099, recommended: "Large panoramic views" },
      { size: "16x12 inch", dimensions: '16" × 12"', price: 1499, recommended: "Statement wall art" },
    ],
  },
  {
    title: "Portrait Acrylic Photos",
    description: "Vertical format ideal for portraits",
    sizes: [
      { size: "6x8 inch", dimensions: '6" × 8"', price: 699, recommended: "Personal portraits" },
      { size: "8x10 inch", dimensions: '8" × 10"', price: 899, recommended: "Family portraits", popular: true },
      { size: "9x12 inch", dimensions: '9" × 12"', price: 1099, recommended: "Large portraits" },
      { size: "12x16 inch", dimensions: '12" × 16"', price: 1499, recommended: "Professional displays" },
    ],
  },
]

const tips = [
  {
    title: "Room Size Considerations",
    content:
      "For small rooms (up to 100 sq ft), choose 6-8 inch prints. Medium rooms (100-200 sq ft) work well with 8-10 inch prints. Large rooms (200+ sq ft) can accommodate 10+ inch statement pieces.",
  },
  {
    title: "Viewing Distance",
    content:
      "The ideal viewing distance is 1.5-2 times the diagonal size of your print. For an 8-inch print, optimal viewing is 12-16 inches away.",
  },
  {
    title: "Wall Space Planning",
    content:
      "Leave 6-8 inches between multiple prints for gallery walls. For single statement pieces, ensure at least 12 inches of clear space around the print.",
  },
  {
    title: "Image Resolution",
    content:
      "Larger prints require higher resolution images. We recommend at least 300 DPI for all sizes, with minimum pixel dimensions of 1800x1800 for 6-inch prints.",
  },
]

export default function SizeGuidePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 via-orange-50 to-red-50">
      <EnhancedHeader />

      <div className="max-w-6xl mx-auto px-4 py-8">
        <Breadcrumb items={[{ label: "Size Guide" }]} className="mb-6" />

        {/* Header */}
        <div className="text-center mb-12">
          <div className="w-16 h-16 bg-gradient-to-br from-orange-400 to-red-400 rounded-full flex items-center justify-center mx-auto mb-4">
            <Ruler className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-4xl font-bold text-red-800 mb-4">Size Guide</h1>
          <p className="text-xl text-orange-700 mb-8">Choose the perfect size for your acrylic photo prints</p>
        </div>

        {/* Size Categories */}
        <div className="space-y-12">
          {sizeCategories.map((category, index) => (
            <div key={index}>
              <div className="text-center mb-8">
                <h2 className="text-3xl font-bold text-red-800 mb-2">{category.title}</h2>
                <p className="text-orange-700">{category.description}</p>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                {category.sizes.map((size, sizeIndex) => (
                  <Card
                    key={sizeIndex}
                    className={`relative hover:shadow-xl transition-all duration-300 ${
                      size.popular ? "ring-2 ring-orange-400 bg-gradient-to-br from-orange-50 to-yellow-50" : "bg-white"
                    }`}
                  >
                    {size.popular && (
                      <Badge className="absolute -top-2 left-1/2 transform -translate-x-1/2 bg-orange-500">
                        Most Popular
                      </Badge>
                    )}

                    <CardHeader className="text-center">
                      <div className="w-20 h-20 bg-gradient-to-br from-orange-200 to-red-200 rounded-lg mx-auto mb-4 flex items-center justify-center">
                        <span className="text-2xl font-bold text-red-800">{size.size.split(" ")[0]}</span>
                      </div>
                      <CardTitle className="text-red-800">{size.size}</CardTitle>
                      <CardDescription>{size.dimensions}</CardDescription>
                    </CardHeader>

                    <CardContent className="text-center space-y-3">
                      <div className="text-2xl font-bold text-red-700">₹{size.price}</div>
                      <p className="text-sm text-orange-700">{size.recommended}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Size Comparison Visual */}
        <Card className="mt-16 bg-gradient-to-br from-white to-orange-50">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl text-red-800">Size Comparison</CardTitle>
            <CardDescription>Visual representation of our most popular sizes</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-end justify-center gap-8 py-8">
              {[
                { size: '6"', height: "h-16", label: "6 inch" },
                { size: '8"', height: "h-20", label: "8 inch" },
                { size: '10"', height: "h-24", label: "10 inch" },
                { size: '12"', height: "h-28", label: "12 inch" },
              ].map((item, index) => (
                <div key={index} className="text-center">
                  <div
                    className={`${item.height} w-16 bg-gradient-to-br from-orange-300 to-red-300 rounded-lg mb-2 flex items-center justify-center text-white font-bold`}
                  >
                    {item.size}
                  </div>
                  <p className="text-sm text-orange-700">{item.label}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Tips Section */}
        <div className="mt-16">
          <h2 className="text-3xl font-bold text-red-800 text-center mb-8">Sizing Tips & Guidelines</h2>

          <div className="grid md:grid-cols-2 gap-6">
            {tips.map((tip, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-red-800">
                    <Info className="w-5 h-5 text-orange-600" />
                    {tip.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-orange-800">{tip.content}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Resolution Guide */}
        <Card className="mt-12 bg-gradient-to-br from-green-50 to-emerald-50 border-green-200">
          <CardHeader>
            <CardTitle className="text-2xl text-green-800 flex items-center gap-2">
              <CheckCircle className="w-6 h-6" />
              Image Resolution Requirements
            </CardTitle>
            <CardDescription className="text-green-700">
              Ensure your photos meet these minimum requirements for best quality
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { size: "6-8 inch", pixels: "1800 × 1800", dpi: "300 DPI" },
                { size: "8-10 inch", pixels: "2400 × 2400", dpi: "300 DPI" },
                { size: "10-12 inch", pixels: "3000 × 3000", dpi: "300 DPI" },
                { size: "12+ inch", pixels: "3600 × 3600", dpi: "300 DPI" },
              ].map((req, index) => (
                <div key={index} className="text-center p-4 bg-white rounded-lg">
                  <div className="font-bold text-green-800">{req.size}</div>
                  <div className="text-sm text-green-700">{req.pixels}</div>
                  <div className="text-xs text-green-600">{req.dpi}</div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <EnhancedFooter />
    </div>
  )
}
