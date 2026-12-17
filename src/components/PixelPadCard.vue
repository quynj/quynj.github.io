<script setup lang="ts">
import { ref } from 'vue'
import { Palette, Eraser, Trash2, Download } from 'lucide-vue-next'
import { soundEngine } from '../utils/soundEngine'

const GRID_SIZE = 16
const palette = [
  '#818cf8', // 极客紫
  '#38bdf8', // 冰川蓝
  '#34d399', // 薄荷绿
  '#fbbf24', // 琥珀黄
  '#fb7185', // 珊瑚粉
  '#f97316', // 活力橙
  '#f8fafc', // 纯白
  '#1e293b', // 深石板
]

const selectedColor = ref(palette[0])
const isEraser = ref(false)
const isDrawing = ref(false)
const pixels = ref<string[]>(Array(GRID_SIZE * GRID_SIZE).fill(''))

function paintCell(index: number) {
  pixels.value[index] = isEraser.value ? '' : selectedColor.value
}

function handlePointerDown(index: number) {
  isDrawing.value = true
  paintCell(index)
}

function handlePointerEnter(index: number) {
  if (isDrawing.value) paintCell(index)
}

function stopDrawing() {
  isDrawing.value = false
}

function selectColor(color: string) {
  selectedColor.value = color
  isEraser.value = false
}

function clearGrid() {
  soundEngine.playKeyClick(-0.4)
  pixels.value = Array(GRID_SIZE * GRID_SIZE).fill('')
}

function exportPng() {
  soundEngine.playGachaPop()
  const scale = 20 // 输出 320×320 清晰像素图
  const canvas = document.createElement('canvas')
  canvas.width = GRID_SIZE * scale
  canvas.height = GRID_SIZE * scale
  const ctx = canvas.getContext('2d')
  if (!ctx) return

  pixels.value.forEach((color, idx) => {
    if (!color) return
    const x = (idx % GRID_SIZE) * scale
    const y = Math.floor(idx / GRID_SIZE) * scale
    ctx.fillStyle = color
    ctx.fillRect(x, y, scale, scale)
  })

  const link = document.createElement('a')
  link.download = `pixel-art-${Date.now()}.png`
  link.href = canvas.toDataURL('image/png')
  link.click()
}
</script>

<template>
  <section
    class="bento-card pixel-card"
    @pointerup="stopDrawing"
    @pointerleave="stopDrawing"
  >
    <div class="card-header">
      <div class="card-title">
        <Palette :size="16" />
        <span>16×16 像素涂鸦板</span>
      </div>
      <div class="tool-actions">
        <button
          class="mini-tool"
          :class="{ active: isEraser }"
          title="橡皮擦"
          @click="isEraser = !isEraser"
        >
          <Eraser :size="15" />
        </button>
        <button class="mini-tool" title="清空画板" @click="clearGrid">
          <Trash2 :size="15" />
        </button>
        <button class="mini-tool export-btn" title="导出 PNG" @click="exportPng">
          <Download :size="15" />
          <span>PNG</span>
        </button>
      </div>
    </div>

    <div class="pixel-grid" role="grid" aria-label="16乘16像素涂鸦画板">
      <div
        v-for="(color, idx) in pixels"
        :key="idx"
        class="pixel-cell"
        :style="{ backgroundColor: color || 'transparent' }"
        @pointerdown.prevent="handlePointerDown(idx)"
        @pointerenter="handlePointerEnter(idx)"
      />
    </div>

    <div class="palette-row">
      <button
        v-for="color in palette"
        :key="color"
        class="color-swatch"
        :class="{ active: !isEraser && selectedColor === color }"
        :style="{ backgroundColor: color }"
        :aria-label="`选择颜色 ${color}`"
        @click="selectColor(color)"
      />
    </div>
  </section>
</template>

<style scoped>
.tool-actions {
  display: flex;
  align-items: center;
  gap: 6px;
}

.mini-tool {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 5px 8px;
  border-radius: 9px;
  background: var(--bg-surface);
  border: 1px solid var(--border-card);
  color: var(--text-secondary);
  font-size: 11px;
  font-weight: 600;
  transition: all 0.15s ease;
}

.mini-tool:hover,
.mini-tool.active {
  background: var(--accent-soft);
  color: var(--accent);
  border-color: var(--accent);
}

.pixel-grid {
  display: grid;
  grid-template-columns: repeat(16, 1fr);
  width: 100%;
  max-width: 288px;
  aspect-ratio: 1 / 1;
  margin: 0 auto;
  background: var(--bg-surface);
  border: 1px solid var(--border-card);
  border-radius: 14px;
  overflow: hidden;
  touch-action: none;
  user-select: none;
}

.pixel-cell {
  border-right: 1px solid rgba(148, 163, 184, 0.12);
  border-bottom: 1px solid rgba(148, 163, 184, 0.12);
  cursor: crosshair;
}

.pixel-cell:hover {
  outline: 1px solid rgba(129, 140, 248, 0.55);
  z-index: 1;
}

.palette-row {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  flex-wrap: wrap;
}

.color-swatch {
  width: 24px;
  height: 24px;
  border-radius: 50%;
  border: 2px solid transparent;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.2);
  transition: transform 0.15s ease, border-color 0.15s ease;
}

.color-swatch.active {
  transform: scale(1.22);
  border-color: var(--text-primary);
}
</style>