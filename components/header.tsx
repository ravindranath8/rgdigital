"use client"
import Link from "next/link"
import { Menu, ShoppingCart, User, Search } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useAuth } from "@/contexts/auth-context"
import { useCart } from "@/contexts/cart-context"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { NavigationMenu } from "./navigation-menu"
import { useState } from "react"

export function Header() {
  const { user, logout } = useAuth()
  const { total, itemCount } = useCart()
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <>
      {/* Top Banner - refreshed vibrant gradient */}
      <div className="bg-gradient-to-r from-rose-600 via-fuchsia-500 to-amber-400 text-white text-xs py-2 px-4 flex justify-between items-center">
        <span>5M + AI Backgrounds removed</span>
        <span className="font-semibold">India&apos;s No #1 Digital Printing Store</span>
        <span>Premium quality acrylic photo printing</span>
      </div>

      {/* Header - candy sunset gradient */}
      <header className="bg-gradient-to-r from-rose-600 via-fuchsia-500 to-amber-400 text-white py-3 px-4 shadow-lg">
        <div className="flex items-center justify-between max-w-7xl mx-auto">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsMenuOpen(true)}
              className="text-white hover:bg-white/20 p-2 rounded-xl"
              aria-label="Open menu"
            >
              <Menu className="w-6 h-6" />
            </Button>
            <Link href="/" className="flex items-center">
              <div className="bg-gradient-to-r from-amber-300 to-rose-300 text-rose-900 px-4 py-2 font-extrabold text-lg rounded-xl shadow-md ring-1 ring-white/30">
                RgDigital
              </div>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-6">
            <Link href="/shop" className="hover:text-amber-100 transition-colors font-medium">
              Shop
            </Link>
            <Link href="/product/wall-photo" className="hover:text-amber-100 transition-colors font-medium">
              Wall Photos
            </Link>
            <Link href="/upload" className="hover:text-amber-100 transition-colors font-medium">
              Upload Photo
            </Link>
            <Link href="/about" className="hover:text-amber-100 transition-colors font-medium">
              About
            </Link>
            <Link href="/contact" className="hover:text-amber-100 transition-colors font-medium">
              Contact
            </Link>
          </nav>

          {/* Search Bar - Desktop */}
          <div className="hidden md:flex items-center gap-4 flex-1 max-w-md mx-6">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-rose-200" />
              <Input
                placeholder="Search products..."
                className="pl-10 bg-white/20 border-white/30 text-white placeholder-rose-100 focus:border-amber-300 focus:bg-white/30 rounded-xl"
              />
            </div>
          </div>

          <div className="flex items-center gap-4">
            {/* Cart */}
            <Link href="/cart" className="flex items-center gap-2 hover:text-amber-100 transition-colors">
              <div className="relative">
                <ShoppingCart className="w-5 h-5" />
                {itemCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-gradient-to-r from-amber-300 to-rose-400 text-rose-900 text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold shadow-sm">
                    {itemCount}
                  </span>
                )}
              </div>
              <span className="text-sm hidden sm:block font-medium">Cart / ₹{total}</span>
            </Link>

            {/* User Menu */}
            {user ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="outline"
                    size="sm"
                    className="bg-white/20 border-white/30 text-white hover:bg-white hover:text-rose-600 rounded-xl"
                  >
                    <User className="w-4 h-4 mr-2" />
                    <span className="hidden sm:inline">{user.name}</span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-48 rounded-xl">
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
                className="bg-white/20 border-white/30 text-white hover:bg-white hover:text-rose-600 rounded-xl"
              >
                <Link href="/login">Login</Link>
              </Button>
            )}
          </div>
        </div>

        {/* Mobile Search Bar */}
        <div className="md:hidden mt-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-rose-200" />
            <Input
              placeholder="Search products..."
              className="pl-10 bg-white/20 border-white/30 text-white placeholder-rose-100 focus:border-amber-300 rounded-xl"
            />
          </div>
        </div>
      </header>

      {/* Navigation Menu */}
      <NavigationMenu isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />
    </>
  )
}
