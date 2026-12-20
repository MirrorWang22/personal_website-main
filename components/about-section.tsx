"use client"

import { User, Flag, Target, Pause, Play, GraduationCap, Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { RecentUpdates } from "@/components/recent-updates"
import { useEffect, useState } from "react"

const EMAIL = "1275708804@qq.com"

const slogans = [
  "把想法做成真正可用的产品",
  "不做简单复述，做真正有洞察的产品思考",
  "让 AI 产品既能落地，也能持续创造用户价值",
  "从需求洞察到数据验证，走完产品的每一步",
]

export function AboutSection() {
  const [paused, setPaused] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(false)
  const [activeSlogan, setActiveSlogan] = useState(0)
  const [typedText, setTypedText] = useState("")
  const [expandedProgressIndex, setExpandedProgressIndex] = useState<number | null>(null)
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

  const recentUpdates = [
    {
      title: "最近在读",
      content: "《启示录：打造用户喜爱的产品》",
    },
    {
      title: "最近在玩",
      content: "第五人格",
    },
    {
      title: "最近学习",
      content: "系统学习 AI Agent 评测与落地方法",
      href: "https://www.deeplearning.ai/short-courses/",
    },
  ]
  const gameProgress = [
    {
      track: "main",
      label: "[项目]",
      name: "学生知识问答系统",
      brief: "产品负责人 | RAG 课程知识库问答产品",
      date: "2026.07 – 2026.12",
      full: "定位：教师上传 PPT/Word/PDF 建立课程知识库，学生提问获得带原文出处的回答，教师看板反向驱动教学。单班级（约 40 人）、无 GPU、模型能力全部走 API。\n\n• 需求洞察：调研教学场景，确立「高频问题看板」与「知识库缺口清单」两个差异化功能——前者用于补课、后者用于补资料，分开呈现、动作不同。\n• 学生侧设计：以帮助学生快速定位课件内容、辅助期末复习为出发点，回答可点出处看原文核对；三态反馈（有帮助/没帮助/资料里没有）作为数据闭环入口。\n• 产品落地：主导离线/在线双模式设计（本地 TF-IDF 兜底，配置 API 后切真实 LLM 与语义向量），支持多课程隔离、老师/学生双角色、错题库与多用户并发。\n\n成果：已开源至 GitHub，本地服务可运行，端到端自检与多用户并发验证通过。",
      icon: Flag,
      cardColor: "bg-[#2F81F7]",
    },
    {
      track: "side",
      label: "[项目]",
      name: "个人工作台 PWA",
      date: "2026.08 – 2026.12",
      brief: "独立设计 | 手机优先的极简个人管理平台",
      full: "定位：面向手机场景的极简 PWA，左侧抽屉式目录，覆盖计划、记账、求职、阅读、健康、饮食、灵感、复盘 8 个模块。\n\n• 需求取舍：坚持「极简、手机优先」，砍掉花哨功能，只保留高频刚需；项目并入求职模块，侧栏精简为 8 项。\n• 功能设计：计划按天存储、未完成亮红点；阅读页接入微信读书划线金句每日轮换 + 专注计时器；复盘页只做任务完成率图表，避免过度设计。\n• 数据与技术决策：从 localStorage 升级到云服务实现多端同步；登录方式历经微信扫码、邮箱，最终定为手机号验证码，兼顾便捷与账号隔离。\n\n成果：已上线可访问，支持多端数据同步，开源至 GitHub。",
      icon: Target,
      cardColor: "bg-[#FF6B7A]",
    },
    {
      track: "main",
      label: "[教育]",
      name: "上海大学 · 软件工程",
      date: "2026.09 – 至今",
      brief: "硕士研究生在读 | 研一",
      full: "• 教育背景：上海大学 2026 级软件工程专业硕士研究生，系统学习软件工程与产品相关知识。\n• 能力积累：自学产品设计、用户研究与数据分析方法，熟练使用 Vibe Coding 完成产品从 0 到 1 的落地。\n• 求职方向：目标产品经理实习岗位，关注 AI 产品、AIGC 与 Agent 场景下的产品设计与落地。",
      icon: GraduationCap,
      cardColor: "bg-[#22C55E]",
    },
  ]

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)")
    const update = () => setReducedMotion(media.matches)
    update()
    media.addEventListener("change", update)
    return () => media.removeEventListener("change", update)
  }, [])
  useEffect(() => {
    if (paused || reducedMotion) return
    const current = slogans[activeSlogan]
    let timeout: ReturnType<typeof setTimeout>

    if (typedText.length < current.length) {
      timeout = setTimeout(() => {
        setTypedText(current.slice(0, typedText.length + 1))
      }, 75)
    } else {
      timeout = setTimeout(() => {
        setTypedText("")
        setActiveSlogan((prev) => (prev + 1) % slogans.length)
      }, 1200)
    }

    return () => clearTimeout(timeout)
  }, [activeSlogan, typedText, paused, reducedMotion])

  const renderProgressDetail = (text: string, textSizeClass: string) => {
    return (
      <div className={`mt-2 leading-relaxed text-[#3f3f3f] ${textSizeClass}`}>
        {text.split("\n").map((line, lineIndex) => {
          const trimmedLine = line.trim()

          if (!trimmedLine) {
            return <div key={lineIndex} className="h-2" />
          }

          if (trimmedLine.startsWith("•")) {
            return (
              <p key={lineIndex} className="pl-4 -indent-3 mb-1.5">
                {trimmedLine}
              </p>
            )
          }

          if (trimmedLine.startsWith("成果：")) {
            return (
              <p key={lineIndex} className="font-semibold mt-1.5">
                {trimmedLine}
              </p>
            )
          }

          return (
            <p key={lineIndex} className="mb-1.5">
              {trimmedLine}
            </p>
          )
        })}
      </div>
    )
  }

  return (
    <section id="main-content" tabIndex={-1} className="container mx-auto px-5 py-10 sm:px-6 sm:py-16 lg:py-20">
      <div className="mx-auto grid grid-cols-1 max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div className="flex min-w-0 justify-center">
          <div className="relative w-[calc(100%_-_1rem)] max-w-lg rotate-[-1deg] rounded-3xl border-[4px] border-black bg-white p-3 shadow-[-5px_5px_0px_0px_rgba(0,0,0,1)] transition-transform duration-300 sm:w-full sm:p-4 md:p-5 md:rotate-[-2deg] md:shadow-[-8px_8px_0px_0px_rgba(0,0,0,1)] lg:hover:rotate-[-6deg]">
            <div className="relative border-[3px] border-black rounded-2xl overflow-hidden bg-white">
              <div className="border-b-[3px] border-black bg-[#4ADE80] px-3 py-3 pr-20 sm:px-4 sm:pr-24">
                <p className="text-2xl font-black leading-none sm:text-3xl md:text-4xl">ID CARD</p>
                <p className="mt-1 text-[10px] font-bold tracking-wide sm:text-sm md:text-base">PERSONAL PORTFOLIO</p>
              </div>

              <div className="absolute top-3 right-3 w-14 h-14 sm:w-20 sm:h-20 md:w-24 md:h-24 rounded-full border-[4px] border-black bg-[#FF6BBD] flex items-center justify-center overflow-visible">
                <span className="text-4xl sm:text-5xl md:text-6xl leading-none translate-y-[-2px]">☺</span>
              </div>

              <div className="space-y-4 p-3 sm:p-4 md:p-5">
                <div className="grid grid-cols-[minmax(0,1fr)_minmax(0,1.35fr)] items-start gap-2 sm:gap-3 md:gap-4">
                  <div>
                    <div className="aspect-[3/4] rounded-2xl border-[4px] border-black bg-[#F3F0E9] overflow-hidden">
                      <img src="/cat-avatar.png" alt="王明茹头像" width={1024} height={1024} className="w-full h-full object-cover object-center" />
                    </div>
                    <div className="mt-2 flex flex-wrap gap-1.5 sm:gap-2">
                      <span className="rounded-xl border-[3px] border-black bg-[#60A5FA] px-1.5 py-1 text-[10px] font-black sm:px-2 sm:text-xs md:text-sm">2003</span>
                      <span className="rounded-xl border-[3px] border-black bg-[#F472B6] px-1.5 py-1 text-[10px] font-black sm:px-2 sm:text-xs md:text-sm">上海</span>
                    </div>
                  </div>

                  <div className="min-w-0 space-y-2 sm:space-y-3">
                    <div className="min-w-0 rounded-2xl border-[4px] border-black bg-[#FDE047] px-2 py-2 sm:px-3">
                      <p className="text-xs md:text-sm font-bold text-gray-700">NAME</p>
                      <p className="mt-1 text-2xl font-black leading-none sm:text-3xl md:text-4xl">王明茹</p>
                    </div>
                    <div className="min-w-0 rounded-2xl border-[4px] border-black bg-[#DBEAFE] px-2 py-2 sm:px-3">
                      <p className="text-xs md:text-sm font-bold text-gray-700">COLLEGE</p>
                      <p className="mt-1 break-words text-lg font-black leading-tight sm:text-xl md:text-3xl">上海大学</p>
                    </div>
                    <div className="min-w-0 rounded-2xl border-[4px] border-black bg-[#E9D5FF] px-2 py-2 sm:px-3">
                      <p className="text-xs md:text-sm font-bold text-gray-700">ROLE</p>
                      <p className="mt-1 break-words text-lg font-black leading-tight sm:text-xl md:text-3xl">产品经理实习生</p>
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <p className="text-xs md:text-sm font-bold tracking-wide">MAJOR</p>
                  <p className="break-all text-xl font-black leading-none sm:text-2xl md:text-4xl">软件工程 · 研一</p>
                </div>

                <div className="flex min-w-0 items-end justify-between gap-2 sm:gap-4">
                  <div className="min-w-0 flex-1 rounded-2xl border-[4px] border-black bg-white px-3 py-4">
                    <div className="h-10 rounded-lg border-[3px] border-black bg-white px-2 flex items-center justify-center overflow-hidden">
                      <span className="whitespace-nowrap text-[clamp(0.48rem,2.3vw,1rem)] font-black uppercase leading-none tracking-wide">
                        something for nothing
                      </span>
                    </div>
                  </div>
                  <div className="flex h-16 w-16 flex-shrink-0 rotate-[10deg] items-center justify-center rounded-full border-[4px] border-black bg-[#FB7185] sm:h-20 sm:w-20 md:h-24 md:w-24">
                    <span className="flex h-11 w-11 items-center justify-center rounded-full border-[3px] border-black bg-[#86EFAC] text-center text-[8px] font-black leading-tight sm:h-14 sm:w-14 sm:text-[10px] md:h-16 md:w-16 md:text-xs">
                      OFFICIAL
                      <br />
                      CREATIVE
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="min-w-0 space-y-6 md:space-y-8">
          <div>
            <h1 className="mb-4 max-w-full break-words text-3xl font-bold md:text-4xl lg:text-5xl">
              <span className="bg-[#2F81F7] text-white px-3 py-1 inline-block rotate-[-2deg] shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-transform duration-300 hover:rotate-[-6deg]">
                教育与能力概览
              </span>
            </h1>
            <p className="text-gray-600 text-base md:text-lg leading-relaxed">
              上海大学软件工程专业研一，产品经理方向求职者。具备需求洞察、用户研究、
              AI 产品设计能力与数据驱动思维，能独立推动产品从 0 到 1 落地。
            </p>
          </div>

          <div className="space-y-6">
            <div className="flex gap-4 items-start">
              <div className="w-5 h-5 bg-[#6366F1] border-2 border-black rounded-[5px] flex-shrink-0 mt-1"></div>
              <div>
                <h3 className="text-lg md:text-xl font-bold mb-2">产品与工具能力</h3>
                <p className="text-gray-600 text-sm md:text-base">
                  掌握用户研究、需求分析与 PRD 撰写；熟悉墨刀原型设计；
                  具备 Vibe Coding 能力，能用 Python、SQL 与 AI 工具快速验证产品想法。
                </p>
              </div>
            </div>

            <div className="flex gap-4 items-start">
              <div className="w-5 h-5 bg-[#FF6B7A] border-2 border-black rounded-[5px] flex-shrink-0 mt-1"></div>
              <div>
                <h3 className="text-lg md:text-xl font-bold mb-2">学习与项目能力</h3>
                <p className="text-gray-600 text-sm md:text-base">
                  深度关注 AIGC、RAG 与 Agent 等 AI 产品场景，独立完成两个真实产品并开源至 GitHub；
                  具备从调研、设计到上线迭代的全流程实践与敏捷协作经验。
                </p>
              </div>
            </div>
          </div>

          <div className="relative w-full sm:w-auto sm:min-w-[240px]">
            <Button
              type="button"
              onClick={() => setShowEmail((v) => !v)}
              aria-expanded={showEmail}
              className="bg-[#0B0B0B] text-white hover:bg-black/90 rounded-lg py-5 px-8 md:py-[22px] md:px-[62px] text-base md:text-lg font-semibold h-auto w-full sm:w-auto"
            >
              <User className="w-5 h-5" />
              邮件联系
            </Button>
            {showEmail && (
              <div className="absolute left-1/2 top-full z-20 mt-3 w-max max-w-[calc(100vw-2rem)] -translate-x-1/2 rounded-xl border-[3px] border-black bg-white px-3 py-2.5 shadow-[4px_4px_0_0_rgba(0,0,0,1)]">
                <p className="mb-1.5 text-[10px] font-bold tracking-wide text-gray-500">邮箱 / EMAIL</p>
                <button
                  type="button"
                  onClick={copyEmail}
                  className="flex items-center gap-2 text-sm font-bold text-[#0B0B0B] hover:underline sm:text-base"
                  aria-label="复制邮箱号"
                >
                  <span className="whitespace-nowrap">{EMAIL}</span>
                  {copied ? <Check className="h-4 w-4 flex-shrink-0 text-[#22C55E]" /> : <span className="flex-shrink-0 rounded border-2 border-black bg-[#FFC224] px-1.5 text-[10px] leading-5">复制</span>}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-20 md:mt-28 flex justify-center">
        <div className="quote-panel">
          <div className="absolute -top-4 left-6 bg-white border-[3px] border-black px-3 py-1 text-sm md:text-base font-bold uppercase tracking-wide">
            words
          </div>
          <p className="quote-text" aria-label={slogans[activeSlogan]}>
            <span aria-hidden="true">{reducedMotion ? slogans[activeSlogan] : typedText}<span className="ml-1">|</span></span>
          </p>
          {!reducedMotion && <button type="button" className="quote-pause" aria-label={paused ? "继续文字轮播" : "暂停文字轮播"} aria-pressed={paused} onClick={() => setPaused(!paused)}>
            {paused ? <Play size={16} aria-hidden="true" /> : <Pause size={16} aria-hidden="true" />}
          </button>}
        </div>
      </div>

      <RecentUpdates items={recentUpdates} />

      <div className="mx-auto mt-20 w-full max-w-7xl md:mt-24">
        <h3 className="mb-8 text-center text-2xl font-black leading-relaxed md:mb-10 md:text-4xl">
          我的
          <span className="mt-2 block rotate-[-2deg] border-[3px] border-black bg-[#FF6B7A] px-3 py-1 shadow-[5px_5px_0px_0px_rgba(0,0,0,1)] transition-transform duration-300 hover:rotate-[-7deg] sm:ml-2 sm:mt-0 sm:inline-block">
            经历时间线
          </span>
        </h3>

        <div className="relative border-[4px] border-black rounded-[28px] p-5 md:p-8 overflow-hidden bg-[#F5F5F5]">
          <div className="absolute inset-0 opacity-40 [background-size:24px_24px] [background-image:linear-gradient(to_right,#cfcfcf_1px,transparent_1px),linear-gradient(to_bottom,#cfcfcf_1px,transparent_1px)]" />
          <div className="hidden md:block absolute top-5 bottom-5 left-1/2 -translate-x-1/2 border-l-[3px] border-dashed border-black" />

          <div className="relative flex justify-center mb-6 md:mb-8">
            <span className="inline-block bg-white border-[3px] border-black px-4 py-1 font-bold rotate-[1deg] shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]">项目经历</span>
          </div>

          <div className="relative space-y-5 md:space-y-6">
            {gameProgress.map((item, index) => {
              const Icon = item.icon
              const isLeft = item.track === "main"
              const isExpanded = expandedProgressIndex === index

              return (
                <div key={`${item.date}-${index}`} className="relative">
                  <div className="md:hidden">
                    <div className="relative">
                      <div className={`absolute inset-0 translate-x-[6px] translate-y-[6px] rounded-2xl border-[3px] border-black ${item.cardColor}`} />
                      <button
                        type="button"
                        aria-expanded={isExpanded}
                        onClick={() => setExpandedProgressIndex(isExpanded ? null : index)}
                        className="experience-toggle relative w-full bg-white border-[3px] border-black rounded-2xl px-4 py-3 text-left cursor-pointer"
                      >
                        <div className="flex items-start gap-3">
                          <span className={`w-10 h-10 rounded-xl border-[3px] border-black ${item.cardColor} flex items-center justify-center flex-shrink-0`}>
                            <Icon className="w-5 h-5" />
                          </span>
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center gap-2 mb-1.5">
                              <span className="inline-block shrink-0 whitespace-nowrap bg-black text-white text-xs md:text-sm font-bold px-1.5 py-0.5 rounded-[5px] leading-none">
                                {item.label}
                              </span>
                              <span className="text-base md:text-xl font-black">{item.name}</span>
                            </div>
                            <p className="text-base md:text-lg font-bold leading-snug">{item.date}</p>
                            <p className="text-base md:text-lg font-bold leading-snug">{item.brief}</p>
                            {isExpanded && renderProgressDetail(item.full, "text-sm md:text-base")}
                          </div>
                        </div>
                      </button>
                    </div>
                    <div className="mt-2 flex justify-center">
                      <span className="w-3.5 h-3.5 rounded-full border-[2px] border-black bg-white" />
                    </div>
                  </div>

                  <div className="hidden md:grid md:grid-cols-[minmax(0,1fr)_56px_minmax(0,1fr)] md:items-start">
                    <div className="min-w-0">
                      {isLeft ? (
                        <div className="md:mr-6 relative">
                          <div className={`absolute inset-0 translate-x-[7px] translate-y-[7px] rounded-2xl border-[3px] border-black ${item.cardColor}`} />
                          <button
                            type="button"
                            aria-expanded={isExpanded}
                            onClick={() => setExpandedProgressIndex(isExpanded ? null : index)}
                            className="experience-toggle relative w-full bg-white border-[3px] border-black rounded-2xl px-4 py-3 text-left cursor-pointer"
                          >
                            <div className="flex items-start gap-3">
                              <span className={`w-11 h-11 rounded-xl border-[3px] border-black ${item.cardColor} flex items-center justify-center flex-shrink-0`}>
                                <Icon className="w-5 h-5" />
                              </span>
                              <div className="min-w-0 flex-1">
                                <div className="flex items-center gap-2 mb-1.5">
                                  <span className="inline-block shrink-0 whitespace-nowrap bg-black text-white text-sm font-bold px-1.5 py-0.5 rounded-[5px] leading-none">{item.label}</span>
                                  <span className="break-words text-xl font-black leading-tight lg:text-2xl">{item.name}</span>
                                </div>
                                <p className="text-lg font-bold leading-snug">{item.date}</p>
                                <p className="text-lg font-bold leading-snug">{item.brief}</p>
                                {isExpanded && renderProgressDetail(item.full, "text-base")}
                              </div>
                            </div>
                          </button>
                        </div>
                      ) : (
                        <div />
                      )}
                    </div>

                    <div className="flex justify-center pt-3">
                      <span className="w-5 h-5 rounded-full border-[3px] border-black bg-white z-10" />
                    </div>

                    <div className="min-w-0">
                      {!isLeft ? (
                        <div className="md:ml-6 relative">
                          <div className={`absolute inset-0 translate-x-[7px] translate-y-[7px] rounded-2xl border-[3px] border-black ${item.cardColor}`} />
                          <button
                            type="button"
                            aria-expanded={isExpanded}
                            onClick={() => setExpandedProgressIndex(isExpanded ? null : index)}
                            className="experience-toggle relative w-full bg-white border-[3px] border-black rounded-2xl px-4 py-3 text-left cursor-pointer"
                          >
                            <div className="flex items-start gap-3">
                              <span className={`w-11 h-11 rounded-xl border-[3px] border-black ${item.cardColor} flex items-center justify-center flex-shrink-0`}>
                                <Icon className="w-5 h-5" />
                              </span>
                              <div className="min-w-0 flex-1">
                                <div className="flex items-center gap-2 mb-1.5">
                                  <span className="inline-block shrink-0 whitespace-nowrap bg-black text-white text-sm font-bold px-1.5 py-0.5 rounded-[5px] leading-none">{item.label}</span>
                                  <span className="break-words text-xl font-black leading-tight lg:text-2xl">{item.name}</span>
                                </div>
                                <p className="text-lg font-bold leading-snug">{item.date}</p>
                                <p className="text-lg font-bold leading-snug">{item.brief}</p>
                                {isExpanded && renderProgressDetail(item.full, "text-base")}
                              </div>
                            </div>
                          </button>
                        </div>
                      ) : (
                        <div />
                      )}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
