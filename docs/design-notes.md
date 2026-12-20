# 视觉细化记录

本次使用 Anthropic `frontend-design` 与 Vercel `web-design-guidelines` 技能；已通过 GitHub 插件读取原始 SKILL.md 与检查规范（2026-09-19）。

- https://github.com/anthropics/skills/tree/main/skills/frontend-design
- https://github.com/vercel-labs/agent-skills/tree/main/skills/web-design-guidelines
- https://github.com/vercel-labs/web-interface-guidelines/blob/main/command.md

## 设计计划

主题：维持王明茹个人网站现有的高饱和贴纸风格。用户明确要求不改变网页风格，保留粗黑描边、彩色贴纸、旋转角度与硬阴影。

色彩：沿用白 #FFFFFF、黑 #000000、贴纸黄 #FFC224、蓝 #2F81F7、粉 #FF6B7A、绿 #22C55E。

字体：Onest 用于拉丁字符，系统中文无衬线用于正文；中英文标题分级，不用强制断词。正文保持适合阅读的行宽。

布局：保留原页面结构，只调整标题断行、头像裁切、卡片间距和按钮对齐。关于页和作品页保留原顺序与全部文案。

```text
猫咪标识                  页面导航           联系
个人介绍与主要入口        黑猫画板与贴纸
关于页：身份卡、能力、生活卡片与经历
作品页：项目介绍与界面截图
```

复核：不更换主题、不引入新品牌色、不改变内容或删除现有贴纸元素。技能中的通用审美建议服从用户的明确风格要求。重点修复大标题拥挤、头像过度裁切、移动布局和交互反馈。

交互：头像画板在悬停时轻微回正；按钮按下有硬阴影回弹；保留生活卡片动画；经历显示展开状态；现有轮播增加暂停功能。遵循减少动态效果偏好。
