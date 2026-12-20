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
            <span className={styles.practice}>正在寻找<span className={styles.duration}>AI 产品</span>方向的实习机会</span>
          </h1>
          <p className={styles.description}>
            上海大学软件工程专业研一学生，我具备从需求洞察、用户研究到功能设计、数据验证的完整产品思维，并独立用 AI Coding 从 0 到 1 落地了两个真实产品：学生知识问答系统、个人工作台 PWA。本站基于开源代码二次开发。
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
