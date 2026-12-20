import Image from "next/image"
import { ProjectCarousel, type CarouselSlide } from "@/components/project-carousel"

const workbenchSlides: CarouselSlide[] = [
  { src: "/workbench/wb-1.jpg", label: "侧边菜单 · 8 大模块" },
  { src: "/workbench/wb-2.jpg", label: "记账 · 收支与流水" },
  { src: "/workbench/wb-3.jpg", label: "健康 · 排便/经期/运动/作息" },
  { src: "/workbench/wb-4.jpg", label: "阅读 · 每日金句与专注计时" },
  { src: "/workbench/wb-5.jpg", label: "计划 · 按天任务清单" },
  { src: "/workbench/wb-6.jpg", label: "饮食 · 正餐/咖啡/食谱" },
  { src: "/workbench/wb-7.jpg", label: "复盘 · 任务完成率" },
]

export function PortfolioSection() {
  const projects = [
    {
      title: "学生知识问答系统｜RAG 课程知识库",
      description:
        "面向教学场景的问答产品：教师上传 PPT/Word/PDF 建课程知识库，学生提问获得带原文出处的可信回答，教师看板反向驱动教学。",
      details: [
        "产品差异化：教师端「高频问题看板」用于补课、「知识库缺口清单」用于补资料，两者分开呈现、动作不同。",
        "学生侧设计：以帮助学生快速定位课件内容、辅助期末复习为出发点，回答附原文出处可点原文、三态反馈形成数据闭环。",
        "功能落地：离线/在线双模式（本地 TF-IDF 兜底，配置 API 后切真实 LLM 与语义向量）、多课程隔离、老师/学生双角色、错题库与多用户并发。",
      ],
      stack: "Streamlit · RAG · 混合检索 · DeepSeek · 硅基流动 bge-m3",
      // 待用户上传项目截图后，把下方路径改为 /项目截图文件名.png
      image: "/placeholder.svg",
      carousel: null,
      href: "https://github.com/MirrorWang22/student-knowledge-qa",
      linkText: "查看 GitHub 源码",
    },
    {
      title: "个人工作台 PWA｜手机优先的极简管理平台",
      description:
        "面向手机场景的极简 PWA，左侧抽屉式目录，覆盖计划、记账、求职、阅读、健康、饮食、灵感、复盘 8 个模块，支持多端数据同步。",
      details: [
        "需求取舍：坚持极简、手机优先，砍掉花哨功能只保留高频刚需；项目并入求职模块，侧栏精简为 8 项。",
        "功能设计：计划按天存储+未完成红点、阅读页接入微信读书划线金句每日轮换+专注计时器、复盘页只做任务完成率图表。",
        "数据与登录决策：从 localStorage 升级到云服务实现多端同步；登录历经微信扫码、邮箱，最终定为手机号验证码。",
      ],
      stack: "PWA · 云端同步 · 手机号登录 · 微信读书 Skill",
      image: "",
      carousel: workbenchSlides,
      href: "https://github.com/MirrorWang22/chiikawa-workbench",
      linkText: "查看 GitHub 源码",
    },
  ]

  return (
    <section id="main-content" tabIndex={-1} className="container mx-auto px-5 py-8 sm:px-6 sm:py-12 md:py-16">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-8 md:mb-10">
          <h1 className="mb-4 flex flex-wrap items-center justify-center gap-x-2 gap-y-3 text-3xl font-bold md:text-4xl lg:text-5xl">
            <span>我的</span>
            <span className="inline-block rotate-[-2deg] border-[3px] border-black bg-[#FFC224] px-3 py-1 text-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-transform duration-300 hover:rotate-[-7deg]">
              AIcoding
            </span>
            <span>作品</span>
          </h1>
          <p className="mt-4 text-base text-gray-600 md:text-lg">
            两个独立从 0 到 1 落地的真实产品，均已开源至 GitHub
          </p>
        </div>

        <div className="space-y-8 mb-12">
          {projects.map((project, index) => (
            <article
              key={index}
              className="portfolio-card grid min-w-0 overflow-hidden rounded-3xl border-[3px] border-black bg-white md:grid-cols-2 md:rounded-[32px]"
            >
              <div className="flex min-w-0 flex-col justify-center bg-white p-5 sm:p-6 md:p-10 lg:p-12">
                <h3 className="mb-4 break-words text-xl font-bold leading-tight text-[#0B0B0B] md:text-[28px] md:leading-[40px]">
                  {project.title}
                </h3>

                <p className="break-words text-base font-medium leading-relaxed text-[#393939] md:text-[18px] md:leading-[30px]">
                  {project.description}
                </p>

                <ul className="mt-4 list-disc space-y-2 break-words pl-5 text-sm leading-relaxed text-[#393939] md:text-base">
                  {project.details.map((detail, detailIndex) => (
                    <li key={detailIndex}>{detail}</li>
                  ))}
                </ul>

                <p className="mt-4 break-words text-xs font-bold leading-relaxed text-[#2F81F7] md:text-sm">
                  {project.stack}
                </p>

                <a
                  href={project.href}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-5 inline-flex w-fit items-center gap-2 rounded-lg border-[3px] border-black bg-[#FFC224] px-4 py-2 text-sm font-bold shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] transition-transform hover:-translate-y-0.5 md:text-base"
                >
                  {project.linkText}
                  <span aria-hidden="true">↗</span>
                </a>
              </div>

              <div className="project-image-stage relative min-h-[480px] overflow-hidden border-t-[3px] border-black sm:min-h-[350px] md:min-h-[480px] md:border-t-0 md:border-l-[3px]">
                {project.carousel ? (
                  <ProjectCarousel slides={project.carousel} />
                ) : (
                  <Image
                    src={project.image || "/placeholder.svg"}
                    alt={`${project.title} 产品界面示意图`}
                    fill
                    sizes="(max-width: 767px) 90vw, 45vw"
                    className="object-contain p-3 transition-transform duration-500 ease-out md:p-6"
                  />
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
