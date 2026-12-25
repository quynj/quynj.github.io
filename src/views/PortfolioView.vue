<script setup lang="ts">
import { onMounted, onBeforeUnmount } from 'vue'

let observer: IntersectionObserver | null = null

onMounted(() => {
  const items = Array.from(document.querySelectorAll<HTMLElement>('.reveal'))
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  if (reduce || !('IntersectionObserver' in window)) {
    items.forEach((el) => el.classList.add('in'))
    return
  }

  document.documentElement.classList.add('js-reveal')
  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in')
          observer?.unobserve(entry.target)
        }
      })
    },
    { rootMargin: '0px 0px -12% 0px', threshold: 0.05 },
  )

  items.forEach((el) => observer?.observe(el))
})

onBeforeUnmount(() => {
  document.documentElement.classList.remove('js-reveal')
  observer?.disconnect()
  observer = null
})
</script>

<template>
  <div class="site">
    <header class="head">
      <div class="wrap head-inner">
        <a class="brand" href="#/" aria-label="回到首页">
          <span class="dot" aria-hidden="true"></span>quynj
        </a>
        <nav class="nav">
          <a href="#work">项目</a>
          <a href="#about">关于</a>
          <a
            class="nav-ext"
            href="https://github.com/quynj"
            target="_blank"
            rel="noopener noreferrer"
            >GitHub<span class="arrow">↗</span></a
          >
        </nav>
      </div>
    </header>

    <main id="main">
      <!-- ===== 首屏 ===== -->
      <section class="hero wrap">
        <p class="eyebrow">个人主页 · 2026</p>
        <h1>先做给自己用，<br />再<span class="mark">放进互联网</span>。</h1>
        <p class="lead">
          我是 Quynj，软件工程本科在读，主要写 Java 后端和前端。这里放着两个已经上线、打开就能用的项目：一个帮你在
          Pintia 上少做重复劳动，一个让你不用登录也能安静刷题。
        </p>
        <div class="actions">
          <a class="btn" href="#work">查看项目<span class="arrow">↓</span></a>
          <a
            class="btn btn-ghost"
            href="https://github.com/quynj"
            target="_blank"
            rel="noopener noreferrer"
            >GitHub<span class="arrow">↗</span></a
          >
        </div>
        <ul class="facts">
          <li>Java 后端</li>
          <li>TypeScript</li>
          <li>Vue</li>
          <li>一点设计</li>
        </ul>
      </section>

      <!-- ===== 项目 ===== -->
      <section id="work" class="wrap section">
        <div class="sec-head">
          <h2>项目</h2>
          <span class="mono">02 项 · 持续更新</span>
        </div>

        <article class="project reveal">
          <div class="p-side">
            <span class="num">01</span>
            <span class="kind">浏览器扩展</span>
          </div>
          <div class="p-main">
            <h3>
              <a
                href="https://github.com/quynj/pintia-answer-extension"
                target="_blank"
                rel="noopener noreferrer"
                >Pintia 学习辅助工具</a
              >
            </h3>
            <p class="p-meta">
              Chrome / Edge · Manifest V3 · TypeScript · GPL-3.0
            </p>
            <p class="p-desc">
              在 Pintia 题集页里识别题目，把题库、作业回顾和答案导出成手上的文件；接上自己配置的模型生成答案，校验后按题目
              ID 精确回填，并随时检查题集的作答进度。
            </p>
            <ul class="p-feats">
              <li>题库 JSON、题库 Markdown、答案 JSON 一键导出</li>
              <li>AI 生成与可选复核，回填前先过校验</li>
              <li>按题目 ID 定位，覆盖选择、判断、填空与编程</li>
              <li>不绕过登录，不读取隐藏答案，不执行题目代码</li>
            </ul>
            <div class="p-links">
              <a
                class="btn btn-sm"
                href="https://github.com/quynj/pintia-answer-extension/releases/latest"
                target="_blank"
                rel="noopener noreferrer"
                >安装扩展<span class="arrow">↗</span></a
              >
              <a
                class="txt-link"
                href="https://github.com/quynj/pintia-answer-extension"
                target="_blank"
                rel="noopener noreferrer"
                >仓库</a
              >
              <a
                class="txt-link"
                href="https://github.com/quynj/pintia-answer-extension/issues"
                target="_blank"
                rel="noopener noreferrer"
                >反馈</a
              >
            </div>
          </div>
        </article>

        <article class="project reveal">
          <div class="p-side">
            <span class="num">02</span>
            <span class="kind">静态网页应用</span>
          </div>
          <div class="p-main">
            <h3>
              <a
                href="https://quynj.github.io/practice/"
                target="_blank"
                rel="noopener noreferrer"
                >题间 · 个人刷题室</a
              >
            </h3>
            <p class="p-meta">纯前端 · 无需账号 · 数据留在本机</p>
            <p class="p-desc">
              从内置目录挑一套题库，或导入通用 JSON 与旧版 Pintia 导出文件；练习、随机抽题、错题复习和模拟考试都在同一个页面里完成，答案按题目
              ID 精确配对。
            </p>
            <ul class="p-feats">
              <li>题库导入、合并与按题目 ID 去重</li>
              <li>练习与考试双模式，含草稿、倒计时和交卷核对</li>
              <li>浅色与深色主题，Markdown、公式、代码高亮</li>
              <li>没有后端，作答与进度只存在当前浏览器</li>
            </ul>
            <div class="p-links">
              <a
                class="btn btn-sm"
                href="https://quynj.github.io/practice/"
                target="_blank"
                rel="noopener noreferrer"
                >打开刷题室<span class="arrow">↗</span></a
              >
              <a
                class="txt-link"
                href="https://quynj.github.io/practice/guide/"
                target="_blank"
                rel="noopener noreferrer"
                >使用指南</a
              >
              <a
                class="txt-link"
                href="https://github.com/quynj/practice-room"
                target="_blank"
                rel="noopener noreferrer"
                >仓库</a
              >
            </div>
          </div>
        </article>
      </section>

      <!-- ===== 关于 ===== -->
      <section id="about" class="wrap section about reveal">
        <h2>关于</h2>
        <div class="about-body">
          <p>
            本科在读，软件工程方向。大部分时间花在后端接口、数据库和页面细节上；遇到反复出现的麻烦，就顺手写个工具把它解决掉。
          </p>
          <p>
            上面两个项目都是这样来的：先在自用里跑顺，再整理成别人也能上手的形态。<em
              >文档、隐私边界和可维护性</em
            >是我最在意的部分——所以刷题室没有账号，扩展也不会绕过登录。
          </p>
          <dl class="stack">
            <div class="stack-row">
              <dt>技术栈</dt>
              <dd>Java / Spring Boot / MySQL / TypeScript / Vue</dd>
            </div>
            <div class="stack-row">
              <dt>在做的事</dt>
              <dd>打磨刷题室的题库整理流程，顺手给扩展补文档</dd>
            </div>
            <div class="stack-row">
              <dt>联系</dt>
              <dd>
                <a class="txt-link" href="mailto:hi.yq@qq.com">hi.yq@qq.com</a>
                <span class="sep">·</span>
                <a
                  class="txt-link"
                  href="https://github.com/quynj"
                  target="_blank"
                  rel="noopener noreferrer"
                  >GitHub</a
                >
              </dd>
            </div>
          </dl>
        </div>
      </section>
    </main>

    <footer class="foot">
      <div class="wrap foot-inner">
        <span>© 2026 Quynj · 手写前端，没有后端</span>
        <span class="foot-links">
          <a href="https://github.com/quynj" target="_blank" rel="noopener noreferrer"
            >全部仓库</a
          >
          <a href="#playground">极客便利店</a>
          <a href="#main">回到顶部</a>
        </span>
      </div>
    </footer>
  </div>
</template>

<style scoped>
.site {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

/* ===== 页眉 ===== */
.head {
  position: sticky;
  top: 0;
  z-index: 20;
  background: color-mix(in srgb, var(--paper) 86%, transparent);
  backdrop-filter: saturate(180%) blur(12px);
  -webkit-backdrop-filter: saturate(180%) blur(12px);
  border-bottom: 1px solid var(--line);
}

.head-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 60px;
}

.brand {
  display: inline-flex;
  align-items: center;
  gap: 9px;
  font-family: var(--serif);
  font-size: 19px;
  letter-spacing: 0.01em;
}

.dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--marker);
  transition: transform 0.2s ease;
}

.brand:hover .dot {
  transform: scale(1.6);
}

.nav {
  display: flex;
  align-items: center;
  gap: 22px;
  font-size: 13.5px;
  color: var(--muted);
}

.nav a {
  padding: 4px 0;
  border-bottom: 1px solid transparent;
  transition: color 0.18s ease, border-color 0.18s ease;
}

.nav a:hover {
  color: var(--ink);
  border-bottom-color: var(--marker);
}

.nav .arrow {
  margin-left: 2px;
  font-size: 11px;
}

/* ===== 首屏 ===== */
.hero {
  padding: 96px 32px 72px;
}

.eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  margin: 0 0 28px;
  font-family: var(--mono);
  font-size: 11px;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: var(--muted);
}

.eyebrow::before {
  content: '';
  width: 18px;
  height: 1px;
  background: var(--line-strong);
}

h1 {
  margin: 0;
  max-width: 20ch;
  font-size: clamp(36px, 6vw, 64px);
  font-weight: 600;
  line-height: 1.12;
  letter-spacing: -0.035em;
}

.mark {
  display: inline-block;
  padding-bottom: 0.02em;
  border-bottom: 0.11em solid var(--marker);
}

.lead {
  margin: 26px 0 0;
  max-width: 52ch;
  font-size: 16.5px;
  line-height: 1.95;
  color: var(--muted);
}

.actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
  margin-top: 34px;
}

.btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: 40px;
  padding: 0 18px;
  border-radius: 12px;
  background: var(--btn);
  color: var(--btn-text);
  font-size: 13.5px;
  letter-spacing: 0.01em;
  transition: transform 0.18s ease, box-shadow 0.18s ease;
}

.btn:hover {
  transform: translateY(-1px);
  box-shadow: var(--shadow);
}

.btn .arrow {
  font-size: 12px;
  opacity: 0.75;
}

.btn-ghost {
  background: transparent;
  color: var(--ink);
  border: 1px solid var(--line-strong);
}

.btn-ghost:hover {
  border-color: var(--ink);
  box-shadow: none;
}

.btn-sm {
  height: 36px;
  padding: 0 15px;
  font-size: 13px;
}

.facts {
  display: flex;
  flex-wrap: wrap;
  gap: 0 14px;
  margin: 44px 0 0;
  padding: 0;
  list-style: none;
}

.facts li {
  position: relative;
  font-family: var(--mono);
  font-size: 11.5px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--muted);
}

.facts li + li::before {
  content: '·';
  position: absolute;
  left: -9px;
  color: var(--line-strong);
}

/* ===== 通用小节 ===== */
.section {
  border-top: 1px solid var(--line);
}

.sec-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 20px;
  padding: 46px 0 4px;
}

.sec-head h2,
.about h2 {
  margin: 0;
  font-size: 15px;
  font-weight: 600;
  letter-spacing: 0.02em;
}

/* ===== 项目 ===== */
.project {
  display: grid;
  grid-template-columns: 132px minmax(0, 1fr);
  gap: 0 40px;
  padding: 40px 0 46px;
  border-top: 1px solid var(--line);
}

.p-side {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding-top: 6px;
}

.num {
  font-family: var(--mono);
  font-size: 12px;
  letter-spacing: 0.12em;
  color: var(--muted);
  transition: color 0.2s ease;
}

.kind {
  font-size: 12px;
  color: var(--muted);
}

.project:hover .num {
  color: var(--accent);
}

.p-main h3 {
  margin: 0;
  font-size: clamp(21px, 2.6vw, 26px);
  font-weight: 600;
  letter-spacing: -0.02em;
  line-height: 1.35;
}

.p-main h3 a {
  background-image: linear-gradient(var(--marker), var(--marker));
  background-repeat: no-repeat;
  background-size: 0 1.5px;
  background-position: 0 100%;
  transition: background-size 0.25s ease;
}

.p-main h3 a:hover {
  background-size: 100% 1.5px;
}

.p-meta {
  margin: 10px 0 0;
  font-family: var(--mono);
  font-size: 11px;
  letter-spacing: 0.09em;
  text-transform: uppercase;
  color: var(--muted);
}

.p-desc {
  margin: 18px 0 0;
  max-width: 60ch;
  font-size: 15px;
  line-height: 1.9;
  color: var(--muted);
}

.p-feats {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 6px 28px;
  margin: 20px 0 0;
  padding: 0;
  list-style: none;
  max-width: 70ch;
}

.p-feats li {
  position: relative;
  padding-left: 16px;
  font-size: 13.5px;
  line-height: 1.7;
}

.p-feats li::before {
  content: '';
  position: absolute;
  left: 0;
  top: 0.78em;
  width: 6px;
  height: 1px;
  background: var(--line-strong);
}

.p-links {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px 22px;
  margin-top: 26px;
}

.txt-link {
  font-size: 13.5px;
  color: var(--muted);
  padding-bottom: 2px;
  border-bottom: 1px solid var(--line-strong);
  transition: color 0.18s ease, border-color 0.18s ease;
}

.txt-link:hover {
  color: var(--ink);
  border-bottom-color: var(--marker);
}

/* ===== 关于 ===== */
.about {
  display: grid;
  grid-template-columns: 132px minmax(0, 1fr);
  gap: 0 40px;
  padding: 46px 0 72px;
}

.about h2 {
  padding-top: 4px;
}

.about-body {
  max-width: 62ch;
}

.about-body p {
  margin: 0 0 16px;
  font-size: 15px;
  line-height: 1.95;
  color: var(--muted);
}

.about-body em {
  font-style: normal;
  font-weight: 500;
  border-bottom: 2px solid var(--marker);
  padding-bottom: 1px;
}

.stack {
  display: grid;
  gap: 10px;
  margin: 30px 0 0;
  padding: 22px 0 0;
  border-top: 1px solid var(--line);
}

.stack-row {
  display: grid;
  grid-template-columns: 84px minmax(0, 1fr);
  gap: 16px;
  font-size: 13.5px;
}

.stack-row dt {
  padding-top: 3px;
  font-family: var(--mono);
  font-size: 11px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--muted);
}

.stack-row dd {
  margin: 0;
  color: var(--ink);
}

.sep {
  margin: 0 8px;
  color: var(--line-strong);
}

/* ===== 页脚 ===== */
.foot {
  margin-top: auto;
  border-top: 1px solid var(--line);
}

.foot-inner {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px 24px;
  padding: 26px 0 34px;
  font-family: var(--mono);
  font-size: 11px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--muted);
}

.foot-links {
  display: flex;
  gap: 18px;
}

.foot-inner a {
  border-bottom: 1px solid transparent;
  transition: color 0.18s ease, border-color 0.18s ease;
}

.foot-inner a:hover {
  color: var(--ink);
  border-bottom-color: var(--marker);
}

/* ===== 响应式 ===== */
@media (max-width: 860px) {
  .hero {
    padding: 68px 32px 56px;
  }

  .project,
  .about {
    grid-template-columns: 1fr;
    gap: 14px;
  }

  .p-side {
    flex-direction: row;
    align-items: baseline;
    gap: 12px;
    padding-top: 0;
  }

  .p-feats {
    grid-template-columns: 1fr;
  }

  .about h2 {
    padding-top: 0;
  }

  .stack-row {
    grid-template-columns: 1fr;
    gap: 2px;
  }
}

@media (max-width: 560px) {
  .wrap,
  .hero {
    padding-left: 22px;
    padding-right: 22px;
  }

  .nav {
    gap: 16px;
    font-size: 13px;
  }

  .lead {
    font-size: 15.5px;
  }

  .sec-head {
    padding-top: 38px;
  }
}
</style>
