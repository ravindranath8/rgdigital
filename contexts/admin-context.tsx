"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"
import { useRouter } from "next/navigation"

interface AdminUser {
  id: string
  username: string
  role: string
}

interface Order {
  id: string
  userId: string
  userName: string
  userEmail: string
  userPhone: string
  items: Array<{
    id: string
    name: string
    size: string
    format: string
    quantity: number
    price: number
    image: string
  }>
  shippingAddress: {
    fullName: string
    address: string
    city: string
    state: string
    pincode: string
  }
  paymentMethod: string
  status: "pending" | "processing" | "shipped" | "delivered" | "cancelled"
  total: number
  tax: number
  finalTotal: number
  orderDate: string
  estimatedDelivery: string
  trackingNumber?: string
}

interface AdminContextType {
  admin: AdminUser | null
  login: (adminId: string, password: string) => Promise<boolean>
  logout: () => void
  isLoading: boolean
  orders: Order[]
  totalOrders: number
  fetchOrders: () => Promise<void>
  updateOrderStatus: (orderId: string, status: Order["status"]) => Promise<void>
  isAdminLoggedIn: boolean
  adminLogin: (email: string, password: string) => Promise<boolean>
  adminLogout: () => void
  checkAdminAuth: () => boolean
}

const AdminContext = createContext<AdminContextType | undefined>(undefined)

// Mock admin credentials (in production, this would be handled by a secure backend)
const ADMIN_CREDENTIALS = {
  adminId: "admin@rgdigital.in",
  password: "RgDigital@2024!",
  email: "admin@rgdigital.in",
}

// Mock orders data (in production, this would come from a database)
const mockOrders: Order[] = [
  {
    id: "OMGS123456789",
    userId: "user1",
    userName: "Priya Sharma",
    userEmail: "priya.sharma@email.com",
    userPhone: "+91 9876543210",
    items: [
      {
        id: "1",
        name: "Round Acrylic Photo",
        size: "8 inch",
        format: "Round",
        quantity: 1,
        price: 799,
        image: "/placeholder.svg?height=100&width=100",
      },
    ],
    shippingAddress: {
      fullName: "Priya Sharma",
      address: "123 Marine Drive, Apartment 5B",
      city: "Mumbai",
      state: "Maharashtra",
      pincode: "400001",
    },
    paymentMethod: "upi",
    status: "processing",
    total: 799,
    tax: 144,
    finalTotal: 943,
    orderDate: "2024-01-20T10:30:00Z",
    estimatedDelivery: "2024-01-27T00:00:00Z",
    trackingNumber: "BD123456789IN",
  },
  {
    id: "OMGS987654321",
    userId: "user2",
    userName: "Rajesh Kumar",
    userEmail: "rajesh.kumar@email.com",
    userPhone: "+91 9876543211",
    items: [
      {
        id: "2",
        name: "Square Acrylic Photo",
        size: "10x10 inch",
        format: "Square",
        quantity: 2,
        price: 1049,
        image: "/placeholder.svg?height=100&width=100",
      },
      {
        id: "3",
        name: "Landscape Acrylic Photo",
        size: "12x9 inch",
        format: "Landscape",
        quantity: 1,
        price: 1099,
        image: "/placeholder.svg?height=100&width=100",
      },
    ],
    shippingAddress: {
      fullName: "Rajesh Kumar",
      address: "456 Connaught Place, Block A",
      city: "New Delhi",
      state: "Delhi",
      pincode: "110001",
    },
    paymentMethod: "card",
    status: "shipped",
    total: 3197,
    tax: 575,
    finalTotal: 3772,
    orderDate: "2024-01-18T14:15:00Z",
    estimatedDelivery: "2024-01-25T00:00:00Z",
    trackingNumber: "BD987654321IN",
  },
  {
    id: "OMGS456789123",
    userId: "user3",
    userName: "Anita Patel",
    userEmail: "anita.patel@email.com",
    userPhone: "+91 9876543212",
    items: [
      {
        id: "4",
        name: "Portrait Acrylic Photo",
        size: "12x16 inch",
        format: "Portrait",
        quantity: 1,
        price: 1499,
        image: "/placeholder.svg?height=100&width=100",
      },
    ],
    shippingAddress: {
      fullName: "Anita Patel",
      address: "789 MG Road, Koramangala",
      city: "Bangalore",
      state: "Karnataka",
      pincode: "560034",
    },
    paymentMethod: "netbanking",
    status: "delivered",
    total: 1499,
    tax: 270,
    finalTotal: 1769,
    orderDate: "2024-01-15T09:45:00Z",
    estimatedDelivery: "2024-01-22T00:00:00Z",
    trackingNumber: "BD456789123IN",
  },
  {
    id: "OMGS789123456",
    userId: "user4",
    userName: "Sanjay Gupta",
    userEmail: "sanjay.gupta@email.com",
    userPhone: "+91 9876543213",
    items: [
      {
        id: "5",
        name: "Clear Background Acrylic",
        size: "10x10 inch",
        format: "Clear",
        quantity: 3,
        price: 1199,
        image: "/placeholder.svg?height=100&width=100",
      },
    ],
    shippingAddress: {
      fullName: "Sanjay Gupta",
      address: "321 Park Street, Sector 15",
      city: "Pune",
      state: "Maharashtra",
      pincode: "411001",
    },
    paymentMethod: "cod",
    status: "pending",
    total: 3597,
    tax: 647,
    finalTotal: 4244,
    orderDate: "2024-01-22T16:20:00Z",
    estimatedDelivery: "2024-01-29T00:00:00Z",
  },
  {
    id: "OMGS321654987",
    userId: "user5",
    userName: "Meera Singh",
    userEmail: "meera.singh@email.com",
    userPhone: "+91 9876543214",
    items: [
      {
        id: "1",
        name: "Round Acrylic Photo",
        size: "6 inch",
        format: "Round",
        quantity: 4,
        price: 599,
        image: "/placeholder.svg?height=100&width=100",
      },
      {
        id: "2",
        name: "Square Acrylic Photo",
        size: "8x8 inch",
        format: "Square",
        quantity: 2,
        price: 849,
        image: "/placeholder.svg?height=100&width=100",
      },
    ],
    shippingAddress: {
      fullName: "Meera Singh",
      address: "654 Civil Lines, Model Town",
      city: "Chandigarh",
      state: "Chandigarh",
      pincode: "160001",
    },
    paymentMethod: "upi",
    status: "processing",
    total: 4094,
    tax: 737,
    finalTotal: 4831,
    orderDate: "2024-01-19T11:10:00Z",
    estimatedDelivery: "2024-01-26T00:00:00Z",
    trackingNumber: "BD321654987IN",
  },
]

export function AdminProvider({ children }: { children: ReactNode }) {
  const [admin, setAdmin] = useState<AdminUser | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [orders, setOrders] = useState<Order[]>([])
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false)
  const router = useRouter()

  useEffect(() => {
    // Check for stored admin session
    const storedAdmin = localStorage.getItem("rgdigital_admin")
    if (storedAdmin) {
      setAdmin(JSON.parse(storedAdmin))
      setIsAdminLoggedIn(true)
    }
    setIsLoading(false)
  }, [])

  const login = async (adminId: string, password: string): Promise<boolean> => {
    setIsLoading(true)

    // Simulate API call delay
    await new Promise((resolve) => setTimeout(resolve, 1000))

    // Verify credentials
    if (adminId === ADMIN_CREDENTIALS.adminId && password === ADMIN_CREDENTIALS.password) {
      const adminUser = {
        id: "admin1",
        username: adminId,
        role: "super_admin",
      }

      setAdmin(adminUser)
      localStorage.setItem("rgdigital_admin", JSON.stringify(adminUser))
      setIsAdminLoggedIn(true)
      setIsLoading(false)
      return true
    }

    setIsLoading(false)
    return false
  }

  const logout = () => {
    setAdmin(null)
    setOrders([])
    setIsAdminLoggedIn(false)
    localStorage.removeItem("rgdigital_admin")
    router.push("/admin/login")
  }

  const fetchOrders = async (): Promise<void> => {
    setIsLoading(true)

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000))

    // Sort orders by date (newest first)
    const sortedOrders = [...mockOrders].sort(
      (a, b) => new Date(b.orderDate).getTime() - new Date(a.orderDate).getTime(),
    )

    setOrders(sortedOrders)
    setIsLoading(false)
  }

  const updateOrderStatus = async (orderId: string, status: Order["status"]): Promise<void> => {
    setIsLoading(true)

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 500))

    setOrders((prevOrders) => prevOrders.map((order) => (order.id === orderId ? { ...order, status } : order)))

    setIsLoading(false)
  }

  const adminLogin = async (email: string, password: string): Promise<boolean> => {
    if (email === ADMIN_CREDENTIALS.email && password === ADMIN_CREDENTIALS.password) {
      setIsAdminLoggedIn(true)
      localStorage.setItem("admin_token", "admin_authenticated")
      return true
    }
    return false
  }

  const checkAdminAuth = (): boolean => {
    const adminToken = localStorage.getItem("admin_token")
    return adminToken === "admin_authenticated"
  }

  const adminLogout = () => {
    setIsAdminLoggedIn(false)
    localStorage.removeItem("admin_token")
    router.push("/admin/login")
  }

  return (
    <AdminContext.Provider
      value={{
        admin,
        login,
        logout,
        isLoading,
        orders,
        totalOrders: orders.length,
        fetchOrders,
        updateOrderStatus,
        isAdminLoggedIn,
        adminLogin,
        adminLogout,
        checkAdminAuth,
      }}
    >
      {children}
    </AdminContext.Provider>
  )
}

export function useAdmin() {
  const context = useContext(AdminContext)
  if (context === undefined) {
    throw new Error("useAdmin must be used within an AdminProvider")
  }
  return context
}
