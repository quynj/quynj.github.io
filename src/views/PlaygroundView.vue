<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from 'vue'
import { MousePointer2, Zap } from 'lucide-vue-next'
import PixelPadCard from '../components/PixelPadCard.vue'

type GamePhase = 'idle' | 'waiting' | 'ready' | 'result' | 'early'
const STORAGE_KEY = 'playground_best_reaction_ms'
const phase = ref<GamePhase>('idle')
const reactionMs = ref<number | null>(null)
const bestMs = ref<number | null>(Number(localStorage.getItem(STORAGE_KEY)) || null)
let timer: number | null = null
let startTime = 0

const rankLabel = computed(() => {
  const ms = reactionMs.value
  if (ms === null) return ''
  if (ms < 180) return '反应很快'
  if (ms < 260) return '手速不错'
  if (ms < 380) return '稳定发挥'
  return '再试一次？'
})

function clearTimer() {
  if (timer !== null) {
    window.clearTimeout(timer)
    timer = null
  }
}

function startGame() {
  clearTimer()
  reactionMs.value = null
  phase.value = 'waiting'
  timer = window.setTimeout(() => {
    phase.value = 'ready'
    startTime = performance.now()
  }, 1300 + Math.random() * 2100)
}

function handlePadClick() {
  if (phase.value === 'idle' || phase.value === 'result' || phase.value === 'early') {
    startGame()
    return
  }
  if (phase.value === 'waiting') {
    clearTimer()
    phase.value = 'early'
    return
  }
  if (phase.value === 'ready') {
    const elapsed = Math.round(performance.now() - startTime)
    reactionMs.value = elapsed
    phase.value = 'result'
    if (bestMs.value === null || elapsed < bestMs.value) {
      bestMs.value = elapsed
      localStorage.setItem(STORAGE_KEY, String(elapsed))
    }
  }
}

onBeforeUnmount(clearTimer)
</script>

<template>
  <div class="pg">
    <header class="pg-header">
      <a class="pg-brand" href="#/">quynj <span>/ Playground</span></a>
      <a class="pg-return" href="#/">返回主页 <span aria-hidden="true">↗</span></a>
    </header>

    <main class="pg-main">
      <section class="pg-intro">
        <p class="pg-kicker">A small space to play</p>
        <h1>Playground</h1>
        <p>像素画画 · 鼠标反应测试</p>
      </section>

      <div class="pg-tools">
        <PixelPadCard />
        <section class="reaction-card" aria-labelledby="reaction-title">
          <header class="reaction-heading">
            <div>
              <p class="tool-kicker">02 / Reflex</p>
              <h2 id="reaction-title">鼠标反应测试</h2>
            </div>
            <span class="tool-icon"><Zap :size="17" /></span>
          </header>

          <div class="reaction-copy">
            <p>等颜色变绿，再尽快点击。</p>
            <div v-if="bestMs" class="best-score">个人最佳 <strong>{{ bestMs }} ms</strong></div>
          </div>

          <button class="reaction-pad" :class="'phase-' + phase" :aria-live="phase === 'result' ? 'polite' : 'off'" @click="handlePadClick">
            <template v-if="phase === 'idle'">
              <MousePointer2 :size="20" />
              <strong>点击开始</strong>
              <span>等绿色出现</span>
            </template>
            <template v-else-if="phase === 'waiting'">
              <span class="waiting-dot" />
              <strong>准备好</strong>
              <span>看到绿色再点</span>
            </template>
            <template v-else-if="phase === 'ready'"><strong>现在点击</strong></template>
            <template v-else-if="phase === 'early'"><strong>太早了</strong><span>点击重新开始</span></template>
            <template v-else>
              <strong class="result-time">{{ reactionMs }} <small>ms</small></strong>
              <span>{{ rankLabel }}</span>
              <span class="restart-note">点击再测一次</span>
            </template>
          </button>

          <p class="reaction-footnote">每次等待时间不同，抢先点击会重新开始。</p>
        </section>
      </div>

      <footer class="pg-footer">
        <span>Made for a little break.</span>
        <a href="mailto:hi.yq@qq.com">Say hello ↗</a>
      </footer>
    </main>
  </div>
</template>

<style scoped>
.pg {
  --pg-ink: var(--ink);
  --pg-muted: var(--muted);
  --pg-line: var(--line);
  --pg-card: var(--card);
  --pg-green: #739c59;
  min-height: 100vh;
  color: var(--pg-ink);
  background: var(--paper);
}

@media (prefers-color-scheme: dark) {
  .pg { --pg-green: #a4ca83; }
}

.pg-header {
  min-height: 62px;
  padding: 0 max(22px, calc((100vw - 1080px) / 2 + 32px));
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1px solid var(--pg-line);
  background: color-mix(in srgb, var(--paper) 90%, transparent);
}

.pg-brand { font-family: var(--serif); font-size: 17px; }
.pg-brand span { margin-left: 5px; color: var(--pg-muted); font-family: var(--sans); font-size: 12px; }
.pg-return { color: var(--pg-muted); font-size: 12px; transition: color 0.18s ease; }
.pg-return:hover, .pg-footer a:hover { color: var(--pg-ink); }
.pg-return span { margin-left: 3px; }

.pg-main { width: min(100% - 48px, 1080px); margin: 0 auto; }
.pg-intro { padding: clamp(42px, 7vw, 78px) 0 30px; }
.pg-kicker { margin: 0 0 8px; color: var(--pg-green); font-family: var(--mono); font-size: 10px; letter-spacing: 0.11em; text-transform: uppercase; }
.pg-intro h1 { margin: 0; font-size: clamp(32px, 5vw, 46px); line-height: 1.15; letter-spacing: -0.035em; font-weight: 600; }
.pg-intro > p:last-child { margin: 11px 0 0; color: var(--pg-muted); font-size: 14px; }

.pg-tools { display: grid; grid-template-columns: minmax(0, 1.4fr) minmax(280px, 0.8fr); gap: 18px; align-items: stretch; }
.reaction-card { min-width: 0; padding: clamp(18px, 3vw, 26px); border: 1px solid var(--pg-line); border-radius: 6px; background: var(--pg-card); box-shadow: 0 12px 30px rgba(48, 52, 36, 0.035); }
.reaction-heading { display: flex; justify-content: space-between; align-items: center; gap: 12px; }
.tool-kicker { margin: 0 0 5px; color: var(--pg-green); font-family: var(--mono); font-size: 9px; letter-spacing: 0.1em; text-transform: uppercase; }
.reaction-heading h2 { margin: 0; font-size: 18px; font-weight: 600; letter-spacing: -0.02em; }
.tool-icon { display: grid; width: 35px; height: 35px; place-items: center; border: 1px solid var(--pg-line); border-radius: 50%; color: var(--pg-green); }
.reaction-copy { display: flex; align-items: baseline; justify-content: space-between; gap: 10px; margin: 22px 0 12px; color: var(--pg-muted); font-size: 11px; }
.reaction-copy p { margin: 0; }
.best-score { white-space: nowrap; font-size: 9px; }
.best-score strong { margin-left: 4px; color: var(--pg-ink); font-family: var(--mono); font-weight: 500; }
.reaction-pad { display: flex; width: 100%; min-height: 270px; flex-direction: column; align-items: center; justify-content: center; gap: 9px; padding: 22px; border: 1px solid var(--pg-line); border-radius: 4px; background: color-mix(in srgb, var(--pg-line) 22%, var(--pg-card)); color: var(--pg-ink); cursor: pointer; transition: background 0.16s ease, color 0.16s ease, transform 0.12s ease; }
.reaction-pad:active { transform: scale(0.99); }
.reaction-pad strong { font-size: 17px; font-weight: 600; }
.reaction-pad > span { color: var(--pg-muted); font-size: 11px; }
.phase-waiting { background: color-mix(in srgb, #c79d4a 18%, var(--pg-card)); }
.waiting-dot { width: 9px; height: 9px; border-radius: 50%; background: #c79d4a; }
.phase-ready { border-color: #628953; background: #84aa6d; color: #152212; }
.phase-ready > span { color: rgba(21, 34, 18, 0.72); }
.phase-early { background: color-mix(in srgb, #c56e57 17%, var(--pg-card)); }
.result-time { color: var(--pg-green); font-family: var(--mono); font-size: 38px !important; font-variant-numeric: tabular-nums; line-height: 1; }
.result-time small { font-size: 14px; font-weight: 500; }
.restart-note { margin-top: 6px; }
.reaction-footnote { margin: 10px 0 0; color: var(--pg-muted); font-size: 10px; line-height: 1.6; }
.pg-footer { display: flex; justify-content: space-between; gap: 16px; margin-top: 40px; padding: 18px 0 26px; border-top: 1px solid var(--pg-line); color: var(--pg-muted); font-family: var(--mono); font-size: 10px; letter-spacing: 0.03em; }
.pg-footer a { transition: color 0.18s ease; }

@media (max-width: 760px) {
  .pg-tools { grid-template-columns: minmax(0, 1fr); }
  .reaction-pad { min-height: 220px; }
}

@media (max-width: 520px) {
  .pg-header { min-height: 58px; padding: 0 20px; }
  .pg-main { width: calc(100% - 40px); }
  .pg-intro { padding: 42px 0 23px; }
  .pg-footer { flex-direction: column; }
  .reaction-card { padding: 17px 15px; }
  .reaction-pad { min-height: 190px; }
}
</style>
