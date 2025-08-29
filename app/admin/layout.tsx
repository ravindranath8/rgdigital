"use client"

import type React from "react"

import { AdminAuthProvider } from "@/contexts/admin-auth-context"
import { AdminRouteGuard } from "@/components/admin-route-guard"
import { Button } from "@/components/ui/button"
import { LogOut, Shield, Package, BarChart3, Settings } from "lucide-react"
import { useAdminAuth } from "@/contexts/admin-auth-context"
import Link from "next/link"
import { usePathname } from "next/navigation"

function AdminLayoutContent({ children }: { children: React.ReactNode }) {
  const { admin, logout } = useAdminAuth()
  const pathname = usePathname()

  const navigation = [
    { name: "Orders", href: "/admin/my-orders", icon: Package },
    { name: "Analytics", href: "/admin/analytics", icon: BarChart3 },
    { name: "Settings", href: "/admin/settings", icon: Settings },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-red-50 to-pink-50">
      {/* Admin Header */}
      <header className="bg-white shadow-sm border-b sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <Shield className="w-8 h-8 text-orange-600" />
                <div>
                  <h1 className="text-xl font-bold text-gray-900">OMGS Admin</h1>
                  <p className="text-xs text-gray-600">Administration Panel</p>
                </div>
              </div>

              <nav className="hidden md:flex items-center gap-1 ml-8">
                {navigation.map((item) => {
                  const isActive = pathname === item.href
                  return (
                    <Link key={item.name} href={item.href}>
                      <Button
                        variant={isActive ? "default" : "ghost"}
                        size="sm"
                        className={isActive ? "bg-gradient-to-r from-orange-500 to-red-500" : ""}
                      >
                        <item.icon className="w-4 h-4 mr-2" />
                        {item.name}
                      </Button>
                    </Link>
                  )
                })}
              </nav>
            </div>

            <div className="flex items-center gap-4">
              <div className="text-right">
                <p className="text-sm font-medium text-gray-900">{admin?.name}</p>
                <p className="text-xs text-gray-600">{admin?.role}</p>
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={logout}
                className="hover:bg-red-50 hover:border-red-200 hover:text-red-600 bg-transparent"
              >
                <LogOut className="w-4 h-4 mr-2" />
                Logout
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">{children}</main>
    </div>
  )
}

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <AdminAuthProvider>
      <AdminRouteGuard>
        <AdminLayoutContent>{children}</AdminLayoutContent>
      </AdminRouteGuard>
    </AdminAuthProvider>
  )
}
