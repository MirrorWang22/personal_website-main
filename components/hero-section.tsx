import { User, FolderOpen } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import Image from "next/image"
import styles from "./hero-section.module.css"

export function HeroSection() {
  return (
    <section id="main-content" tabIndex={-1} className={styles.hero}>
      <div className={styles.layout}>
        <div className={styles.copy}>
          <h1 className={styles.heading}>
            <span className={styles.intro}>我是<span className={styles.name}>王明茹</span>，</span>
            <span className={styles.role}>AI Product Manager，</span>
            <span className={styles.practice}>练习时长<span className={styles.duration}>两年半</span></span>
          </h1>
          <p className={styles.description}>
            我具备产品设计、用户研究与 AI Agent 设计能力，期待未来能在AI产品经理方向深耕。
            目前聚焦 AIGC、Agent 场景下的产品落地与数据驱动迭代。这个网页由我基于AIcoding制作。
          </p>
          <div className={styles.actions}>
            <Button asChild className="bg-black text-white hover:bg-black/90">
              <Link href="/about"><User aria-hidden="true" className="w-5 h-5" />关于我</Link>
            </Button>
            <Button asChild variant="outline" className="bg-white hover:bg-[#FFF7D6]">
              <Link href="/portfolio"><FolderOpen aria-hidden="true" className="w-5 h-5" />查看作品</Link>
            </Button>
          </div>
        </div>
        <div className={styles.art}>
          <span className={styles.tape} aria-hidden="true" />
          <div className={styles.frame}>
            <Image src="/cat-avatar.png" alt="王明茹个人头像" fill priority sizes="(max-width: 767px) 85vw, 42vw" />
          </div>
          <svg className={styles.star} viewBox="0 0 80 80" fill="none" aria-hidden="true">
            <path d="m40 3 10 24 25-4-15 21 13 22-25-7-16 18-1-27L6 41l25-12Z" fill="#FF6B7A" stroke="black" strokeWidth="3" strokeLinejoin="round" />
          </svg>
        </div>
      </div>
    </section>
  )
}
