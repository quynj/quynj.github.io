<script setup lang="ts">
import { ref } from 'vue'
import { Dices } from 'lucide-vue-next'
import { soundEngine } from '../utils/soundEngine'

interface Capsule {
  type: string
  text: string
  color: string
}

const capsules: Capsule[] = [
  { type: '编码玄学', text: '今天不改变量名，Bug 就不会顺着网线爬过来。', color: '#8b5cf6' },
  { type: '冷知识', text: '世界上第一个计算机 Bug 真的是一只卡在继电器里的飞蛾。', color: '#38bdf8' },
  { type: '摸鱼建议', text: '站起来伸个懒腰，去接一杯水，顺便假装在思考分布式一致性。', color: '#22c55e' },
  { type: '创意挑战', text: '尝试不用任何图片，仅用 CSS 渐变画一颗会发光的星球。', color: '#f59e0b' },
  { type: '编码玄学', text: '周五下午 4 点后不要部署生产环境，除非你想体验赛博烟花。', color: '#ec4899' },
  { type: '冷知识', text: 'HTTP 状态码 418 的含义是 "I\'m a teapot"（我是个茶壶）。', color: '#38bdf8' },
  { type: '摸鱼建议', text: '打开本页面的雨声 + 飞船氛围音，发呆 3 分钟，脑子会清零重启。', color: '#22c55e' },
  { type: '编码玄学', text: '删掉一段多余的代码，比写出一百行新代码更让人神清气爽。', color: '#8b5cf6' },
  { type: '创意挑战', text: '给你的终端 prompt 加一个只有你自己看得懂的颜文字吧。', color: '#f59e0b' },
  { type: '冷知识', text: 'Git 最初是 Linus 花了两周时间写出来的，因为原来的工具不让免费用了。', color: '#38bdf8' },
  { type: '摸鱼建议', text: '给鼠标垫扫扫灰，擦亮显示器，生产力立刻心理提升 20%。', color: '#22c55e' },
  { type: '编码玄学', text: '注释里写 "不要问我为什么这样写，删了就会崩" 的代码拥有神性。', color: '#ec4899' },
]

const current = ref<Capsule>({
  type: '准备就绪',
  text: '点击下方按钮，扭出一颗今日赛博灵感扭蛋。',
  color: '#818cf8',
})
const isShaking = ref(false)

function roll() {
  if (isShaking.value) return
  isShaking.value = true
  soundEngine.playKeyClick(0.1)

  window.setTimeout(() => {
    let next = capsules[Math.floor(Math.random() * capsules.length)]
    while (next.text === current.value.text && capsules.length > 1) {
      next = capsules[Math.floor(Math.random() * capsules.length)]
    }
    current.value = next
    isShaking.value = false
    soundEngine.playGachaPop()
  }, 420)
}
</script>

<template>
  <section class="bento-card gacha-card">
    <div class="card-header">
      <div class="card-title">
        <Dices :size="16" />
        <span>赛博灵感扭蛋机</span>
      </div>
      <span
        class="card-badge"
        :style="{ color: current.color, borderColor: current.color }"
      >
        {{ current.type }}
      </span>
    </div>

    <div class="capsule-window" :class="{ shake: isShaking }">
      <p class="capsule-text">{{ current.text }}</p>
    </div>

    <button class="tactile-btn roll-btn" @click="roll">
      <span>🎲 扭一颗今日提示</span>
    </button>
  </section>
</template>

<style scoped>
.gacha-card {
  justify-content: space-between;
}

.capsule-window {
  flex: 1;
  min-height: 112px;
  padding: 18px;
  border-radius: 18px;
  background: var(--bg-surface);
  border: 1px solid var(--border-card);
  display: grid;
  place-items: center;
  text-align: center;
}

.capsule-text {
  font-size: 15px;
  font-weight: 500;
  color: var(--text-primary);
  line-height: 1.6;
}

.shake {
  animation: gacha-shake 0.42s ease-in-out;
}

@keyframes gacha-shake {
  0%,
  100% {
    transform: translateX(0) rotate(0deg);
  }
  20% {
    transform: translateX(-6px) rotate(-2deg);
  }
  40% {
    transform: translateX(6px) rotate(2deg);
  }
  60% {
    transform: translateX(-4px) rotate(-1deg);
  }
  80% {
    transform: translateX(4px) rotate(1deg);
  }
}

.roll-btn {
  width: 100%;
  background: var(--accent-soft);
  color: var(--accent);
  border-color: rgba(129, 140, 248, 0.3);
}

.roll-btn:hover {
  background: rgba(129, 140, 248, 0.24);
}
</style>