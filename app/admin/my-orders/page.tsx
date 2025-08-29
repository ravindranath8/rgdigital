"use client"

import { useState, useMemo } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Separator } from "@/components/ui/separator"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  Search,
  Filter,
  Download,
  Eye,
  Package,
  Truck,
  CheckCircle,
  Clock,
  AlertCircle,
  Star,
  MapPin,
  Phone,
  Mail,
  Calendar,
  CreditCard,
  ImageIcon,
  User,
  ShoppingBag,
  DollarSign,
  Users,
} from "lucide-react"

interface OrderItem {
  id: string
  name: string
  size: string
  material: string
  quantity: number
  price: number
  templateImage: string
  customerImage?: string
}

interface Customer {
  id: string
  name: string
  email: string
  phone: string
  avatar?: string
}

interface ShippingAddress {
  street: string
  city: string
  state: string
  zipCode: string
  country: string
}

interface Order {
  id: string
  orderNumber: string
  customer: Customer
  items: OrderItem[]
  total: number
  status: "pending" | "processing" | "shipped" | "delivered" | "cancelled"
  paymentStatus: "pending" | "paid" | "failed" | "refunded"
  paymentMethod: string
  placedAt: string
  shippedAt?: string
  deliveredAt?: string
  trackingNumber?: string
  shippingAddress: ShippingAddress
  notes?: string
  rating?: number
  review?: string
}

// Mock orders data matching the user's image
const mockOrders: Order[] = [
  {
    id: "1",
    orderNumber: "OMGS123456789",
    customer: {
      id: "c1",
      name: "Priya Sharma",
      email: "priya.sharma@gmail.com",
      phone: "+91 98765 43210",
      avatar: "/placeholder.svg?height=40&width=40&text=PS",
    },
    items: [
      {
        id: "item1",
        name: "Round Acrylic Photo",
        size: "8 inch",
        material: "Acrylic",
        quantity: 1,
        price: 1299,
        templateImage: "/placeholder.svg?height=200&width=200&text=Round+Acrylic+Template",
        customerImage: "/placeholder.svg?height=200&width=200&text=Customer+Family+Photo",
      },
    ],
    total: 1299,
    status: "processing",
    paymentStatus: "paid",
    paymentMethod: "UPI",
    placedAt: "2024-01-14T10:30:00Z",
    trackingNumber: "OMGS789456123",
    shippingAddress: {
      street: "123 MG Road, Koramangala",
      city: "Bangalore",
      state: "Karnataka",
      zipCode: "560034",
      country: "India",
    },
    notes: "Handle with care - family photo",
  },
  {
    id: "2",
    orderNumber: "OMGS987654321",
    customer: {
      id: "c2",
      name: "Rajesh Kumar",
      email: "rajesh.kumar@gmail.com",
      phone: "+91 87654 32109",
      avatar: "/placeholder.svg?height=40&width=40&text=RK",
    },
    items: [
      {
        id: "item2",
        name: "Square Acrylic Photo",
        size: "10×10 inch",
        material: "Acrylic",
        quantity: 2,
        price: 1299,
        templateImage: "/placeholder.svg?height=200&width=200&text=Square+Acrylic+Template",
        customerImage: "/placeholder.svg?height=200&width=200&text=Customer+Wedding+Photo",
      },
    ],
    total: 2598,
    status: "delivered",
    paymentStatus: "paid",
    paymentMethod: "Credit Card",
    placedAt: "2024-01-09T14:15:00Z",
    shippedAt: "2024-01-11T09:00:00Z",
    deliveredAt: "2024-01-13T16:30:00Z",
    trackingNumber: "OMGS456789012",
    shippingAddress: {
      street: "456 Park Street, Salt Lake",
      city: "Kolkata",
      state: "West Bengal",
      zipCode: "700091",
      country: "India",
    },
    rating: 5,
    review: "Excellent quality! The photos came out beautifully. Fast delivery too.",
  },
  {
    id: "3",
    orderNumber: "OMGS456789123",
    customer: {
      id: "c3",
      name: "Anita Desai",
      email: "anita.desai@gmail.com",
      phone: "+91 76543 21098",
      avatar: "/placeholder.svg?height=40&width=40&text=AD",
    },
    items: [
      {
        id: "item3",
        name: "Landscape Canvas Print",
        size: "16×12 inch",
        material: "Canvas",
        quantity: 1,
        price: 1599,
        templateImage: "/placeholder.svg?height=200&width=300&text=Landscape+Canvas+Template",
        customerImage: "/placeholder.svg?height=200&width=300&text=Customer+Nature+Photo",
      },
    ],
    total: 1599,
    status: "shipped",
    paymentStatus: "paid",
    paymentMethod: "Net Banking",
    placedAt: "2024-01-12T11:45:00Z",
    shippedAt: "2024-01-14T08:30:00Z",
    trackingNumber: "OMGS321654987",
    shippingAddress: {
      street: "789 FC Road, Shivaji Nagar",
      city: "Pune",
      state: "Maharashtra",
      zipCode: "411005",
      country: "India",
    },
  },
  {
    id: "4",
    orderNumber: "OMGS789123456",
    customer: {
      id: "c4",
      name: "Vikram Singh",
      email: "vikram.singh@gmail.com",
      phone: "+91 65432 10987",
      avatar: "/placeholder.svg?height=40&width=40&text=VS",
    },
    items: [
      {
        id: "item4",
        name: "Couple Portrait Print",
        size: "20×16 inch",
        material: "Metal",
        quantity: 1,
        price: 2299,
        templateImage: "/placeholder.svg?height=200&width=250&text=Couple+Portrait+Template",
        customerImage: "/placeholder.svg?height=200&width=250&text=Customer+Couple+Photo",
      },
    ],
    total: 2299,
    status: "pending",
    paymentStatus: "pending",
    paymentMethod: "COD",
    placedAt: "2024-01-15T09:20:00Z",
    shippingAddress: {
      street: "321 Connaught Place",
      city: "New Delhi",
      state: "Delhi",
      zipCode: "110001",
      country: "India",
    },
  },
  {
    id: "5",
    orderNumber: "OMGS654321789",
    customer: {
      id: "c5",
      name: "Meera Patel",
      email: "meera.patel@gmail.com",
      phone: "+91 54321 09876",
      avatar: "/placeholder.svg?height=40&width=40&text=MP",
    },
    items: [
      {
        id: "item5",
        name: "Baby Birth Collage",
        size: "12×8 inch",
        material: "Wood",
        quantity: 1,
        price: 1899,
        templateImage: "/placeholder.svg?height=200&width=300&text=Baby+Collage+Template",
        customerImage: "/placeholder.svg?height=200&width=300&text=Customer+Baby+Photos",
      },
    ],
    total: 1899,
    status: "delivered",
    paymentStatus: "paid",
    paymentMethod: "UPI",
    placedAt: "2024-01-08T13:10:00Z",
    shippedAt: "2024-01-10T10:15:00Z",
    deliveredAt: "2024-01-12T14:45:00Z",
    trackingNumber: "OMGS147258369",
    shippingAddress: {
      street: "567 CG Road, Navrangpura",
      city: "Ahmedabad",
      state: "Gujarat",
      zipCode: "380009",
      country: "India",
    },
    rating: 4,
    review: "Beautiful work! The baby photos look amazing. Slight delay in delivery but worth the wait.",
  },
  {
    id: "6",
    orderNumber: "OMGS321789456",
    customer: {
      id: "c6",
      name: "Arjun Reddy",
      email: "arjun.reddy@gmail.com",
      phone: "+91 43210 98765",
      avatar: "/placeholder.svg?height=40&width=40&text=AR",
    },
    items: [
      {
        id: "item6",
        name: "Dual Border Print",
        size: "24×18 inch",
        material: "Acrylic",
        quantity: 1,
        price: 2799,
        templateImage: "/placeholder.svg?height=200&width=267&text=Dual+Border+Template",
        customerImage: "/placeholder.svg?height=200&width=267&text=Customer+Landscape+Photo",
      },
    ],
    total: 2799,
    status: "cancelled",
    paymentStatus: "refunded",
    paymentMethod: "Credit Card",
    placedAt: "2024-01-11T16:25:00Z",
    shippingAddress: {
      street: "890 Banjara Hills, Road No. 12",
      city: "Hyderabad",
      state: "Telangana",
      zipCode: "500034",
      country: "India",
    },
    notes: "Customer requested cancellation due to image quality concerns",
  },
]

export default function AdminOrdersPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null)

  const filteredOrders = useMemo(() => {
    return mockOrders.filter((order) => {
      const matchesSearch =
        order.orderNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
        order.customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        order.customer.email.toLowerCase().includes(searchTerm.toLowerCase())

      const matchesStatus = statusFilter === "all" || order.status === statusFilter

      return matchesSearch && matchesStatus
    })
  }, [searchTerm, statusFilter])

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending":
        return "bg-yellow-100 text-yellow-800 border-yellow-200"
      case "processing":
        return "bg-blue-100 text-blue-800 border-blue-200"
      case "shipped":
        return "bg-purple-100 text-purple-800 border-purple-200"
      case "delivered":
        return "bg-green-100 text-green-800 border-green-200"
      case "cancelled":
        return "bg-red-100 text-red-800 border-red-200"
      default:
        return "bg-gray-100 text-gray-800 border-gray-200"
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "pending":
        return <Clock className="w-3 h-3" />
      case "processing":
        return <Package className="w-3 h-3" />
      case "shipped":
        return <Truck className="w-3 h-3" />
      case "delivered":
        return <CheckCircle className="w-3 h-3" />
      case "cancelled":
        return <AlertCircle className="w-3 h-3" />
      default:
        return <Clock className="w-3 h-3" />
    }
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    })
  }

  const exportToCSV = () => {
    const csvContent = [
      ["Order Number", "Customer", "Email", "Total", "Status", "Date", "Payment Method"].join(","),
      ...filteredOrders.map((order) =>
        [
          order.orderNumber,
          order.customer.name,
          order.customer.email,
          `₹${order.total}`,
          order.status,
          formatDate(order.placedAt),
          order.paymentMethod,
        ].join(","),
      ),
    ].join("\n")

    const blob = new Blob([csvContent], { type: "text/csv" })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `orders-${new Date().toISOString().split("T")[0]}.csv`
    a.click()
    window.URL.revokeObjectURL(url)
  }

  // Calculate statistics
  const stats = useMemo(() => {
    const totalRevenue = mockOrders
      .filter((order) => order.paymentStatus === "paid")
      .reduce((sum, order) => sum + order.total, 0)

    const pendingOrders = mockOrders.filter(
      (order) => order.status === "pending" || order.status === "processing",
    ).length
    const completedOrders = mockOrders.filter((order) => order.status === "delivered").length
    const totalCustomers = new Set(mockOrders.map((order) => order.customer.id)).size

    return { totalRevenue, pendingOrders, completedOrders, totalCustomers }
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-red-50 to-pink-50 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Order Management</h1>
            <p className="text-gray-600 mt-1">Manage and track all customer orders</p>
          </div>
          <Button
            onClick={exportToCSV}
            className="bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600"
          >
            <Download className="w-4 h-4 mr-2" />
            Export CSV
          </Button>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card className="border-2 border-green-200 bg-green-50">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-green-600">Total Revenue</p>
                  <p className="text-2xl font-bold text-green-900">₹{stats.totalRevenue.toLocaleString()}</p>
                </div>
                <DollarSign className="w-8 h-8 text-green-600" />
              </div>
            </CardContent>
          </Card>

          <Card className="border-2 border-blue-200 bg-blue-50">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-blue-600">Pending Orders</p>
                  <p className="text-2xl font-bold text-blue-900">{stats.pendingOrders}</p>
                </div>
                <Clock className="w-8 h-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>

          <Card className="border-2 border-purple-200 bg-purple-50">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-purple-600">Completed Orders</p>
                  <p className="text-2xl font-bold text-purple-900">{stats.completedOrders}</p>
                </div>
                <CheckCircle className="w-8 h-8 text-purple-600" />
              </div>
            </CardContent>
          </Card>

          <Card className="border-2 border-orange-200 bg-orange-50">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-orange-600">Total Customers</p>
                  <p className="text-2xl font-bold text-orange-900">{stats.totalCustomers}</p>
                </div>
                <Users className="w-8 h-8 text-orange-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Filters */}
        <Card className="border-2 border-gray-200">
          <CardContent className="p-4">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <Input
                    placeholder="Search by order number, customer name, or email..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 h-10"
                  />
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Filter className="w-4 h-4 text-gray-600" />
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger className="w-48">
                    <SelectValue placeholder="Filter by status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Orders</SelectItem>
                    <SelectItem value="pending">Pending</SelectItem>
                    <SelectItem value="processing">Processing</SelectItem>
                    <SelectItem value="shipped">Shipped</SelectItem>
                    <SelectItem value="delivered">Delivered</SelectItem>
                    <SelectItem value="cancelled">Cancelled</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Orders List */}
        <div className="space-y-4">
          {filteredOrders.map((order) => (
            <Card key={order.id} className="border-2 border-gray-200 hover:border-orange-300 transition-colors">
              <CardContent className="p-6">
                <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
                  <div className="flex-1 space-y-3">
                    <div className="flex items-center gap-3">
                      <h3 className="text-lg font-semibold text-gray-900">Order #{order.orderNumber}</h3>
                      <Badge className={`${getStatusColor(order.status)} border`}>
                        {getStatusIcon(order.status)}
                        <span className="ml-1 capitalize">{order.status}</span>
                      </Badge>
                    </div>

                    <div className="flex items-center gap-4 text-sm text-gray-600">
                      <span>Placed on {formatDate(order.placedAt)}</span>
                      <Separator orientation="vertical" className="h-4" />
                      <span>{order.customer.name}</span>
                      <Separator orientation="vertical" className="h-4" />
                      <span>{order.items.reduce((sum, item) => sum + item.quantity, 0)} item(s)</span>
                    </div>

                    <div className="flex items-center gap-6">
                      <div className="text-sm">
                        <span className="text-gray-600">Total: </span>
                        <span className="font-semibold text-gray-900">₹{order.total.toLocaleString()}</span>
                      </div>
                      {order.trackingNumber && (
                        <div className="text-sm">
                          <span className="text-gray-600">Tracking: </span>
                          <span className="font-mono text-blue-600">{order.trackingNumber}</span>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => setSelectedOrder(order)}
                          className="hover:bg-orange-50"
                        >
                          <Eye className="w-4 h-4 mr-2" />
                          View Details
                        </Button>
                      </DialogTrigger>
                    </Dialog>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredOrders.length === 0 && (
          <Card className="border-2 border-gray-200">
            <CardContent className="p-12 text-center">
              <ShoppingBag className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">No orders found</h3>
              <p className="text-gray-600">Try adjusting your search or filter criteria.</p>
            </CardContent>
          </Card>
        )}

        {/* Order Details Dialog */}
        {selectedOrder && (
          <Dialog open={!!selectedOrder} onOpenChange={() => setSelectedOrder(null)}>
            <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle className="text-2xl flex items-center gap-3">
                  Order #{selectedOrder.orderNumber}
                  <Badge className={`${getStatusColor(selectedOrder.status)} border`}>
                    {getStatusIcon(selectedOrder.status)}
                    <span className="ml-1 capitalize">{selectedOrder.status}</span>
                  </Badge>
                </DialogTitle>
              </DialogHeader>

              <div className="space-y-6">
                {/* Customer Information */}
                <Card className="border-2 border-blue-200 bg-blue-50">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-lg flex items-center gap-2">
                      <User className="w-5 h-5 text-blue-600" />
                      Customer Information
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex items-center gap-3">
                      <Avatar className="w-12 h-12">
                        <AvatarImage src={selectedOrder.customer.avatar || "/placeholder.svg"} />
                        <AvatarFallback className="bg-blue-200 text-blue-800">
                          {selectedOrder.customer.name
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-semibold text-gray-900">{selectedOrder.customer.name}</p>
                        <p className="text-sm text-gray-600">Customer ID: {selectedOrder.customer.id}</p>
                      </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <div className="flex items-center gap-2">
                        <Mail className="w-4 h-4 text-gray-500" />
                        <span className="text-sm">{selectedOrder.customer.email}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Phone className="w-4 h-4 text-gray-500" />
                        <span className="text-sm">{selectedOrder.customer.phone}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Shipping Address */}
                <Card className="border-2 border-green-200 bg-green-50">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-lg flex items-center gap-2">
                      <MapPin className="w-5 h-5 text-green-600" />
                      Shipping Address
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-sm space-y-1">
                      <p className="font-medium">{selectedOrder.shippingAddress.street}</p>
                      <p>
                        {selectedOrder.shippingAddress.city}, {selectedOrder.shippingAddress.state}
                      </p>
                      <p>
                        {selectedOrder.shippingAddress.zipCode}, {selectedOrder.shippingAddress.country}
                      </p>
                    </div>
                  </CardContent>
                </Card>

                {/* Order Items */}
                <Card className="border-2 border-purple-200 bg-purple-50">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-lg flex items-center gap-2">
                      <Package className="w-5 h-5 text-purple-600" />
                      Order Items
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {selectedOrder.items.map((item) => (
                      <div key={item.id} className="bg-white rounded-lg p-4 border border-purple-200">
                        <div className="flex flex-col md:flex-row gap-4">
                          <div className="flex gap-4">
                            <div className="space-y-2">
                              <p className="text-xs font-medium text-gray-600">Product Template</p>
                              <img
                                src={item.templateImage || "/placeholder.svg"}
                                alt="Product template"
                                className="w-20 h-20 object-cover rounded border-2 border-gray-200"
                              />
                            </div>
                            {item.customerImage && (
                              <div className="space-y-2">
                                <p className="text-xs font-medium text-orange-600 flex items-center gap-1">
                                  <ImageIcon className="w-3 h-3" />
                                  Customer Photo
                                </p>
                                <img
                                  src={item.customerImage || "/placeholder.svg"}
                                  alt="Customer uploaded"
                                  className="w-20 h-20 object-cover rounded border-2 border-orange-300"
                                />
                              </div>
                            )}
                          </div>
                          <div className="flex-1 space-y-2">
                            <h4 className="font-semibold text-gray-900">{item.name}</h4>
                            <div className="flex flex-wrap gap-4 text-sm text-gray-600">
                              <span>Size: {item.size}</span>
                              <span>Material: {item.material}</span>
                              <span>Quantity: {item.quantity}</span>
                            </div>
                            <p className="text-lg font-semibold text-gray-900">
                              ₹{(item.price * item.quantity).toLocaleString()}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>

                {/* Payment Information */}
                <Card className="border-2 border-orange-200 bg-orange-50">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-lg flex items-center gap-2">
                      <CreditCard className="w-5 h-5 text-orange-600" />
                      Payment Information
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div>
                        <p className="text-sm text-gray-600">Payment Method</p>
                        <p className="font-semibold">{selectedOrder.paymentMethod}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600">Payment Status</p>
                        <Badge
                          className={`${
                            selectedOrder.paymentStatus === "paid"
                              ? "bg-green-100 text-green-800"
                              : selectedOrder.paymentStatus === "pending"
                                ? "bg-yellow-100 text-yellow-800"
                                : selectedOrder.paymentStatus === "failed"
                                  ? "bg-red-100 text-red-800"
                                  : "bg-blue-100 text-blue-800"
                          }`}
                        >
                          {selectedOrder.paymentStatus}
                        </Badge>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600">Total Amount</p>
                        <p className="text-xl font-bold text-gray-900">₹{selectedOrder.total.toLocaleString()}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Order Timeline */}
                <Card className="border-2 border-gray-200">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-lg flex items-center gap-2">
                      <Calendar className="w-5 h-5 text-gray-600" />
                      Order Timeline
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="space-y-3">
                      <div className="flex items-center gap-3">
                        <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                        <div>
                          <p className="font-medium">Order Placed</p>
                          <p className="text-sm text-gray-600">{formatDate(selectedOrder.placedAt)}</p>
                        </div>
                      </div>
                      {selectedOrder.shippedAt && (
                        <div className="flex items-center gap-3">
                          <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                          <div>
                            <p className="font-medium">Order Shipped</p>
                            <p className="text-sm text-gray-600">{formatDate(selectedOrder.shippedAt)}</p>
                            {selectedOrder.trackingNumber && (
                              <p className="text-sm text-blue-600 font-mono">
                                Tracking: {selectedOrder.trackingNumber}
                              </p>
                            )}
                          </div>
                        </div>
                      )}
                      {selectedOrder.deliveredAt && (
                        <div className="flex items-center gap-3">
                          <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                          <div>
                            <p className="font-medium">Order Delivered</p>
                            <p className="text-sm text-gray-600">{formatDate(selectedOrder.deliveredAt)}</p>
                          </div>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>

                {/* Customer Review */}
                {selectedOrder.rating && selectedOrder.review && (
                  <Card className="border-2 border-yellow-200 bg-yellow-50">
                    <CardHeader className="pb-3">
                      <CardTitle className="text-lg flex items-center gap-2">
                        <Star className="w-5 h-5 text-yellow-600" />
                        Customer Review
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="flex items-center gap-2">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`w-4 h-4 ${
                              i < selectedOrder.rating! ? "text-yellow-400 fill-current" : "text-gray-300"
                            }`}
                          />
                        ))}
                        <span className="text-sm text-gray-600">({selectedOrder.rating}/5)</span>
                      </div>
                      <p className="text-gray-700 italic">"{selectedOrder.review}"</p>
                    </CardContent>
                  </Card>
                )}

                {/* Notes */}
                {selectedOrder.notes && (
                  <Card className="border-2 border-gray-200">
                    <CardHeader className="pb-3">
                      <CardTitle className="text-lg">Order Notes</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-gray-700">{selectedOrder.notes}</p>
                    </CardContent>
                  </Card>
                )}
              </div>
            </DialogContent>
          </Dialog>
        )}
      </div>
    </div>
  )
}
