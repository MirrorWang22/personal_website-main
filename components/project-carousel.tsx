"use client"

import { ChevronLeft, ChevronRight } from "lucide-react"
import Image from "next/image"
import { useCallback, useState } from "react"

export type CarouselSlide = { src: string; label: string }

export function ProjectCarousel({ slides }: { slides: CarouselSlide[] }) {
  const [index, setIndex] = useState(0)

  const goTo = useCallback((next: number) => {
    setIndex((next + slides.length) % slides.length)
  }, [slides.length])

  const current = slides[index]

  return (
    <div
      className="flex h-full min-h-[480px] flex-col"
      role="group"
      aria-roledescription="轮播图"
      aria-label="个人工作台 PWA 界面截图"
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") { e.preventDefault(); goTo(index - 1) }
        if (e.key === "ArrowRight") { e.preventDefault(); goTo(index + 1) }
      }}
      tabIndex={0}
    >
      <div className="relative flex-1">
        <Image
          key={current.src}
          src={current.src}
          alt={`个人工作台 PWA · ${current.label}`}
          fill
          sizes="(max-width: 767px) 90vw, 45vw"
          className="object-contain p-3 md:p-6 carousel-fade"
        />
      </div>

      <div className="flex items-center justify-between gap-2 border-t-[3px] border-black bg-white px-3 py-3">
        <button
          type="button"
          onClick={() => goTo(index - 1)}
          aria-label="上一张"
          className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg border-[3px] border-black bg-white shadow-[2px_2px_0_0_rgba(0,0,0,1)] transition-transform hover:-translate-y-0.5 active:translate-y-0 active:shadow-none"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>

        <div className="flex min-w-0 flex-col items-center gap-2">
          <span className="max-w-full truncate text-sm font-bold text-[#0B0B0B] md:text-base">{current.label}</span>
          <div className="flex items-center gap-1.5" role="tablist" aria-label="选择截图">
            {slides.map((slide, i) => (
              <button
                key={slide.src}
                type="button"
                role="tab"
                aria-selected={i === index}
                aria-label={`第 ${i + 1} 张：${slide.label}`}
                onClick={() => goTo(i)}
                className={`h-3 w-3 rounded-full border-2 border-black transition-all ${i === index ? "w-6 bg-[#FFC224]" : "bg-white hover:bg-[#FFE5E8]"}`}
              />
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={() => goTo(index + 1)}
          aria-label="下一张"
          className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg border-[3px] border-black bg-white shadow-[2px_2px_0_0_rgba(0,0,0,1)] transition-transform hover:-translate-y-0.5 active:translate-y-0 active:shadow-none"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>
    </div>
  )
}
