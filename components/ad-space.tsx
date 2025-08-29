"use client"

import type React from "react"

import { useState, useEffect } from "react"

interface AdSpaceProps {
  position: "header" | "content" | "sidebar" | "footer" | "between"
  size?: "small" | "medium" | "large" | "banner"
  className?: string
}

const adSizes = {
  small: { width: "300px", height: "250px" }, // Medium Rectangle
  medium: { width: "336px", height: "280px" }, // Large Rectangle
  large: { width: "728px", height: "90px" }, // Leaderboard
  banner: { width: "320px", height: "50px" }, // Mobile Banner
}

export function AdSpace({ position, size = "medium", className = "" }: AdSpaceProps) {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    // Simulate ad loading
    const timer = setTimeout(() => setIsVisible(true), 500)
    return () => clearTimeout(timer)
  }, [])

  const adSize = adSizes[size]
  const positionStyles = {
    header: "bg-gradient-to-r from-yellow-100 to-orange-100 border-2 border-orange-200",
    content: "bg-gradient-to-br from-red-50 to-orange-50 border-2 border-red-200",
    sidebar: "bg-gradient-to-b from-orange-100 to-yellow-100 border-2 border-yellow-300",
    footer: "bg-gradient-to-r from-red-100 to-yellow-100 border-2 border-red-300",
    between: "bg-gradient-to-r from-orange-50 to-red-50 border-2 border-orange-300",
  }

  return (
    <div
      className={`
        ${positionStyles[position]}
        rounded-xl shadow-lg hover:shadow-xl transition-all duration-300
        flex items-center justify-center
        ${className}
      `}
      style={{
        width: adSize.width,
        height: adSize.height,
        maxWidth: "100%",
      }}
      data-ad-position={position}
      data-ad-size={size}
    >
      {isVisible ? (
        <div className="text-center p-4">
          <div className="text-orange-600 font-semibold text-sm mb-2">Advertisement</div>
          <div className="text-xs text-gray-500 mb-2">Google AdSense Space</div>
          <div className="text-xs text-orange-500 font-medium">
            {adSize.width} × {adSize.height}
          </div>
          {/* This is where the actual AdSense code would go */}
          <div className="mt-2 text-xs text-gray-400">Ready for integration</div>
        </div>
      ) : (
        <div className="animate-pulse">
          <div className="bg-orange-200 rounded w-20 h-4 mb-2"></div>
          <div className="bg-yellow-200 rounded w-16 h-3"></div>
        </div>
      )}
    </div>
  )
}

// Google AdSense Integration Component (Ready for real ads)
export function GoogleAdSense({
  adClient,
  adSlot,
  adFormat = "auto",
  fullWidthResponsive = true,
  style = {},
}: {
  adClient: string
  adSlot: string
  adFormat?: string
  fullWidthResponsive?: boolean
  style?: React.CSSProperties
}) {
  useEffect(() => {
    try {
      // @ts-ignore
      ;(window.adsbygoogle = window.adsbygoogle || []).push({})
    } catch (err) {
      console.error("AdSense error:", err)
    }
  }, [])

  return (
    <ins
      className="adsbygoogle"
      style={{ display: "block", ...style }}
      data-ad-client={adClient}
      data-ad-slot={adSlot}
      data-ad-format={adFormat}
      data-full-width-responsive={fullWidthResponsive}
    />
  )
}
