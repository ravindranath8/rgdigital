import Link from "next/link"
import { Facebook, Twitter, Instagram, Youtube, Mail, Phone, MapPin, Heart } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { AdSpace } from "./ad-space"

export function EnhancedFooter() {
  const footerSections = [
    {
      title: "Products",
      links: [
        { name: "Acrylic Photos", href: "/shop" },
        { name: "Wall Photos", href: "/product/wall-photo" },
        { name: "Custom Prints", href: "/upload" },
        { name: "Premium Collection", href: "/shop?category=premium" },
      ],
    },
    {
      title: "Support",
      links: [
        { name: "Help Center", href: "/help" },
        { name: "Track Order", href: "/track-order" },
        { name: "Size Guide", href: "/size-guide" },
        { name: "Contact Us", href: "/contact" },
      ],
    },
    {
      title: "Company",
      links: [
        { name: "About Us", href: "/about" },
        { name: "Our Story", href: "/our-story" },
        { name: "Careers", href: "/careers" },
        { name: "Press", href: "/press" },
      ],
    },
    {
      title: "Legal",
      links: [
        { name: "Privacy Policy", href: "/privacy" },
        { name: "Terms of Service", href: "/terms" },
        { name: "Return Policy", href: "/returns" },
        { name: "Shipping Info", href: "/shipping" },
      ],
    },
  ]

  const socialLinks = [
    { icon: Facebook, href: "https://facebook.com/rgdigital", color: "hover:text-rose-300" },
    { icon: Twitter, href: "https://twitter.com/rgdigital", color: "hover:text-amber-300" },
    { icon: Instagram, href: "https://instagram.com/rgdigital", color: "hover:text-fuchsia-300" },
    { icon: Youtube, href: "https://youtube.com/rgdigital", color: "hover:text-rose-400" },
  ]

  return (
    <footer className="bg-gradient-to-br from-stone-950 via-rose-950 to-amber-950 text-white">
      {/* Footer Ad Space */}
      <div className="bg-gradient-to-r from-amber-50 via-rose-50 to-fuchsia-50 py-6 px-4 border-t border-rose-200">
        <div className="max-w-7xl mx-auto flex justify-center">
          <AdSpace position="footer" size="large" />
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <div className="bg-gradient-to-r from-amber-300 to-rose-300 text-rose-900 px-4 py-2 font-extrabold text-xl rounded-xl shadow-lg ring-1 ring-white/20">
                RgDigital
              </div>
            </div>
            <p className="text-rose-100/80 mb-6 leading-relaxed">
              India&apos;s premier digital printing company, transforming your precious memories into stunning acrylic
              photo displays with cutting-edge technology and unmatched quality.
            </p>

            {/* Contact Info */}
            <div className="space-y-3 mb-6">
              <div className="flex items-center gap-3 text-sm">
                <Phone className="w-4 h-4 text-amber-400" />
                <span className="text-rose-100/90">+91 98765 43210</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Mail className="w-4 h-4 text-amber-400" />
                <span className="text-rose-100/90">support@rgdigital.in</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <MapPin className="w-4 h-4 text-amber-400" />
                <span className="text-rose-100/90">Mumbai, Maharashtra, India</span>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex gap-4">
              {socialLinks.map((social, index) => (
                <Link
                  key={index}
                  href={social.href}
                  className={`p-3 bg-white/10 rounded-xl hover:bg-white/20 transition-all duration-300 hover:scale-110 ${social.color}`}
                >
                  <social.icon className="w-5 h-5" />
                </Link>
              ))}
            </div>
          </div>

          {/* Footer Links */}
          {footerSections.map((section, index) => (
            <div key={index}>
              <h3 className="font-bold text-lg mb-4 text-amber-300">{section.title}</h3>
              <ul className="space-y-2">
                {section.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <Link
                      href={link.href}
                      className="text-rose-100/90 hover:text-amber-300 transition-colors duration-300 text-sm"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Newsletter Signup */}
        <div className="mt-12 pt-8 border-t border-white/10">
          <div className="max-w-md mx-auto text-center">
            <h3 className="font-bold text-xl mb-2 text-amber-300">Stay Updated</h3>
            <p className="text-rose-100/90 mb-4">Get exclusive offers and printing tips!</p>
            <div className="flex gap-2">
              <Input
                placeholder="Enter your email"
                className="bg-white/10 border-white/20 text-white placeholder-rose-200 focus:border-amber-400"
              />
              <Button className="bg-gradient-to-r from-rose-500 to-amber-500 hover:from-rose-600 hover:to-amber-600 px-6">
                Subscribe
              </Button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center">
          <div className="text-rose-100/80 text-sm mb-4 md:mb-0">
            © 2024 RgDigital. All rights reserved. Made with <Heart className="w-4 h-4 inline text-rose-400" /> in
            India.
          </div>
          <div className="flex gap-6 text-sm text-rose-100/80">
            <Link href="/privacy" className="hover:text-amber-300 transition-colors">
              Privacy
            </Link>
            <Link href="/terms" className="hover:text-amber-300 transition-colors">
              Terms
            </Link>
            <Link href="/cookies" className="hover:text-amber-300 transition-colors">
              Cookies
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
