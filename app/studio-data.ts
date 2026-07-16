export type Accent = "cyan" | "violet" | "silver";

export type Project = {
  index: string;
  title: string;
  category: string;
  year: string;
  summary: string;
  accent: Accent;
  signal: string;
};

export const navItems = [
  { href: "#work", label: "作品" },
  { href: "#capabilities", label: "能力" },
  { href: "#process", label: "方法" },
  { href: "#contact", label: "联系" },
] as const;

export const projects: readonly Project[] = [
  {
    index: "01",
    title: "Astra Intelligence",
    category: "AI 品牌系统",
    year: "2026",
    summary: "把复杂智能转译成清晰、可信、可以被感知的品牌语言。",
    accent: "cyan",
    signal: "IDENTITY / SYSTEM / MOTION",
  },
  {
    index: "02",
    title: "Kinetic Matter",
    category: "沉浸式发布体验",
    year: "2026",
    summary: "让材料、声音与实时交互共同讲述一件产品的诞生。",
    accent: "violet",
    signal: "SPACE / SOUND / INTERACTION",
  },
  {
    index: "03",
    title: "Synthetic Field",
    category: "生成式视觉工具",
    year: "2025",
    summary: "为创意团队构建一套可以持续生长的视觉生成系统。",
    accent: "silver",
    signal: "CODE / IMAGE / TOOLING",
  },
] as const;

export const capabilities = [
  {
    code: "STR",
    title: "品牌策略",
    copy: "从产品野心中提炼一句可被组织共同相信的核心命题。",
    tags: ["定位", "叙事", "命名"],
  },
  {
    code: "EXP",
    title: "交互体验",
    copy: "把复杂能力组织成自然、清晰且带有情绪张力的使用体验。",
    tags: ["产品", "界面", "原型"],
  },
  {
    code: "MOT",
    title: "动态视觉",
    copy: "让品牌在时间中形成节奏，用运动建立独特的识别与记忆。",
    tags: ["动效", "三维", "影像"],
  },
  {
    code: "TEC",
    title: "创意技术",
    copy: "用实时图形与生成式系统，把大胆概念变成可运行的体验。",
    tags: ["生成", "WebGL", "实验"],
  },
] as const;

export const processSteps = [
  {
    index: "01",
    title: "发现信号",
    copy: "进入业务与文化现场，找到真正值得被放大的差异。",
  },
  {
    index: "02",
    title: "定义引力",
    copy: "收敛策略与创意命题，让所有表达朝同一个中心靠拢。",
  },
  {
    index: "03",
    title: "构建场域",
    copy: "让视觉、语言、交互与技术在同一个系统里协同工作。",
  },
  {
    index: "04",
    title: "释放能量",
    copy: "从发布到迭代，交付团队真正能持续使用和扩展的工具。",
  },
] as const;
