"use client";

import { useEffect, useRef, useState } from "react";
import {
  capabilities,
  navItems,
  processSteps,
  projects,
} from "./studio-data";
import { mountStudioMotion } from "./studio-motion";

export function StudioExperience() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!rootRef.current) return;
    return mountStudioMotion(rootRef.current);
  }, []);

  useEffect(() => {
    document.body.classList.toggle("menu-is-open", menuOpen);
    return () => document.body.classList.remove("menu-is-open");
  }, [menuOpen]);

  return (
    <div className="studio" ref={rootRef}>
      <div className="grain" aria-hidden="true" />
      <div className="cursor-glow" data-cursor-glow aria-hidden="true" />

      <header className="site-nav" data-site-nav>
        <a className="brand" href="#top" aria-label="NOVA/NULL Studio 首页">
          <span className="brand-mark" aria-hidden="true">
            N<span>/</span>N
          </span>
          <span className="brand-meta">CREATIVE SYSTEMS<br />SHANGHAI · 2026</span>
        </a>

        <nav className="desktop-nav" aria-label="主导航">
          {navItems.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>

        <a className="nav-status" href="#contact">
          <span className="status-dot" aria-hidden="true" />
          接受新项目
        </a>

        <button
          className="menu-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          onClick={() => setMenuOpen((current) => !current)}
        >
          <span>{menuOpen ? "关闭" : "菜单"}</span>
          <span className="menu-toggle__icon" aria-hidden="true" />
        </button>
      </header>

      <nav
        id="mobile-menu"
        className={`mobile-menu ${menuOpen ? "is-open" : ""}`}
        aria-label="移动端导航"
      >
        {navItems.map((item, index) => (
          <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>
            <span>0{index + 1}</span>{item.label}
          </a>
        ))}
      </nav>

      <main>
        <section className="hero" id="top" aria-labelledby="hero-title">
          <div className="hero-grid" aria-hidden="true" />
          <div className="hero-orbit hero-orbit--one" aria-hidden="true" />
          <div className="hero-orbit hero-orbit--two" aria-hidden="true" />

          <div className="hero-kicker" data-hero-meta>
            <span>独立创意工作室</span>
            <span>品牌 · 体验 · 动态 · 技术</span>
          </div>

          <h1 id="hero-title" className="hero-title">
            <span className="hero-line" data-hero-line><span>WE SHAPE</span></span>
            <span className="hero-line hero-line--offset" data-hero-line><span>THE UNSEEN</span></span>
          </h1>

          <div className="hero-bottom" data-hero-bottom>
            <p>
              NOVA/NULL 为处在变化前沿的团队，设计品牌、产品与数字体验。
              我们让技术拥有可以被感知的性格。
            </p>
            <a className="magnetic-button" href="#contact" data-magnetic>
              <span>预约一次创意碰撞</span>
              <span className="button-arrow" aria-hidden="true">↗</span>
            </a>
          </div>

          <div className="hero-index" data-hero-meta aria-hidden="true">
            <span>SCROLL TO</span>
            <span>ENTER FIELD</span>
            <i />
          </div>
        </section>

        <section className="work-section" id="work" aria-labelledby="work-title">
          <div className="section-intro" data-reveal>
            <span className="section-code">SELECTED WORK / 03</span>
            <h2 id="work-title">我们把抽象野心<br />变成真实体验。</h2>
            <p>三次跨越品牌、空间与代码的实验。</p>
          </div>

          <div className="project-pin" data-project-pin>
            <div className="project-track" data-project-track>
              {projects.map((project) => (
                <article
                  className="project-card"
                  data-project-card
                  data-accent={project.accent}
                  key={project.title}
                >
                  <div className="project-card__top">
                    <span>{project.index}</span>
                    <span>{project.category}</span>
                    <span>{project.year}</span>
                  </div>

                  <div className={`project-visual project-visual--${project.index}`} aria-hidden="true">
                    <div className="project-crosshair" />
                    <div className="project-core" />
                    <div className="project-scan" />
                    <span className="project-signal">{project.signal}</span>
                  </div>

                  <div className="project-card__bottom">
                    <div>
                      <span className="project-label">PROJECT / {project.index}</span>
                      <h3>{project.title}</h3>
                    </div>
                    <p>{project.summary}</p>
                    <span className="project-arrow" aria-hidden="true">↗</span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="capabilities-section" id="capabilities" aria-labelledby="capabilities-title">
          <div className="section-heading" data-reveal>
            <span className="section-code">CAPABILITIES / 04</span>
            <h2 id="capabilities-title">从一句话，<br />到一个完整世界。</h2>
          </div>

          <div className="capability-grid">
            {capabilities.map((capability, index) => (
              <article className="capability-card" key={capability.code} data-reveal>
                <div className="capability-card__head">
                  <span>{capability.code}</span>
                  <span>0{index + 1}</span>
                </div>
                <h3>{capability.title}</h3>
                <p>{capability.copy}</p>
                <div className="tag-row">
                  {capability.tags.map((tag) => <span key={tag}>{tag}</span>)}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="process-section" id="process" aria-labelledby="process-title">
          <div className="process-copy" data-reveal>
            <span className="section-code">OUR METHOD / 04</span>
            <h2 id="process-title">创造不是灵光一现，<br />是一次精准聚变。</h2>
            <p>策略先建立引力，设计与技术随后进入同一轨道。</p>
          </div>

          <div className="process-list">
            {processSteps.map((step) => (
              <article className="process-step" key={step.index} data-process-step>
                <span className="process-step__index">{step.index}</span>
                <h3>{step.title}</h3>
                <p>{step.copy}</p>
                <span className="process-step__pulse" aria-hidden="true" />
              </article>
            ))}
          </div>
        </section>

        <section className="manifesto-section" aria-label="品牌宣言">
          <div className="manifesto-meta" data-reveal>
            <span>FIELD NOTE / 2026.07</span>
            <span>31.2304° N · 121.4737° E</span>
          </div>
          <p className="manifesto" data-manifesto>
            未来不是一种<span>风格</span>。<br />
            它是我们现在<br />选择构建的<span>现实</span>。
          </p>
        </section>

        <section className="contact-section" id="contact" aria-labelledby="contact-title">
          <div className="contact-signal" aria-hidden="true" data-reveal>
            <span>OPEN CHANNEL</span>
            <i /><i /><i />
          </div>
          <div className="contact-main" data-reveal>
            <span className="section-code">START A PROJECT</span>
            <h2 id="contact-title">有一个还没有名字的<br />大胆想法？</h2>
            <a className="contact-link" href="mailto:hello@novanull.studio" data-magnetic>
              <span>hello@novanull.studio</span>
              <span aria-hidden="true">↗</span>
            </a>
          </div>
          <div className="contact-meta" data-reveal>
            <div><span>可用时间</span><strong>2026 Q3 / Q4</strong></div>
            <div><span>所在地</span><strong>上海 · 连接全球</strong></div>
            <div><span>响应时间</span><strong>48 小时内</strong></div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <span>© 2026 NOVA/NULL STUDIO</span>
        <span>MADE WITH INTENT &amp; MOTION</span>
        <a href="#top">回到顶部 ↑</a>
      </footer>

      <div className="scroll-progress" aria-hidden="true">
        <span className="scroll-progress__bar" data-scroll-progress />
      </div>
    </div>
  );
}
