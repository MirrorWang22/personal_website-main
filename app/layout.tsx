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
  title: "李嘉图｜AI 产品经理",
  description: "李嘉图的个人主页、经历介绍与 AI 产品作品集。",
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
      </body>
    </html>
  )
}
