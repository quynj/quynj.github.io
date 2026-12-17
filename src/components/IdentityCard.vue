<script setup lang="ts">
import { ref, computed } from 'vue'
import { Sun, Moon, Sparkles } from 'lucide-vue-next'
import { soundEngine } from '../utils/soundEngine'

interface StatusItem {
  emoji: string
  text: string
  color: string
  glow: string
}

const props = defineProps<{
  isDark: boolean
}>()

const emit = defineEmits<{
  (e: 'toggle-theme'): void
}>()

const statuses: StatusItem[] = [
  {
    emoji: '🎧',
    text: '正在听 Lo-fi 写代码',
    color: '#22c55e',
    glow: 'rgba(34, 197, 94, 0.45)',
  },
  {
    emoji: '☕',
    text: '冰美式续命中',
    color: '#f59e0b',
    glow: 'rgba(245, 158, 11, 0.45)',
  },
  {
    emoji: '👾',
    text: '折腾奇怪的前端玩具',
    color: '#8b5cf6',
    glow: 'rgba(139, 92, 246, 0.45)',
  },
  {
    emoji: '🌙',
    text: '赛博摸鱼中',
    color: '#38bdf8',
    glow: 'rgba(56, 189, 248, 0.45)',
  },
]

const tags = ['#Vue3', '#CreativeCoding', '#SoundToy', '#PixelArt']
const currentIndex = ref(0)
const currentStatus = computed(() => statuses[currentIndex.value])

function cycleStatus() {
  soundEngine.playKeyClick(0.3)
  currentIndex.value = (currentIndex.value + 1) % statuses.length
}

function handleThemeToggle() {
  soundEngine.playKeyClick(-0.2)
  emit('toggle-theme')
}
</script>

<template>
  <section class="bento-card identity-card">
    <div class="identity-top">
      <div class="avatar-box">
        <span class="avatar-emoji">🧪</span>
      </div>

      <div class="top-actions">
        <button
          class="status-pill"
          :title="'点击切换当前状态'"
          @click="cycleStatus"
        >
          <span
            class="breathing-dot"
            :style="{
              backgroundColor: currentStatus.color,
              boxShadow: `0 0 12px ${currentStatus.glow}`,
            }"
          />
          <span class="status-emoji">{{ currentStatus.emoji }}</span>
          <span class="status-text">{{ currentStatus.text }}</span>
        </button>

        <button
          class="theme-btn"
          :aria-label="props.isDark ? '切换到浅色模式' : '切换到暗黑模式'"
          @click="handleThemeToggle"
        >
          <Sun v-if="props.isDark" :size="18" />
          <Moon v-else :size="18" />
        </button>
      </div>
    </div>

    <div class="identity-body">
      <h1 class="nickname">
        Quynj <span class="nickname-sub">/ 极客便利店</span>
        <Sparkles class="sparkle-icon" :size="18" />
      </h1>
      <p class="bio">
        没有简历，没有 KPI，这里只存放好奇心和无用但好玩的小玩意。
      </p>
    </div>

    <div class="tag-row">
      <span v-for="tag in tags" :key="tag" class="interest-tag">
        {{ tag }}
      </span>
    </div>
  </section>
</template>

<style scoped>
.identity-card {
  justify-content: space-between;
}

.identity-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px;
}

.avatar-box {
  width: 52px;
  height: 52px;
  border-radius: 16px;
  background: var(--accent-soft);
  border: 1px solid var(--border-card);
  display: grid;
  place-items: center;
  font-size: 26px;
}

.top-actions {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
}

.status-pill {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 8px 14px;
  border-radius: var(--radius-pill);
  background: var(--bg-surface);
  border: 1px solid var(--border-card);
  font-size: 13px;
  font-weight: 500;
  color: var(--text-primary);
  transition: transform 0.15s ease, background-color 0.2s ease;
}

.status-pill:hover {
  background: var(--bg-surface-hover);
  transform: scale(1.02);
}

.status-pill:active {
  transform: scale(0.97);
}

.breathing-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  animation: breathe 2.2s ease-in-out infinite;
}

@keyframes breathe {
  0%,
  100% {
    opacity: 1;
    transform: scale(1);
  }
  50% {
    opacity: 0.45;
    transform: scale(0.85);
  }
}

.theme-btn {
  width: 38px;
  height: 38px;
  border-radius: 12px;
  background: var(--bg-surface);
  border: 1px solid var(--border-card);
  color: var(--text-primary);
  display: grid;
  place-items: center;
  transition: background-color 0.2s ease, transform 0.15s ease;
}

.theme-btn:hover {
  background: var(--bg-surface-hover);
  transform: rotate(12deg);
}

.nickname {
  font-size: clamp(24px, 3vw, 32px);
  font-weight: 800;
  letter-spacing: -0.02em;
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}

.nickname-sub {
  font-size: 16px;
  font-weight: 500;
  color: var(--text-muted);
}

.sparkle-icon {
  color: var(--accent);
}

.bio {
  margin-top: 6px;
  font-size: 15px;
  color: var(--text-secondary);
}

.tag-row {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.interest-tag {
  font-size: 12px;
  font-weight: 600;
  padding: 5px 12px;
  border-radius: var(--radius-pill);
  background: var(--accent-soft);
  color: var(--accent);
}
</style>