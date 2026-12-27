import type React from "react"
import type { Metadata } from "next"

import "./globals.css"

import { Onest } from "next/font/google"

// Keep the existing Onest family with a dedicated bold heading weight.
const onest = Onest({
  subsets: ["latin"],
  weight: ["500", "700", "800"],
  display: "swap",
  variable: "--font-onest",
})

export const metadata: Metadata = {
  title: "王明茹｜产品经理实习生",
  description: "王明茹的个人主页、项目经历与 AI 产品作品集。上海大学软件工程研一，专注产品经理方向。",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="zh-CN">
      <body className={`${onest.variable} min-w-0 font-sans antialiased`}>
        <a href="#main-content" className="skip-link">跳到主要内容</a>
        {children}
        {/* Cloudflare Web Analytics */}
        <script
          type="module"
          src="https://static.cloudflareinsights.com/beacon.min.js"
          data-cf-beacon='{"token": "048b068036604b45b387e154a9405f04", "spa": true}'
        />
      </body>
    </html>
  )
}
