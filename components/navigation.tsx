"use client"

import { Cat, Mail, Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { useState } from "react"

const EMAIL = "1275708804@qq.com"

export function Navigation() {
  const pathname = usePathname()
  const [showEmail, setShowEmail] = useState(false)
  const [copied, setCopied] = useState(false)

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      window.location.href = `mailto:${EMAIL}`
    }
  }

  const navigationItems = [
    { href: "/", label: "首页" },
    { href: "/about", label: "关于我" },
    { href: "/portfolio", label: "作品" },
  ]

  const navItemClass = (href: string) =>
    cn(
      "nav-item rounded-md px-2 py-2 text-center text-sm font-bold leading-5 transition-transform hover:-translate-y-0.5 sm:px-3 sm:text-[18px]",
      pathname === href && "bg-[#FFC224] border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]",
    )

  return (
    <div className="container mx-auto px-4 pb-4 pt-5 sm:pt-8">
      <nav className="mx-auto grid max-w-2xl grid-cols-[auto_1fr_auto] items-center gap-3 rounded-xl border-4 border-black bg-white px-3 py-3 shadow-[5px_5px_0px_0px_rgba(0,0,0,1)] sm:px-5 sm:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
        <Link href="/" aria-label="王明茹首页" className="nav-mark flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full bg-black text-white">
          <Cat aria-hidden="true" className="h-7 w-7" strokeWidth={2.2} />
        </Link>

        <div className="hidden min-w-0 items-center justify-center gap-4 sm:flex md:gap-6">
          {navigationItems.map((item) => (
            <Link key={item.href} href={item.href} aria-current={pathname === item.href ? "page" : undefined} className={navItemClass(item.href)}>
              {item.label}
            </Link>
          ))}
        </div>

        <div className="relative col-start-3 flex-shrink-0">
          <Button
            type="button"
            onClick={() => setShowEmail((v) => !v)}
            aria-label="查看邮箱号"
            aria-expanded={showEmail}
            className="h-11 min-w-11 rounded-sm bg-black px-3 text-white hover:bg-black/90 sm:h-12 sm:px-5"
          >
            <Mail aria-hidden="true" className="h-6 w-6" strokeWidth={2.5} />
          </Button>
          {showEmail && (
            <div className="absolute right-0 top-full z-20 mt-3 w-max max-w-[calc(100vw-2rem)] rounded-xl border-[3px] border-black bg-white px-3 py-2.5 shadow-[4px_4px_0_0_rgba(0,0,0,1)]">
              <p className="mb-1.5 text-[10px] font-bold tracking-wide text-gray-500">邮箱 / EMAIL</p>
              <button
                type="button"
                onClick={copyEmail}
                className="flex items-center gap-2 text-sm font-bold text-[#0B0B0B] hover:underline sm:text-base"
                aria-label="复制邮箱号"
              >
                <span className="break-all">{EMAIL}</span>
                {copied ? <Check className="h-4 w-4 flex-shrink-0 text-[#22C55E]" /> : <span className="flex-shrink-0 rounded border-2 border-black bg-[#FFC224] px-1.5 text-[10px] leading-5">复制</span>}
              </button>
            </div>
          )}
        </div>

        <div className="col-span-3 grid grid-cols-3 gap-1 border-t-2 border-black pt-3 sm:hidden">
          {navigationItems.map((item) => (
            <Link key={item.href} href={item.href} aria-current={pathname === item.href ? "page" : undefined} className={navItemClass(item.href)}>
              {item.label}
            </Link>
          ))}
        </div>
      </nav>
    </div>
  )
}
