<script setup lang="ts">
import { ref, computed, onBeforeUnmount } from 'vue'
import { Zap } from 'lucide-vue-next'
import { soundEngine } from '../utils/soundEngine'

type GamePhase = 'idle' | 'waiting' | 'ready' | 'result' | 'early'

const STORAGE_KEY = 'playground_best_reaction_ms'
const phase = ref<GamePhase>('idle')
const reactionMs = ref<number | null>(null)
const bestMs = ref<number | null>(
  Number(localStorage.getItem(STORAGE_KEY)) || null
)

let timer: number | null = null
let startTime = 0

const rankLabel = computed(() => {
  const ms = reactionMs.value
  if (ms === null) return ''
  if (ms < 180) return '⚡ 赛博闪电手'
  if (ms < 240) return '🔥 电竞预备役'
  if (ms < 320) return '😎 人类正常巅峰'
  if (ms < 450) return '☕ 该喝冰美式了'
  return '🐢 树懒荣誉市民'
})

function clearTimer() {
  if (timer !== null) {
    window.clearTimeout(timer)
    timer = null
  }
}

function startGame() {
  clearTimer()
  phase.value = 'waiting'
  const delay = 1400 + Math.random() * 2400
  timer = window.setTimeout(() => {
    phase.value = 'ready'
    startTime = performance.now()
    soundEngine.playKeyClick(0.5)
  }, delay)
}

function handlePadClick() {
  if (phase.value === 'idle' || phase.value === 'result' || phase.value === 'early') {
    startGame()
    return
  }
  if (phase.value === 'waiting') {
    clearTimer()
    phase.value = 'early'
    soundEngine.playKeyClick(-0.6)
    return
  }
  if (phase.value === 'ready') {
    const elapsed = Math.round(performance.now() - startTime)
    reactionMs.value = elapsed
    phase.value = 'result'
    soundEngine.playGachaPop()
    if (bestMs.value === null || elapsed < bestMs.value) {
      bestMs.value = elapsed
      localStorage.setItem(STORAGE_KEY, String(elapsed))
    }
  }
}

onBeforeUnmount(clearTimer)
</script>

<template>
  <section class="bento-card">
    <div class="card-header">
      <div class="card-title">
        <Zap :size="16" />
        <span>极简反应力测试仪</span>
      </div>
      <span v-if="bestMs" class="card-badge">最佳 {{ bestMs }} ms</span>
    </div>

    <button
      class="reaction-pad"
      :class="`phase-${phase}`"
      @click="handlePadClick"
    >
      <template v-if="phase === 'idle'">
        <span class="pad-title">点击开始测试</span>
        <span class="pad-sub">变绿的瞬间立刻点击</span>
      </template>

      <template v-else-if="phase === 'waiting'">
        <span class="pad-title">稳住，别抢跑...</span>
        <span class="pad-sub">等它变成绿色</span>
      </template>

      <template v-else-if="phase === 'ready'">
        <span class="pad-title">点！现在！</span>
      </template>

      <template v-else-if="phase === 'early'">
        <span class="pad-title">太快啦，抢跑了！</span>
        <span class="pad-sub">点击重新开始</span>
      </template>

      <template v-else-if="phase === 'result'">
        <span class="pad-ms">{{ reactionMs }} <small>ms</small></span>
        <span class="pad-rank">{{ rankLabel }}</span>
        <span class="pad-sub">点击再来一局</span>
      </template>
    </button>
  </section>
</template>

<style scoped>
.reaction-pad {
  flex: 1;
  min-height: 150px;
  border-radius: 18px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding: 20px;
  border: 1px solid var(--border-card);
  transition: background-color 0.12s ease, transform 0.08s ease;
}

.reaction-pad:active {
  transform: scale(0.98);
}

.phase-idle,
.phase-result {
  background: var(--bg-surface);
  color: var(--text-primary);
}

.phase-waiting {
  background: rgba(245, 158, 11, 0.22);
  border-color: rgba(245, 158, 11, 0.5);
  color: #fbbf24;
}

.phase-ready {
  background: #22c55e;
  border-color: #16a34a;
  color: #052e16;
}

.phase-early {
  background: rgba(244, 63, 94, 0.2);
  border-color: rgba(244, 63, 94, 0.5);
  color: #fb7185;
}

.pad-title {
  font-size: 20px;
  font-weight: 800;
}

.pad-ms {
  font-size: 40px;
  font-weight: 800;
  line-height: 1;
  font-variant-numeric: tabular-nums;
}

.pad-ms small {
  font-size: 16px;
  font-weight: 600;
}

.pad-rank {
  font-size: 14px;
  font-weight: 700;
  color: var(--accent);
}

.pad-sub {
  font-size: 12px;
  opacity: 0.78;
}
</style>