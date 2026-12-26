"use client"

import { ChevronLeft, ChevronRight } from "lucide-react"
import Image from "next/image"
import { useCallback, useState } from "react"

export type CarouselSlide = { src: string; label: string }

export function ProjectCarousel({
  slides,
  title = "个人工作台 PWA",
  frame,
  address = "localhost:8501 · 课程问答助手",
}: {
  slides: CarouselSlide[]
  title?: string
  frame?: "desktop" | "mobile"
  address?: string
}) {
  const [index, setIndex] = useState(0)

  const goTo = useCallback((next: number) => {
    setIndex((next + slides.length) % slides.length)
  }, [slides.length])

  const current = slides[index]
  const groupProps = {
    role: "group",
    "aria-roledescription": "轮播图",
    "aria-label": `${title} 界面截图`,
    onKeyDown: (e: React.KeyboardEvent) => {
      if (e.key === "ArrowLeft") { e.preventDefault(); goTo(index - 1) }
      if (e.key === "ArrowRight") { e.preventDefault(); goTo(index + 1) }
    },
    tabIndex: 0,
  }

  const controls = (
    <div className="mx-auto mt-3 flex w-full max-w-[680px] items-center justify-between gap-2 rounded-[10px] border-[3px] border-black bg-white px-3 py-2 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]">
      <button
        type="button"
        onClick={() => goTo(index - 1)}
        aria-label="上一张"
        className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg border-[3px] border-black bg-white shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-transform hover:-translate-y-0.5 active:translate-y-0 active:shadow-none"
      >
        <ChevronLeft className="h-5 w-5" />
      </button>
      <div className="flex min-w-0 flex-col items-center gap-1.5">
        <span className="max-w-full truncate text-sm font-extrabold text-[#0B0B0B]">{current.label}</span>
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
        className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg border-[3px] border-black bg-white shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-transform hover:-translate-y-0.5 active:translate-y-0 active:shadow-none"
      >
        <ChevronRight className="h-5 w-5" />
      </button>
    </div>
  )

  // 设备外壳模式：最外层直接是电脑或手机外壳，无嵌套背景与点阵
  if (frame) {
    return (
      <div {...groupProps} className="flex h-full min-h-[480px] flex-col justify-center bg-white px-3 py-4 sm:px-5">
        {frame === "desktop" ? (
          <>
            <div className="mx-auto w-full max-w-[680px] overflow-hidden rounded-[16px] border-[5px] border-black bg-white shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
              <div className="flex h-9 items-center gap-2.5 border-b-[4px] border-black bg-[#F3F6FC] px-3">
                <span className="flex gap-1.5" aria-hidden="true">
                  <i className="block h-3 w-3 rounded-full border-2 border-black bg-[#FF5F57]" />
                  <i className="block h-3 w-3 rounded-full border-2 border-black bg-[#FEBC2E]" />
                  <i className="block h-3 w-3 rounded-full border-2 border-black bg-[#28C840]" />
                </span>
                <div className="flex-1 truncate rounded-[6px] border-2 border-black bg-white px-2.5 text-xs font-extrabold leading-[20px] text-[#222]">
                  {address}
                </div>
              </div>
              <div className="relative aspect-[216/100] w-full bg-white">
                <Image
                  key={current.src}
                  src={current.src}
                  alt={`${title} · ${current.label}`}
                  fill
                  sizes="(max-width: 767px) 90vw, 45vw"
                  className="object-contain carousel-fade"
                />
              </div>
            </div>
            <div className="mx-auto h-5 w-[66px] border-x-[5px] border-b-[5px] border-black bg-[#E5ECF7]" aria-hidden="true" />
            <div className="mx-auto h-[13px] w-[160px] rounded-t-[7px] rounded-b-[4px] bg-[#0B0B0B]" aria-hidden="true" />
          </>
        ) : (
          <div className="relative mx-auto w-full max-w-[250px]">
            {/* 侧边按键 */}
            <span aria-hidden="true" className="absolute -left-[4px] top-[64px] h-4 w-[5px] rounded-l-[3px] bg-[#0B0B0B]" />
            <span aria-hidden="true" className="absolute -left-[4px] top-[92px] h-7 w-[5px] rounded-l-[3px] bg-[#0B0B0B]" />
            <span aria-hidden="true" className="absolute -left-[4px] top-[128px] h-7 w-[5px] rounded-l-[3px] bg-[#0B0B0B]" />
            <span aria-hidden="true" className="absolute -right-[4px] top-[106px] h-11 w-[5px] rounded-r-[3px] bg-[#0B0B0B]" />
            {/* 机身：细黑边框 + 屏幕 */}
            <div className="relative rounded-[33px] border-[3px] border-black bg-[#0B0B0B] p-[4px] shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
              <div className="relative aspect-[1080/2040] w-full overflow-hidden rounded-[26px] bg-[#FBF7F0]">
                <Image
                  key={current.src}
                  src={current.src}
                  alt={`${title} · ${current.label}`}
                  fill
                  sizes="236px"
                  className="object-cover carousel-fade"
                />
                {/* 灵动岛 */}
                <span
                  aria-hidden="true"
                  className="absolute left-1/2 top-[7px] z-10 h-[15px] w-[62px] -translate-x-1/2 rounded-full bg-[#0B0B0B]"
                />
              </div>
            </div>
          </div>
        )}
        {controls}
      </div>
    )
  }

  // 无设备外壳时的直铺样式
  return (
    <div {...groupProps} className="flex h-full min-h-[480px] flex-col">
      <div className="relative flex-1">
        <Image
          key={current.src}
          src={current.src}
          alt={`${title} · ${current.label}`}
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
          className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg border-[3px] border-black bg-white shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <div className="flex min-w-0 flex-col items-center gap-2">
          <span className="max-w-full truncate text-sm font-bold text-[#0B0B0B] md:text-base">{current.label}</span>
          <div className="flex items-center gap-1.5" role="tablist" aria-label="选择截图">
            {slides.map((slide, i) => (
              <button key={slide.src} type="button" role="tab" aria-selected={i === index} aria-label={`第 ${i + 1} 张：${slide.label}`} onClick={() => goTo(i)} className={`h-3 w-3 rounded-full border-2 border-black transition-all ${i === index ? "w-6 bg-[#FFC224]" : "bg-white"}`} />
            ))}
          </div>
        </div>
        <button
          type="button"
          onClick={() => goTo(index + 1)}
          aria-label="下一张"
          className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg border-[3px] border-black bg-white shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>
    </div>
  )
}
