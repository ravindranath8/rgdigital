import Image from "next/image"
import Link from "next/link"
import { Calendar, User, ArrowRight, Tag } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { EnhancedHeader } from "@/components/enhanced-header"
import { EnhancedFooter } from "@/components/enhanced-footer"
import { Breadcrumb } from "@/components/breadcrumb"

const blogPosts = [
  {
    id: "1",
    title: "10 Creative Ways to Display Your Acrylic Photos at Home",
    excerpt:
      "Transform your living space with these innovative acrylic photo display ideas that will make your memories shine.",
    content: "Discover creative ways to showcase your precious memories...",
    author: "Priya Sharma",
    date: "2024-01-20",
    category: "Home Decor",
    tags: ["decoration", "home", "display"],
    image: "/images/blog-home-decor.jpg",
    readTime: "5 min read",
    featured: true,
  },
  {
    id: "2",
    title: "The Science Behind Acrylic Photo Printing: Why Quality Matters",
    excerpt:
      "Learn about the advanced technology and materials that make acrylic prints superior to traditional photo printing.",
    content: "Understanding the printing process behind stunning acrylic photos...",
    author: "Dr. Rajesh Kumar",
    date: "2024-01-18",
    category: "Technology",
    tags: ["printing", "quality", "technology"],
    image: "/images/blog-technology.jpg",
    readTime: "7 min read",
  },
  {
    id: "3",
    title: "Photography Tips for Perfect Acrylic Prints",
    excerpt:
      "Master the art of photography with these expert tips to ensure your acrylic prints look absolutely stunning.",
    content: "Professional photography techniques for acrylic printing...",
    author: "Anita Patel",
    date: "2024-01-15",
    category: "Photography",
    tags: ["photography", "tips", "techniques"],
    image: "/images/blog-photography.jpg",
    readTime: "6 min read",
  },
  {
    id: "4",
    title: "Caring for Your Acrylic Photo Prints: Maintenance Guide",
    excerpt: "Keep your acrylic prints looking pristine for years with these simple maintenance and cleaning tips.",
    content: "Complete guide to maintaining your acrylic photo prints...",
    author: "Sanjay Gupta",
    date: "2024-01-12",
    category: "Care Guide",
    tags: ["maintenance", "cleaning", "care"],
    image: "/images/blog-care-guide.jpg",
    readTime: "4 min read",
  },
  {
    id: "5",
    title: "Wedding Photography: Creating Timeless Acrylic Memories",
    excerpt: "Preserve your special day with elegant acrylic prints that capture the magic of your wedding moments.",
    content: "Wedding photography and acrylic printing guide...",
    author: "Meera Singh",
    date: "2024-01-10",
    category: "Wedding",
    tags: ["wedding", "memories", "special occasions"],
    image: "/images/blog-wedding.jpg",
    readTime: "8 min read",
  },
  {
    id: "6",
    title: "Business Branding with Custom Acrylic Displays",
    excerpt: "Elevate your business presentation with professional acrylic displays that make a lasting impression.",
    content: "Using acrylic prints for business and branding...",
    author: "Vikram Joshi",
    date: "2024-01-08",
    category: "Business",
    tags: ["business", "branding", "professional"],
    image: "/images/blog-business.jpg",
    readTime: "5 min read",
  },
]

const categories = ["All", "Home Decor", "Technology", "Photography", "Care Guide", "Wedding", "Business"]

export default function BlogPage() {
  const featuredPost = blogPosts.find((post) => post.featured)
  const regularPosts = blogPosts.filter((post) => !post.featured)

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 via-orange-50 to-red-50">
      <EnhancedHeader />

      <div className="max-w-7xl mx-auto px-4 py-8">
        <Breadcrumb items={[{ label: "Blog" }]} className="mb-6" />

        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-red-800 mb-4">RgDigital Blog</h1>
          <p className="text-xl text-orange-700 mb-8">
            Tips, guides, and inspiration for your acrylic photo printing journey
          </p>
        </div>

        {/* Featured Post */}
        {featuredPost && (
          <Card className="mb-12 overflow-hidden hover:shadow-2xl transition-all duration-300 bg-gradient-to-br from-white to-orange-50">
            <div className="grid lg:grid-cols-2 gap-0">
              <div className="relative h-64 lg:h-auto">
                <Image
                  src={featuredPost.image || "/placeholder.svg"}
                  alt={featuredPost.title}
                  fill
                  className="object-cover"
                />
                <Badge className="absolute top-4 left-4 bg-red-500">Featured</Badge>
              </div>
              <div className="p-8 flex flex-col justify-center">
                <div className="flex items-center gap-4 mb-4">
                  <Badge variant="outline" className="border-orange-300 text-orange-700">
                    {featuredPost.category}
                  </Badge>
                  <span className="text-sm text-gray-600">{featuredPost.readTime}</span>
                </div>
                <h2 className="text-3xl font-bold text-red-800 mb-4">{featuredPost.title}</h2>
                <p className="text-orange-700 mb-6 leading-relaxed">{featuredPost.excerpt}</p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-orange-400 to-red-400 rounded-full flex items-center justify-center text-white font-bold">
                      {featuredPost.author.charAt(0)}
                    </div>
                    <div>
                      <p className="font-medium text-red-800">{featuredPost.author}</p>
                      <p className="text-sm text-gray-600">{new Date(featuredPost.date).toLocaleDateString()}</p>
                    </div>
                  </div>
                  <Button asChild>
                    <Link href={`/blog/${featuredPost.id}`}>
                      Read More <ArrowRight className="w-4 h-4 ml-2" />
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
          </Card>
        )}

        {/* Category Filter */}
        <div className="flex flex-wrap gap-3 mb-8 justify-center">
          {categories.map((category) => (
            <Button
              key={category}
              variant="outline"
              className="hover:bg-orange-100 hover:border-orange-300 bg-transparent"
            >
              {category}
            </Button>
          ))}
        </div>

        {/* Blog Posts Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {regularPosts.map((post) => (
            <Card
              key={post.id}
              className="overflow-hidden hover:shadow-xl transition-all duration-300 hover:scale-105 bg-white"
            >
              <div className="relative h-48">
                <Image src={post.image || "/placeholder.svg"} alt={post.title} fill className="object-cover" />
              </div>
              <CardHeader>
                <div className="flex items-center justify-between mb-2">
                  <Badge variant="outline" className="border-orange-300 text-orange-700">
                    {post.category}
                  </Badge>
                  <span className="text-sm text-gray-600">{post.readTime}</span>
                </div>
                <CardTitle className="text-red-800 hover:text-orange-600 transition-colors">
                  <Link href={`/blog/${post.id}`}>{post.title}</Link>
                </CardTitle>
                <CardDescription className="text-orange-700">{post.excerpt}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <User className="w-4 h-4 text-gray-400" />
                    <span className="text-sm text-gray-600">{post.author}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-gray-400" />
                    <span className="text-sm text-gray-600">{new Date(post.date).toLocaleDateString()}</span>
                  </div>
                </div>
                <div className="flex flex-wrap gap-1 mt-3">
                  {post.tags.map((tag) => (
                    <Badge key={tag} variant="secondary" className="text-xs">
                      <Tag className="w-3 h-3 mr-1" />
                      {tag}
                    </Badge>
                  ))}
                </div>
                <Button asChild className="w-full mt-4 bg-transparent" variant="outline">
                  <Link href={`/blog/${post.id}`}>Read Article</Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Newsletter Signup */}
        <Card className="mt-16 bg-gradient-to-br from-orange-100 to-yellow-100 border-orange-200">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl text-red-800">Stay Updated</CardTitle>
            <CardDescription className="text-orange-700">
              Get the latest tips, guides, and inspiration delivered to your inbox
            </CardDescription>
          </CardHeader>
          <CardContent className="text-center">
            <div className="max-w-md mx-auto flex gap-2">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-2 rounded-lg border border-orange-300 focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
              <Button>Subscribe</Button>
            </div>
            <p className="text-sm text-orange-600 mt-2">Join 10,000+ subscribers. No spam, unsubscribe anytime.</p>
          </CardContent>
        </Card>
      </div>

      <EnhancedFooter />
    </div>
  )
}
