<script setup lang="ts">
import { computed, onMounted, onBeforeUnmount } from 'vue'
import { Mail } from 'lucide-vue-next'

let observer: IntersectionObserver | null = null

function ageOn(date: Date) {
  const birthYear = 2004
  const birthMonth = 11
  const birthDay = 30
  let age = date.getFullYear() - birthYear
  if (date.getMonth() < birthMonth || (date.getMonth() === birthMonth && date.getDate() < birthDay)) {
    age -= 1
  }
  return age
}

const age = computed(() => ageOn(new Date()))
const currentYear = new Date().getFullYear()

interface Project {
  number: string
  category: string
  name: string
  description: string
  stack: string[]
  highlights: string[]
  liveUrl?: string
  githubUrl: string
  extraLinks?: { label: string; url: string }[]
}

const projects: Project[] = [
  {
    number: '01',
    category: 'Browser extension',
    name: 'Pintia 学习辅助工具',
    description: '整理 Pintia 题集与作业回顾，支持题库导出、AI 辅助作答和按题目 ID 校验回填。',
    stack: ['TypeScript', 'Manifest V3', 'Chrome / Edge'],
    highlights: [
      '题库与答案支持 JSON、Markdown 导出',
      '回填前校验题目 ID 与答案格式',
      '支持选择、判断、填空与编程题',
    ],
    githubUrl: 'https://github.com/quynj/pintia-answer-extension',
    extraLinks: [
      { label: '获取扩展', url: 'https://github.com/quynj/pintia-answer-extension/releases/latest' },
    ],
  },
  {
    number: '02',
    category: 'Web application',
    name: '题间 · 个人刷题室',
    description: '在浏览器里整理题库、日常练习、复习错题或进行模拟考试，作答进度保存在本机。',
    stack: ['TypeScript', 'Vue', 'Vite'],
    highlights: [
      '导入、合并题库并按题目 ID 去重',
      '练习与考试模式，支持草稿和交卷核对',
      '支持 Markdown、公式和代码高亮',
    ],
    liveUrl: 'https://quynj.github.io/practice/',
    githubUrl: 'https://github.com/quynj/practice-room',
    extraLinks: [
      { label: '使用指南', url: 'https://quynj.github.io/practice/guide/' },
    ],
  },
]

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
        <a class="brand" href="#/" aria-label="Quynj 首页">
          <span class="dot" aria-hidden="true"></span>quynj
        </a>
        <nav class="nav" aria-label="主导航">
          <a href="#work">项目</a>
          <a href="#playground">Playground</a>
          <a class="nav-ext" href="https://github.com/quynj" target="_blank" rel="noopener noreferrer">GitHub<span class="arrow" aria-hidden="true">↗</span></a>
        </nav>
      </div>
    </header>

    <main id="main">
      <section class="hero wrap" aria-label="个人资料">
        <div class="profile-card reveal">
          <div class="profile-grid">
            <article class="profile-tile profile-name">
              <div class="tile-label"><span>01</span> NAME</div>
              <h1>quynj</h1>
              <span class="name-caption">一名软件工程在读大学生</span>
            </article>
            <article class="profile-tile profile-age">
              <div class="tile-label"><span>02</span> AGE</div>
              <p class="age-value">{{ age }}<small>years</small></p>
            </article>
            <article class="profile-tile">
              <div class="tile-label"><span>03</span> WORK</div>
              <p class="tile-value">student</p>
            </article>
            <article class="profile-tile">
              <div class="tile-label"><span>04</span> OS</div>
              <p class="tile-value">macOS</p>
            </article>
            <article class="profile-tile">
              <div class="tile-label"><span>05</span> EDITOR</div>
              <p class="tile-value">Vim</p>
            </article>
            <article class="profile-tile profile-wide">
              <div class="tile-label"><span>06</span> LANGUAGES</div>
              <p class="tile-value">Java <i>·</i> TypeScript <i>·</i> Python</p>
            </article>
            <article class="profile-tile profile-wide">
              <div class="tile-label"><span>07</span> SKILLS</div>
              <p class="tile-value">Frontend <i>·</i> Backend</p>
            </article>
            <article class="profile-tile profile-contact profile-wide">
              <div class="tile-label"><span>08</span> CONTACT</div>
              <a class="profile-email" href="mailto:hi.yq@qq.com"><Mail :size="16" /> hi.yq@qq.com <span aria-hidden="true">↗</span></a>
            </article>
          </div>
        </div>
      </section>

      <section id="work" class="wrap section work-section">
        <div class="sec-head">
          <h1>项目</h1>
          <span class="mono">只是小小工具，欢迎“食用”</span>
        </div>

        <div class="project-list">
          <article v-for="project in projects" :key="project.number" class="project reveal">
            <div class="p-side">
              <span class="num">{{ project.number }}</span>
              <span class="kind">{{ project.category }}</span>
            </div>
            <div class="p-main">
              <h2>{{ project.name }}</h2>
              <p class="p-desc">{{ project.description }}</p>

              <div class="project-field">
                <h3>技术栈</h3>
                <ul class="stack-tags">
                  <li v-for="technology in project.stack" :key="technology">{{ technology }}</li>
                </ul>
              </div>

              <div class="project-field">
                <h3>项目亮点</h3>
                <ul class="p-feats">
                  <li v-for="highlight in project.highlights" :key="highlight">{{ highlight }}</li>
                </ul>
              </div>

              <div class="p-links">
                <a v-if="project.liveUrl" class="btn btn-sm" :href="project.liveUrl" target="_blank" rel="noopener noreferrer">在线体验<span class="arrow" aria-hidden="true">↗</span></a>
                <a class="txt-link" :href="project.githubUrl" target="_blank" rel="noopener noreferrer">GitHub 仓库 ↗</a>
                <a v-for="link in project.extraLinks" :key="link.url" class="txt-link" :href="link.url" target="_blank" rel="noopener noreferrer">{{ link.label }} ↗</a>
              </div>
            </div>
          </article>
        </div>
      </section>
    </main>

    <footer class="foot">
      <div class="wrap foot-inner">
        <span>© {{ currentYear }} Quynj</span>
        <div class="foot-links">
          <a href="https://github.com/quynj" target="_blank" rel="noopener noreferrer">GitHub</a>
          <a href="#main">回到顶部 ↑</a>
        </div>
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

.head {
  position: sticky;
  top: 0;
  z-index: 20;
  background: color-mix(in srgb, var(--paper) 88%, transparent);
  backdrop-filter: saturate(160%) blur(10px);
  -webkit-backdrop-filter: saturate(160%) blur(10px);
  border-bottom: 1px solid var(--line);
}

.head-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  min-height: 64px;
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
  background: #98c97b;
}

.nav {
  display: flex;
  align-items: center;
  gap: 24px;
  font-size: 13px;
  color: var(--muted);
}

.nav a {
  padding: 5px 0;
  border-bottom: 1px solid transparent;
  transition: color 0.18s ease, border-color 0.18s ease;
}

.nav a:hover {
  color: var(--ink);
  border-bottom-color: #98c97b;
}

.nav .arrow { margin-left: 3px; }

.hero {
  display: flex;
  justify-content: center;
  padding-top: clamp(52px, 9vw, 112px);
  padding-bottom: clamp(54px, 9vw, 108px);
}

.profile-card {
  width: min(100%, 780px);
  padding: 9px;
  border: 1px solid var(--line);
  border-radius: 8px;
  background: var(--card);
  box-shadow: 0 16px 42px rgba(48, 52, 36, 0.05);
}

.profile-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 8px;
}

.profile-tile {
  min-width: 0;
  min-height: 100px;
  padding: 13px 15px;
  border: 1px solid var(--line);
  border-radius: 5px;
  background: color-mix(in srgb, var(--paper) 52%, var(--card));
  transition: border-color 0.18s ease, transform 0.18s ease;
}

.profile-tile:hover { transform: translateY(-2px); border-color: color-mix(in srgb, #739c59 48%, var(--line)); }
.profile-name { position: relative; display: flex; min-height: 145px; grid-column: span 2; flex-direction: column; justify-content: space-between; overflow: hidden; border-color: #29412e; background: #152219; color: #f0f3ea; }
.profile-name::after { position: absolute; right: -44px; bottom: -96px; width: 220px; height: 220px; border: 1px solid rgba(164, 202, 131, 0.22); border-radius: 50%; box-shadow: 0 0 0 22px rgba(164, 202, 131, 0.035), 0 0 0 46px rgba(164, 202, 131, 0.025); content: ''; pointer-events: none; }
.tile-label { display: flex; align-items: center; gap: 8px; color: var(--muted); font-family: var(--mono); font-size: 9px; letter-spacing: 0.11em; }
.tile-label span { color: #739c59; font-size: 9px; }
.profile-name .tile-label, .profile-age .tile-label { color: color-mix(in srgb, currentColor 58%, transparent); }
.profile-name .tile-label span { color: #a4ca83; }
.profile-name h1 { position: relative; z-index: 1; margin: auto 0 0; font-family: var(--mono); font-size: clamp(34px, 5vw, 52px); font-weight: 500; letter-spacing: -0.07em; line-height: 1.15; }
.name-caption { position: relative; z-index: 1; margin-top: 5px; color: #a4ca83; font-family: var(--mono); font-size: 8px; letter-spacing: 0.11em; }
.profile-age { grid-column: span 1; background: color-mix(in srgb, #739c59 11%, var(--card)); }
.age-value { display: flex; align-items: baseline; gap: 7px; margin: 15px 0 0; color: #68894f; font-family: var(--mono); font-size: 34px; font-weight: 500; letter-spacing: -0.06em; line-height: 1; font-variant-numeric: tabular-nums; }
.age-value small { color: var(--muted); font-family: var(--sans); font-size: 10px; font-weight: 400; letter-spacing: 0; }
.tile-value { margin: 17px 0 0; color: var(--ink); font-size: 15px; font-weight: 550; line-height: 1.4; overflow-wrap: anywhere; }
.tile-value i { padding: 0 3px; color: #739c59; font-style: normal; }
.profile-wide { grid-column: span 2; min-height: 91px; }
.profile-contact { display: flex; flex-direction: column; justify-content: space-between; }
.profile-email { display: inline-flex; align-items: center; gap: 8px; margin-top: 15px; color: var(--ink); font-family: var(--mono); font-size: 12px; transition: color 0.18s ease; }
.profile-email svg, .profile-email span { color: #739c59; }
.profile-email:hover { color: #739c59; }

.section { border-top: 1px solid var(--line); }

.sec-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 20px;
  padding: 38px 0 4px;
}

.sec-head h1 { margin: 0; font-size: 18px; font-weight: 600; letter-spacing: 0.01em; }
.mono { color: var(--muted); }

.project {
  display: grid;
  grid-template-columns: 152px minmax(0, 1fr);
  gap: 0 36px;
  padding: 34px 0 42px;
  border-top: 1px solid var(--line);
}

.project:first-child { margin-top: 20px; }
.p-side { display: flex; flex-direction: column; gap: 6px; padding-top: 5px; }
.num { color: #719255; font-family: var(--mono); font-size: 12px; letter-spacing: 0.1em; }
.kind { color: var(--muted); font-size: 12px; }
.p-main h2 { margin: 0; font-size: clamp(20px, 2.8vw, 25px); line-height: 1.35; font-weight: 600; letter-spacing: -0.02em; }
.p-desc { max-width: 62ch; margin: 12px 0 0; color: var(--muted); font-size: 14px; line-height: 1.85; }

.project-field { margin-top: 21px; }
.project-field h3 { margin: 0 0 9px; color: var(--muted); font-family: var(--mono); font-size: 10px; font-weight: 500; letter-spacing: 0.1em; text-transform: uppercase; }
.stack-tags { display: flex; flex-wrap: wrap; gap: 7px; margin: 0; padding: 0; list-style: none; }
.stack-tags li { padding: 3px 8px; border: 1px solid var(--line); border-radius: 3px; color: var(--muted); font-family: var(--mono); font-size: 10px; }
.p-feats { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 6px 24px; margin: 0; padding: 0; list-style: none; }
.p-feats li { position: relative; padding-left: 13px; font-size: 13px; line-height: 1.7; }
.p-feats li::before { position: absolute; top: 0.75em; left: 0; width: 5px; height: 5px; border-radius: 50%; background: #98c97b; content: ''; }

.p-links { display: flex; flex-wrap: wrap; align-items: center; gap: 10px 20px; margin-top: 24px; }
.btn { display: inline-flex; align-items: center; gap: 8px; height: 38px; padding: 0 14px; border-radius: 4px; background: var(--btn); color: var(--btn-text); font-size: 12px; transition: background-color 0.18s ease, transform 0.18s ease; }
.btn:hover { transform: translateY(-1px); }
.btn .arrow { opacity: 0.75; }
.btn-sm { height: 34px; }
.txt-link { padding-bottom: 2px; border-bottom: 1px solid var(--line-strong); color: var(--muted); font-size: 12px; transition: color 0.18s ease, border-color 0.18s ease; }
.txt-link:hover { color: var(--ink); border-bottom-color: #98c97b; }

.foot { margin-top: auto; border-top: 1px solid var(--line); }
.foot-inner { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 14px 24px; padding-top: 22px; padding-bottom: 28px; color: var(--muted); font-family: var(--mono); font-size: 10px; letter-spacing: 0.045em; }
.foot-links { display: flex; flex-wrap: wrap; gap: 12px 20px; }
.foot-inner a { border-bottom: 1px solid transparent; transition: color 0.18s ease, border-color 0.18s ease; }
.foot-inner a:hover { color: var(--ink); border-bottom-color: #98c97b; }

@media (max-width: 760px) {
  .project { grid-template-columns: 1fr; gap: 12px; }
  .p-side { flex-direction: row; align-items: baseline; gap: 12px; }
  .p-feats { grid-template-columns: 1fr; }
}

@media (max-width: 620px) {
  .head-inner { min-height: 60px; }
  .nav { gap: 12px; font-size: 11px; }
  .brand { gap: 7px; font-size: 17px; }
  .profile-card { padding: 7px; }
  .profile-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 6px; }
  .profile-name { min-height: 126px; grid-column: span 2; }
  .profile-age { grid-column: span 1; }
  .profile-wide { min-height: 84px; }
  .tile-value { font-size: 13px; }
  .profile-email { font-size: 11px; }
  .sec-head { padding-top: 29px; }
  .project { padding: 27px 0 32px; }
  .foot-inner { align-items: flex-start; flex-direction: column; }
}
</style>
