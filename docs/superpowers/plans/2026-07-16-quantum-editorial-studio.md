# “量子编辑部”未来感创意工作室 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 构建并发布一个以项目咨询为核心转化、拥有多层 GSAP 动效的单页未来感创意工作室网站。

**Architecture:** 使用 Sites 的 vinext/React 单页结构，服务端页面负责输出完整语义内容，客户端 `StudioExperience` 负责导航状态、移动菜单和全部 GSAP 初始化。静态内容集中在 `app/studio-data.ts`，动画集中在 `app/studio-motion.ts`，视觉由 `app/globals.css` 的 token 与响应式规则控制。

**Tech Stack:** React 19、TypeScript 5、vinext、GSAP 3、ScrollTrigger、CSS Grid、Node test runner、Sites Hosting

## Global Constraints

- 单页响应式网站，不增加路由、后端、账户、表单存储、外部数据或第三方追踪。
- 品牌名称固定为 `NOVA/NULL Studio`，中文辅助名为“诺瓦创意工作室”。
- 主色固定为 `#07080D`、`#11131B`、`#F1F4F8`、`#9AA3B2`、`#77F2E2`、`#8B7CFF`。
- 不使用需要授权的 GSAP 商业插件；只使用 GSAP core 与 ScrollTrigger。
- 默认动效使用 transform、opacity、clip-path 与 CSS 变量；减少动态模式关闭固定滚动、视差、磁吸和 3D 倾斜。
- 移动端作品改为纵向卡片，导航折叠，保留语义内容和键盘可操作性。

---

## File Map

- `app/page.tsx`：组合页面区块并提供完整服务端 HTML。
- `app/StudioExperience.tsx`：客户端导航、移动菜单与 GSAP 生命周期边界。
- `app/studio-data.ts`：项目、能力、流程和联系信息的只读数据。
- `app/studio-motion.ts`：入场时间轴、ScrollTrigger、磁吸、光场、倾斜卡片和清理函数。
- `app/globals.css`：品牌 token、桌面/平板/手机布局、焦点样式、减少动态规则。
- `app/layout.tsx`：中文页面语言、站点标题、描述和图标元数据。
- `tests/rendered-html.test.mjs`：生产 HTML、元数据、内容与 starter 清理断言。
- `package.json` / `package-lock.json`：增加 `gsap`，移除 `react-loading-skeleton`。

### Task 1: 初始化 Sites 项目并锁定成品回归测试

**Files:**
- Create: Sites vinext starter files
- Modify: `tests/rendered-html.test.mjs`
- Preserve: `docs/superpowers/specs/2026-07-16-quantum-editorial-studio-design.md`
- Preserve: `docs/superpowers/plans/2026-07-16-quantum-editorial-studio.md`

**Interfaces:**
- Consumes: 已确认设计规格。
- Produces: 可运行的 vinext 工程，以及针对成品 HTML 的失败测试。

- [ ] **Step 1: 暂存规划文档并运行 Sites 初始化器**

将 `docs/` 临时放入初始化器允许保留的 `work/`，以 `$PWD` 为目标运行插件根目录 `scripts/init-site.sh`，等待依赖安装完成，再恢复 `docs/`。

- [ ] **Step 2: 启动保留的开发服务**

Run: `npm run dev`

Expected: 输出健康的 `Local` 地址并持续运行；只在应用内打开该地址一次。

- [ ] **Step 3: 将 starter 测试改为成品测试并验证失败**

在 `tests/rendered-html.test.mjs` 保留现有 `render()`，将断言替换为：

```js
test("server-renders the NOVA/NULL studio experience", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /<html[^>]*lang="zh-CN"/i);
  assert.match(html, /<title>NOVA\/NULL Studio/);
  assert.match(html, /让技术拥有可以被感知的性格/);
  assert.match(html, /预约一次创意碰撞/);
  assert.match(html, /Astra Intelligence/);
  assert.match(html, /Kinetic Matter/);
  assert.match(html, /Synthetic Field/);
  assert.doesNotMatch(html, /codex-preview|react-loading-skeleton|Codex is working/i);
});
```

Run: `npm test`

Expected: FAIL，因为 starter 仍渲染加载骨架。

### Task 2: 实现语义内容、元数据与静态数据

**Files:**
- Create: `app/studio-data.ts`
- Create: `app/StudioExperience.tsx`
- Modify: `app/page.tsx`
- Modify: `app/layout.tsx`
- Delete: `app/_sites-preview/SkeletonPreview.tsx`
- Delete: `app/_sites-preview/preview.css`
- Modify: `package.json`
- Modify: `package-lock.json`

**Interfaces:**
- Consumes: Task 1 的生产 HTML 测试。
- Produces: `projects`, `capabilities`, `processSteps`, `navItems` 只读数组；`StudioExperience(): JSX.Element`。

- [ ] **Step 1: 定义静态内容类型与数据**

```ts
export type Project = {
  index: string;
  title: string;
  category: string;
  year: string;
  summary: string;
  accent: "cyan" | "violet" | "silver";
};

export const projects: readonly Project[] = [
  { index: "01", title: "Astra Intelligence", category: "AI 品牌系统", year: "2026", summary: "把复杂智能转译成清晰、可感知的品牌语言。", accent: "cyan" },
  { index: "02", title: "Kinetic Matter", category: "沉浸式发布体验", year: "2026", summary: "让材料、声音与实时交互共同讲述产品。", accent: "violet" },
  { index: "03", title: "Synthetic Field", category: "生成式视觉工具", year: "2025", summary: "为创意团队构建可演化的视觉生成系统。", accent: "silver" },
] as const;
```

同文件定义四项能力、四步流程和四个锚点，文案与设计规格一致。

- [ ] **Step 2: 构建完整页面结构**

`StudioExperience.tsx` 标记为 `"use client"`，使用语义化 `header/main/section/footer`，每个区块提供稳定 id：`work`、`capabilities`、`process`、`contact`。首屏包含标题 `WE SHAPE / THE UNSEEN`、中文宣言、主 CTA 和状态标签；项目卡循环 `projects`；能力与流程循环对应数据。

- [ ] **Step 3: 更新元数据与语言**

`app/layout.tsx` 设置：

```ts
export const metadata: Metadata = {
  title: "NOVA/NULL Studio — 让技术拥有可感知的性格",
  description: "诺瓦创意工作室为品牌与科技团队打造品牌系统、交互体验、动态视觉与创意技术。",
};
```

根元素使用 `<html lang="zh-CN">`，移除 starter 页面 metadata 与 `codex-preview`。

- [ ] **Step 4: 移除 starter 依赖并验证 HTML 测试通过**

Run: `npm uninstall react-loading-skeleton && npm test`

Expected: PASS，成品标题、三组项目、中文宣言与 CTA 均出现在服务端 HTML 中。

### Task 3: 实现量子编辑部视觉与响应式布局

**Files:**
- Modify: `app/globals.css`

**Interfaces:**
- Consumes: Task 2 的 class names 与 `data-accent` 属性。
- Produces: `--ink`、`--panel`、`--text`、`--muted`、`--cyan`、`--violet` tokens；桌面/平板/手机布局。

- [ ] **Step 1: 建立 token、基础排版和可访问焦点**

```css
:root {
  --ink: #07080d;
  --panel: #11131b;
  --text: #f1f4f8;
  --muted: #9aa3b2;
  --cyan: #77f2e2;
  --violet: #8b7cff;
  --grid: rgba(241, 244, 248, 0.08);
}
* { box-sizing: border-box; }
html { scroll-behavior: smooth; background: var(--ink); }
body { margin: 0; color: var(--text); background: var(--ink); overflow-x: clip; }
:focus-visible { outline: 2px solid var(--cyan); outline-offset: 4px; }
```

- [ ] **Step 2: 完成首屏、项目展廊、能力、流程和联系区布局**

使用 12 列编辑网格、细线边界、金属面板和 CSS 伪元素绘制网格/扫描线；不加入模型生成 SVG。首屏最小高度为 `100svh`，标题使用 `clamp(4rem, 13vw, 11rem)`，项目轨道桌面端使用横向 flex。

- [ ] **Step 3: 完成平板、手机与减少动态规则**

在 `900px` 以下取消作品固定轨道并改为纵向；在 `720px` 以下显示菜单按钮、隐藏桌面导航、采用 4 列布局；加入：

```css
@media (prefers-reduced-motion: reduce) {
  html { scroll-behavior: auto; }
  *, *::before, *::after { animation-duration: 0.01ms !important; animation-iteration-count: 1 !important; transition-duration: 0.01ms !important; }
  [data-reveal] { opacity: 1 !important; transform: none !important; clip-path: none !important; }
}
```

- [ ] **Step 4: 运行构建检查 CSS 与组件集成**

Run: `npm run build`

Expected: build completes successfully with no TypeScript or CSS errors.

### Task 4: 实现 GSAP 动效、交互与清理

**Files:**
- Create: `app/studio-motion.ts`
- Modify: `app/StudioExperience.tsx`
- Modify: `package.json`
- Modify: `package-lock.json`

**Interfaces:**
- Consumes: `[data-hero-line]`、`[data-reveal]`、`[data-project-track]`、`[data-project-card]`、`[data-magnetic]`、`[data-cursor-glow]`。
- Produces: `mountStudioMotion(root: HTMLElement): () => void` 清理函数。

- [ ] **Step 1: 安装 GSAP 并建立唯一注册点**

Run: `npm install gsap`

`studio-motion.ts` 顶部：

```ts
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function mountStudioMotion(root: HTMLElement): () => void {
  const context = gsap.context(() => {}, root);
  return () => context.revert();
}
```

- [ ] **Step 2: 添加 1.8 秒首屏时间轴与分区揭示**

在 `gsap.context` 内创建 `gsap.timeline({ defaults: { ease: "power3.out" } })`，依次让导航、标题切片、辅助文案、CTA 和光场进入；对 `[data-reveal]` 使用 `ScrollTrigger.batch` 进行交错上移和淡入。

- [ ] **Step 3: 添加响应式横向项目叙事与流程高亮**

使用 `gsap.matchMedia()`：仅 `(min-width: 901px) and (prefers-reduced-motion: no-preference)` 创建项目轨道横移和 `pin: true, scrub: 0.8`；移动端不创建 pin。为每个流程项建立进入视口时的 `is-active` class 切换。

- [ ] **Step 4: 添加光场、磁吸与 3D 倾斜**

仅在 `(pointer: fine)` 且未减少动态时启用。光场使用 `gsap.quickTo()`；磁吸和卡片倾斜复用事件处理器，限制位移在 16px、旋转在 5deg 内；所有 listener 与 matchMedia 在返回的清理函数内撤销。

- [ ] **Step 5: 在客户端组件中挂载并验证构建**

```tsx
const rootRef = useRef<HTMLDivElement>(null);
useLayoutEffect(() => {
  if (!rootRef.current) return;
  return mountStudioMotion(rootRef.current);
}, []);
```

Run: `npm test`

Expected: PASS，构建成功且所有服务端内容断言继续通过。

### Task 5: 最终验证、打包与私密发布

**Files:**
- Modify: `.openai/hosting.json`（由 Sites 创建站点后写入 `project_id`）
- Verify: `dist/server/index.js`
- Verify: `dist/.openai/hosting.json`

**Interfaces:**
- Consumes: Task 4 的完整站点和健康开发服务。
- Produces: 成功的生产构建与 Sites 私密部署 URL。

- [ ] **Step 1: 运行最终自动验证**

Run: `npm run lint && npm test`

Expected: lint exits 0；production build and HTML tests pass。

- [ ] **Step 2: 检查实现边界**

Run: `rg -n "codex-preview|react-loading-skeleton|TO[D]O|TB[D]" app package.json tests`

Expected: no matches。

Run: `test -f dist/server/index.js && test -f dist/.openai/hosting.json`

Expected: exit 0。

- [ ] **Step 3: 使用 Sites Hosting 发布**

创建一次站点，保存返回的 `project_id`，提交并推送精确验证过的源码；使用插件 `scripts/package-site.sh` 生成部署包，保存一个版本并优先私密部署。

- [ ] **Step 4: 等待部署成功并打开线上地址**

轮询部署状态直到 `succeeded`，使用返回的精确 URL 在应用内打开一次，然后向用户提供该 URL。

## Plan Self-Review

- 规格覆盖：目标、品牌 token、八个页面区块、五类 GSAP 动效、响应式、减少动态、性能、HTML 验证与 Sites 发布均有对应任务。
- 占位扫描：计划未留下未定义实现项；虚构作品名称和文案已固定。
- 接口一致性：`StudioExperience` 只调用 `mountStudioMotion(root)`，其返回值统一为 React effect cleanup；选择器名称在组件和动画任务间一致。
