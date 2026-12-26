import Image from "next/image"
import { ProjectCarousel, type CarouselSlide } from "@/components/project-carousel"

const qaSlides: CarouselSlide[] = [
  { src: "/qa/qa-1.png", label: "教师端 · 课程管理" },
  { src: "/qa/qa-2.png", label: "教师端 · 上传建库" },
  { src: "/qa/qa-3.png", label: "教师端 · 学情分析" },
  { src: "/qa/qa-4.png", label: "学生端 · 课程问答" },
  { src: "/qa/qa-5.png", label: "学生端 · 错题库" },
]

const workbenchSlides: CarouselSlide[] = [
  { src: "/workbench/wb-1.jpg", label: "侧边菜单 · 8 大模块" },
  { src: "/workbench/wb-2.jpg", label: "记账 · 收支与流水" },
  { src: "/workbench/wb-3.jpg", label: "健康 · 排便/经期/运动/作息" },
  { src: "/workbench/wb-4.jpg", label: "阅读 · 每日金句与专注计时" },
  { src: "/workbench/wb-5.jpg", label: "计划 · 按天任务清单" },
  { src: "/workbench/wb-6.jpg", label: "饮食 · 正餐/咖啡/食谱" },
  { src: "/workbench/wb-7.jpg", label: "复盘 · 任务完成率" },
]

type Project = {
  title: string
  description: string
  details: string[]
  stack: string
  image: string
  carousel: CarouselSlide[]
  frame?: "desktop" | "mobile"
  address?: string
  href: string
  linkText: string
}

export function PortfolioSection() {
  const projects: Project[] = [
    {
      title: "学生知识问答系统｜RAG 课程知识库",
      description:
        "面向教师自有课件的双端答疑工具：学生端模型只基于课件作答、答案附出处，未覆盖则拒答；教师端看高频问题与资料缺口，反向支撑教学。",
      details: [
        "需求来源：自有课件在搜题软件与通用大模型中查不到或答错；竞品缺教师端统计，遂定「学生带出处提问 + 教师看学情」双端定位。",
        "需求取舍：区分「没听懂」与「未覆盖」，教师端聚焦高频问题看板 + 资料缺口清单；先跑通主干、砍掉排行榜，明确「附出处作答、未覆盖拒答」。",
        "AI 出调研、PRD、流程图、原型说明、RAG 需求 5 份初稿，我删改定稿并把关取舍与迭代；按我定的标准完成 50 项主流程核对后交付原型。",
      ],
      stack: "Streamlit · RAG · 混合检索 · DeepSeek · 硅基流动 bge-m3",
      image: "",
      carousel: qaSlides,
      frame: "desktop",
      address: "localhost:8501 · 课程问答助手",
      href: "https://github.com/MirrorWang22/student-knowledge-qa",
      linkText: "查看 GitHub 源码",
    },
    {
      title: "吉伊工作台｜面向手机端的个人记录与复盘工具",
      description:
        "面向手机端的个人记录与复盘工具：手机优先、极简、支持云同步，8 个模块覆盖计划、记账、健康、阅读等日常记录。",
      details: [
        "需求与优先级：按「先跑通核心流程、降低录入成本」收敛成 8 个模块；砍掉论文可视化等低频功能，换成每日内容自动推送，登录定为手机号验证码。",
        "AI 协同：按「敲定需求 → 可运行版本 → 真机测试 → 即时调整」闭环推进，我负责需求判断、取舍与验收；据真机反馈把抽屉导航改为菜单页 + 全屏详情，侧栏收窄至 1/3。",
        "验收与结果：8 个核心模块、打卡日历、复盘图表、专注计时全部跑通，以 PWA 上线，可直接安装到手机桌面。",
      ],
      stack: "PWA · 云端同步 · 手机号登录 · 微信读书 Skill",
      image: "",
      carousel: workbenchSlides,
      frame: "mobile",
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

              <div
                className={`relative min-h-[480px] overflow-hidden border-t-[3px] border-black sm:min-h-[350px] md:min-h-[480px] md:border-t-0 ${
                  project.frame ? "bg-white" : "project-image-stage md:border-l-[3px]"
                }`}
              >
                {project.carousel ? (
                  <ProjectCarousel
                    slides={project.carousel}
                    title={project.title.split("｜")[0]}
                    frame={project.frame}
                    address={project.address}
                  />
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
