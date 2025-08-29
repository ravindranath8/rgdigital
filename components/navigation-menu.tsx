"use client"

import { useState } from "react"
import Link from "next/link"
import { X, ChevronRight, Home, ShoppingBag, Upload, User, HelpCircle, Phone, Info } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useAuth } from "@/contexts/auth-context"
import { useCart } from "@/contexts/cart-context"

interface NavigationMenuProps {
  isOpen: boolean
  onClose: () => void
}

const menuItems = [
  {
    title: "Home",
    href: "/",
    icon: Home,
  },
  {
    title: "Shop",
    icon: ShoppingBag,
    submenu: [
      { title: "All Products", href: "/shop" },
      { title: "Round Acrylic Photos", href: "/shop?category=round" },
      { title: "Square Acrylic Photos", href: "/shop?category=square" },
      { title: "Landscape Acrylic Photos", href: "/shop?category=landscape" },
      { title: "Portrait Acrylic Photos", href: "/shop?category=portrait" },
      { title: "Premium Collection", href: "/shop?category=premium" },
    ],
  },
  {
    title: "Wall Photos",
    icon: ShoppingBag,
    submenu: [
      { title: "All Wall Photos", href: "/product/wall-photo" },
      { title: "Portrait Wall Photos", href: "/product/wall-photo?filter=portrait" },
      { title: "Landscape Wall Photos", href: "/product/wall-photo?filter=landscape" },
      { title: "Square Wall Photos", href: "/product/wall-photo?filter=square" },
      { title: "Collage Wall Photos", href: "/product/wall-photo?filter=collage" },
      { title: "Couple Wall Photos", href: "/product/wall-photo?filter=couple" },
      { title: "Baby Birth Wall Photos", href: "/product/wall-photo?filter=baby-birth" },
      { title: "Dual Border Collection", href: "/product/wall-photo?filter=dual-border" },
    ],
  },
  {
    title: "Upload Photo",
    href: "/upload",
    icon: Upload,
  },
  {
    title: "Account",
    icon: User,
    submenu: [
      { title: "My Profile", href: "/profile" },
      { title: "My Orders", href: "/orders" },
      { title: "Wishlist", href: "/wishlist" },
      { title: "Address Book", href: "/addresses" },
    ],
  },
  {
    title: "Support",
    icon: HelpCircle,
    submenu: [
      { title: "Help Center", href: "/help" },
      { title: "Size Guide", href: "/size-guide" },
      { title: "Shipping Info", href: "/shipping" },
      { title: "Returns & Refunds", href: "/returns" },
      { title: "Track Order", href: "/track-order" },
      { title: "Contact Us", href: "/contact" },
    ],
  },
  {
    title: "About",
    icon: Info,
    submenu: [
      { title: "About RgDigital", href: "/about" },
      { title: "Our Story", href: "/our-story" },
      { title: "Quality Promise", href: "/quality" },
      { title: "Reviews", href: "/reviews" },
      { title: "Blog", href: "/blog" },
    ],
  },
]

export function NavigationMenu({ isOpen, onClose }: NavigationMenuProps) {
  const [expandedItem, setExpandedItem] = useState<string | null>(null)
  const { user, logout } = useAuth()
  const { itemCount, total } = useCart()

  const toggleSubmenu = (title: string) => {
    setExpandedItem(expandedItem === title ? null : title)
  }

  const handleLinkClick = () => {
    onClose()
    setExpandedItem(null)
  }

  return (
    <>
      {/* Overlay */}
      {isOpen && <div className="fixed inset-0 bg-black/60 z-40" onClick={onClose} />}

      {/* Navigation Menu Drawer */}
      <div
        className={`fixed top-0 left-0 h-full w-80 bg-gradient-to-b from-rose-50 via-amber-50 to-emerald-50 shadow-xl transform transition-transform duration-300 ease-in-out z-50 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b bg-gradient-to-r from-rose-600 via-fuchsia-500 to-amber-400 text-white">
          <div className="flex items-center gap-3">
            <div className="bg-gradient-to-r from-amber-300 to-rose-300 text-rose-900 px-3 py-1 font-bold text-lg rounded ring-1 ring-white/30">
              RgDigital
            </div>
            <span className="text-sm">Menu</span>
          </div>
          <Button variant="ghost" size="sm" onClick={onClose} className="text-white hover:bg-white/20 rounded-lg">
            <X className="w-5 h-5" />
          </Button>
        </div>

        {/* User Info */}
        {user && (
          <div className="p-4 bg-gradient-to-r from-amber-100 to-rose-100 border-b">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-r from-rose-400 to-fuchsia-400 rounded-full flex items-center justify-center">
                <User className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="font-semibold text-rose-900">{user.name}</p>
                <p className="text-sm text-rose-700">{user.email}</p>
              </div>
            </div>
          </div>
        )}

        {/* Cart Summary */}
        <div className="p-4 bg-gradient-to-r from-rose-100 to-amber-100 border-b">
          <Link href="/cart" onClick={handleLinkClick} className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <ShoppingBag className="w-5 h-5 text-rose-600" />
              <span className="font-medium text-rose-900">Shopping Cart</span>
            </div>
            <div className="text-right">
              <p className="font-semibold text-rose-700">₹{total}</p>
              <p className="text-xs text-rose-600">{itemCount} items</p>
            </div>
          </Link>
        </div>

        {/* Navigation Items */}
        <div className="flex-1 overflow-y-auto">
          <nav className="p-2">
            {menuItems.map((item) => (
              <div key={item.title} className="mb-1">
                {item.submenu ? (
                  <>
                    <button
                      onClick={() => toggleSubmenu(item.title)}
                      className="w-full flex items-center justify-between p-3 text-left hover:bg-gradient-to-r hover:from-amber-100 hover:to-rose-100 rounded-lg transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <item.icon className="w-5 h-5 text-rose-600" />
                        <span className="font-medium text-rose-900">{item.title}</span>
                      </div>
                      <ChevronRight
                        className={`w-4 h-4 text-amber-500 transition-transform ${
                          expandedItem === item.title ? "rotate-90" : ""
                        }`}
                      />
                    </button>
                    {expandedItem === item.title && (
                      <div className="ml-8 mt-1 space-y-1">
                        {item.submenu.map((subItem) => (
                          <Link
                            key={subItem.title}
                            href={subItem.href}
                            onClick={handleLinkClick}
                            className="block p-2 text-sm text-rose-700 hover:text-rose-700 hover:bg-amber-100 rounded transition-colors"
                          >
                            {subItem.title}
                          </Link>
                        ))}
                      </div>
                    )}
                  </>
                ) : (
                  <Link
                    href={item.href!}
                    onClick={handleLinkClick}
                    className="flex items-center gap-3 p-3 hover:bg-gradient-to-r hover:from-amber-100 hover:to-rose-100 rounded-lg transition-colors"
                  >
                    <item.icon className="w-5 h-5 text-rose-600" />
                    <span className="font-medium text-rose-900">{item.title}</span>
                  </Link>
                )}
              </div>
            ))}
          </nav>
        </div>

        {/* Footer */}
        <div className="border-t p-4 space-y-3 bg-gradient-to-r from-rose-50 to-amber-50">
          {!user ? (
            <div className="space-y-2">
              <Button
                asChild
                className="w-full bg-gradient-to-r from-rose-500 to-amber-500 hover:from-rose-600 hover:to-amber-600"
              >
                <Link href="/login" onClick={handleLinkClick}>
                  Login
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                className="w-full border-rose-300 text-rose-700 hover:bg-rose-100 bg-transparent"
              >
                <Link href="/register" onClick={handleLinkClick}>
                  Create Account
                </Link>
              </Button>
            </div>
          ) : (
            <Button
              onClick={() => {
                logout()
                handleLinkClick()
              }}
              variant="outline"
              className="w-full border-rose-300 text-rose-700 hover:bg-rose-100"
            >
              Logout
            </Button>
          )}

          <div className="flex items-center justify-center gap-4 pt-3 border-t border-amber-200">
            <Link href="/contact" onClick={handleLinkClick} className="flex items-center gap-2 text-sm text-rose-600">
              <Phone className="w-4 h-4" />
              Contact
            </Link>
            <Link href="/help" onClick={handleLinkClick} className="flex items-center gap-2 text-sm text-rose-600">
              <HelpCircle className="w-4 h-4" />
              Help
            </Link>
          </div>
        </div>
      </div>
    </>
  )
}
