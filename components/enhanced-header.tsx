"use client"
import Link from "next/link"
import { Menu, ShoppingCart, User, Search, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useAuth } from "@/contexts/auth-context"
import { useCart } from "@/contexts/cart-context"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { NavigationMenu } from "./navigation-menu"
import { AdSpace } from "./ad-space"
import { useState } from "react"

export function EnhancedHeader() {
  const { user, logout } = useAuth()
  const { total, itemCount } = useCart()
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <>
      {/* Top Banner - more vibrant with balanced contrast */}
      <div className="bg-gradient-to-r from-rose-600 via-fuchsia-500 to-amber-400 text-white text-sm py-3 px-4 shadow-lg">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-amber-200" />
            <span className="font-medium">5M+ AI Backgrounds removed</span>
          </div>
          <div className="hidden md:flex items-center gap-2">
            <span className="font-bold text-amber-100">India&apos;s No #1 Digital Printing Store</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm">Premium quality acrylic photo printing</span>
            <Sparkles className="w-4 h-4 text-amber-200" />
          </div>
        </div>
      </div>

      {/* Header Ad Space - soft multi-hue wash */}
      <div className="bg-gradient-to-r from-amber-50 via-rose-50 to-fuchsia-50 py-4 px-4 border-b border-rose-200">
        <div className="max-w-7xl mx-auto flex justify-center">
          <AdSpace position="header" size="large" />
        </div>
      </div>

      {/* Main Header - candy sunset gradient */}
      <header className="bg-gradient-to-r from-rose-600 via-fuchsia-500 to-amber-400 text-white py-4 px-4 shadow-2xl relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent transform skew-x-12"></div>
        </div>

        <div className="relative max-w-7xl mx-auto">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-6">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsMenuOpen(true)}
                className="text-white hover:bg-white/20 p-3 rounded-xl transition-all duration-300 hover:scale-105"
                aria-label="Open menu"
              >
                <Menu className="w-6 h-6" />
              </Button>
              <Link href="/" className="flex items-center group">
                <div className="bg-gradient-to-r from-amber-300 to-rose-300 text-rose-900 px-6 py-3 font-extrabold text-xl rounded-2xl shadow-lg group-hover:shadow-xl transition-all duration-300 group-hover:scale-105 ring-1 ring-white/30">
                  <span className="bg-gradient-to-r from-rose-700 to-rose-900 bg-clip-text text-transparent">
                    RgDigital
                  </span>
                </div>
              </Link>
            </div>

            {/* Enhanced Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-8">
              {[
                { href: "/shop", label: "Shop" },
                { href: "/product/wall-photo", label: "Wall Photos" },
                { href: "/upload", label: "Upload Photo" },
                { href: "/about", label: "About" },
                { href: "/contact", label: "Contact" },
              ].map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="relative font-semibold text-lg hover:text-amber-100 transition-all duration-300 group"
                >
                  {item.label}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-amber-200 transition-all duration-300 group-hover:w-full"></span>
                </Link>
              ))}
            </nav>

            {/* Enhanced Search Bar */}
            <div className="hidden md:flex items-center gap-4 flex-1 max-w-md mx-8">
              <div className="relative flex-1">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-rose-200" />
                <Input
                  placeholder="Search amazing products..."
                  className="pl-12 pr-4 py-3 bg-white/20 border-white/30 text-white placeholder-rose-100 focus:border-amber-300 focus:bg-white/30 rounded-xl backdrop-blur-sm"
                />
              </div>
            </div>

            <div className="flex items-center gap-6">
              {/* Enhanced Cart */}
              <Link
                href="/cart"
                className="flex items-center gap-3 hover:text-amber-100 transition-all duration-300 group"
              >
                <div className="relative">
                  <div className="p-2 bg-white/20 rounded-xl group-hover:bg-white/30 transition-all duration-300">
                    <ShoppingCart className="w-6 h-6" />
                  </div>
                  {itemCount > 0 && (
                    <span className="absolute -top-2 -right-2 bg-gradient-to-r from-amber-300 to-rose-400 text-rose-900 text-sm rounded-full w-6 h-6 flex items-center justify-center font-bold shadow-lg">
                      {itemCount}
                    </span>
                  )}
                </div>
                <div className="hidden sm:block">
                  <div className="text-sm font-medium">Cart</div>
                  <div className="text-xs text-amber-100">₹{total}</div>
                </div>
              </Link>

              {/* Enhanced User Menu */}
              {user ? (
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button
                      variant="outline"
                      size="sm"
                      className="bg-white/20 border-white/30 text-white hover:bg-white hover:text-rose-600 px-4 py-2 rounded-xl font-semibold transition-all duration-300 hover:scale-105"
                    >
                      <User className="w-4 h-4 mr-2" />
                      <span className="hidden sm:inline">{user.name}</span>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-48 bg-white/95 backdrop-blur-sm rounded-xl">
                    <DropdownMenuItem asChild>
                      <Link href="/profile" className="flex items-center gap-2">
                        <User className="w-4 h-4" />
                        Profile
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link href="/orders" className="flex items-center gap-2">
                        <ShoppingCart className="w-4 h-4" />
                        Orders
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link href="/wishlist" className="flex items-center gap-2">
                        <User className="w-4 h-4" />
                        Wishlist
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={logout} className="text-rose-600">
                      Logout
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              ) : (
                <Button
                  asChild
                  variant="outline"
                  size="sm"
                  className="bg-white/20 border-white/30 text-white hover:bg-white hover:text-rose-600 px-6 py-2 rounded-xl font-semibold transition-all duration-300 hover:scale-105"
                >
                  <Link href="/login">Login</Link>
                </Button>
              )}
            </div>
          </div>

          {/* Enhanced Mobile Search */}
          <div className="md:hidden mt-4">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-rose-200" />
              <Input
                placeholder="Search amazing products..."
                className="pl-12 pr-4 py-3 bg-white/20 border-white/30 text-white placeholder-rose-100 focus:border-amber-300 rounded-xl backdrop-blur-sm"
              />
            </div>
          </div>
        </div>
      </header>

      {/* Navigation Menu */}
      <NavigationMenu isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />
    </>
  )
}
