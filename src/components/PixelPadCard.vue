<script setup lang="ts">
import { computed, ref } from 'vue'
import { Eraser, Expand, Palette, RotateCcw, Download } from 'lucide-vue-next'

const GRID_SIZE = 16
const palette = [
  '#272a24', '#72756a', '#f4f0e5', '#e7ac80', '#c56e57',
  '#d5b654', '#9caa78', '#638e65', '#598b88', '#6d7f9e', '#917b9e',
]

const selectedColor = ref(palette[7])
const isEraser = ref(false)
const isDrawing = ref(false)
const zoom = ref(1)
const pixels = ref<string[]>(Array(GRID_SIZE * GRID_SIZE).fill(''))
const gridWidth = computed(() => Math.round(300 * zoom.value) + 'px')
const colorName = computed(() => isEraser.value ? '橡皮擦' : selectedColor.value.toUpperCase())

function paintCell(index: number) {
  if (!Number.isInteger(index) || index < 0 || index >= pixels.value.length) return
  pixels.value[index] = isEraser.value ? '' : selectedColor.value
}

function paintAtPoint(x: number, y: number) {
  const cell = document.elementFromPoint(x, y)?.closest<HTMLElement>('.pixel-cell')
  if (cell?.dataset.index !== undefined) paintCell(Number(cell.dataset.index))
}

function startDrawing(event: PointerEvent) {
  event.preventDefault()
  isDrawing.value = true
  ;(event.currentTarget as HTMLElement).setPointerCapture(event.pointerId)
  paintAtPoint(event.clientX, event.clientY)
}

function continueDrawing(event: PointerEvent) {
  if (isDrawing.value) paintAtPoint(event.clientX, event.clientY)
}

function stopDrawing() {
  isDrawing.value = false
}

function selectColor(color: string) {
  selectedColor.value = color
  isEraser.value = false
}

function clearGrid() {
  pixels.value = Array(GRID_SIZE * GRID_SIZE).fill('')
}

function exportPng() {
  const scale = 32
  const canvas = document.createElement('canvas')
  canvas.width = GRID_SIZE * scale
  canvas.height = GRID_SIZE * scale
  const ctx = canvas.getContext('2d')
  if (!ctx) return

  pixels.value.forEach((color, index) => {
    if (!color) return
    ctx.fillStyle = color
    ctx.fillRect((index % GRID_SIZE) * scale, Math.floor(index / GRID_SIZE) * scale, scale, scale)
  })

  const link = document.createElement('a')
  link.download = 'pixel-art-' + Date.now() + '.png'
  link.href = canvas.toDataURL('image/png')
  link.click()
}
</script>

<template>
  <section class="tool-card pixel-card" aria-labelledby="pixel-title">
    <header class="tool-heading">
      <div>
        <p class="tool-kicker">01 / Pixel art</p>
        <h2 id="pixel-title">像素画画</h2>
      </div>
      <span class="tool-icon"><Palette :size="17" /></span>
    </header>

    <div class="pixel-tools">
      <div class="palette-block">
        <span class="control-label">调色盘 <span>{{ colorName }}</span></span>
        <div class="palette-row" aria-label="调色盘">
          <button
            v-for="color in palette"
            :key="color"
            class="color-swatch"
            :class="{ active: !isEraser && selectedColor === color }"
            :style="{ '--swatch': color }"
            :aria-label="'选择颜色 ' + color"
            :aria-pressed="!isEraser && selectedColor === color"
            @click="selectColor(color)"
          />
          <label class="custom-swatch" title="选择自定义颜色">
            <input v-model="selectedColor" type="color" aria-label="自定义颜色" @input="isEraser = false" />
            <span>+</span>
          </label>
        </div>
      </div>

      <div class="canvas-controls">
        <label class="zoom-control">
          <span><Expand :size="14" /> 画布大小</span>
          <input v-model.number="zoom" type="range" min="1" max="1.8" step="0.1" aria-label="调整画布大小" />
          <small>{{ Math.round(zoom * 100) }}%</small>
        </label>
        <div class="canvas-actions">
          <button class="tool-action" :class="{ selected: isEraser }" :aria-pressed="isEraser" @click="isEraser = !isEraser">
            <Eraser :size="15" /><span>橡皮</span>
          </button>
          <button class="tool-action" @click="clearGrid"><RotateCcw :size="15" /><span>清空</span></button>
          <button class="tool-action export-action" @click="exportPng"><Download :size="15" /><span>导出 PNG</span></button>
        </div>
      </div>
    </div>

    <div class="pixel-stage" aria-label="可横向滚动画布区域">
      <div
        class="pixel-grid"
        role="grid"
        aria-label="16 乘 16 像素画布"
        :style="{ width: gridWidth }"
        @pointerdown="startDrawing"
        @pointermove="continueDrawing"
        @pointerup="stopDrawing"
        @pointercancel="stopDrawing"
        @lostpointercapture="stopDrawing"
      >
        <div
          v-for="(color, index) in pixels"
          :key="index"
          class="pixel-cell"
          role="gridcell"
          :data-index="index"
          :aria-label="'第 ' + (Math.floor(index / GRID_SIZE) + 1) + ' 行，第 ' + (index % GRID_SIZE + 1) + ' 列'"
          :style="{ backgroundColor: color || 'transparent' }"
        />
      </div>
    </div>
    <p class="canvas-hint">按住并拖动绘制，导出为透明背景 PNG</p>
  </section>
</template>

<style scoped>
.tool-card {
  min-width: 0;
  padding: clamp(18px, 3vw, 26px);
  border: 1px solid var(--pg-line);
  border-radius: 6px;
  background: var(--pg-card);
  box-shadow: 0 12px 30px rgba(48, 52, 36, 0.035);
}

.tool-heading { display: flex; justify-content: space-between; align-items: center; gap: 12px; }
.tool-kicker { margin: 0 0 5px; color: var(--pg-green); font-family: var(--mono); font-size: 9px; letter-spacing: 0.1em; text-transform: uppercase; }
.tool-heading h2 { margin: 0; font-size: 18px; font-weight: 600; letter-spacing: -0.02em; }
.tool-icon { display: grid; width: 35px; height: 35px; place-items: center; border: 1px solid var(--pg-line); border-radius: 50%; color: var(--pg-green); }
.pixel-tools { display: grid; grid-template-columns: minmax(0, 1fr) auto; align-items: end; gap: 16px; margin-top: 21px; }
.palette-block { min-width: 0; }
.control-label { display: flex; justify-content: space-between; gap: 10px; margin-bottom: 9px; color: var(--pg-muted); font-family: var(--mono); font-size: 9px; letter-spacing: 0.04em; }
.control-label span { color: var(--pg-ink); }
.palette-row { display: flex; flex-wrap: wrap; align-items: center; gap: 7px; }
.color-swatch, .custom-swatch { display: grid; width: 23px; height: 23px; flex: 0 0 auto; place-items: center; border: 1px solid rgba(44, 44, 36, 0.16); border-radius: 50%; background: var(--swatch); cursor: pointer; transition: transform 0.15s ease, box-shadow 0.15s ease; }
.color-swatch:hover, .custom-swatch:hover { transform: translateY(-1px); }
.color-swatch.active { outline: 2px solid var(--pg-green); outline-offset: 2px; }
.custom-swatch { position: relative; overflow: hidden; background: var(--pg-card); color: var(--pg-muted); font-size: 16px; line-height: 1; }
.custom-swatch input { position: absolute; inset: 0; width: 100%; height: 100%; opacity: 0; cursor: pointer; }
.canvas-controls { display: flex; align-items: center; gap: 14px; }
.zoom-control { display: grid; grid-template-columns: auto 72px auto; align-items: center; gap: 8px; color: var(--pg-muted); font-family: var(--mono); font-size: 9px; white-space: nowrap; }
.zoom-control > span { display: inline-flex; align-items: center; gap: 5px; }
.zoom-control input { width: 72px; accent-color: var(--pg-green); }
.zoom-control small { color: var(--pg-muted); font: inherit; }
.canvas-actions { display: flex; align-items: center; gap: 4px; }
.tool-action { display: inline-flex; align-items: center; gap: 5px; min-height: 31px; padding: 0 7px; border: 1px solid transparent; border-radius: 3px; background: transparent; color: var(--pg-muted); cursor: pointer; font-family: var(--sans); font-size: 10px; white-space: nowrap; transition: color 0.15s ease, border-color 0.15s ease, background 0.15s ease; }
.tool-action:hover, .tool-action.selected { border-color: var(--pg-line); background: color-mix(in srgb, var(--pg-green) 8%, transparent); color: var(--pg-ink); }
.pixel-stage { overflow: auto; margin-top: 18px; padding: 1px 1px 7px; overscroll-behavior-x: contain; }
.pixel-grid { display: grid; grid-template-columns: repeat(16, 1fr); aspect-ratio: 1; margin: 0 auto; overflow: hidden; border: 1px solid #d5d3c9; border-radius: 4px; background-color: #fffefa; background-image: linear-gradient(45deg, #f1efe6 25%, transparent 25%), linear-gradient(-45deg, #f1efe6 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #f1efe6 75%), linear-gradient(-45deg, transparent 75%, #f1efe6 75%); background-position: 0 0, 0 6px, 6px -6px, -6px 0; background-size: 12px 12px; touch-action: none; user-select: none; }
.pixel-cell { border-right: 1px solid rgba(130, 130, 116, 0.13); border-bottom: 1px solid rgba(130, 130, 116, 0.13); cursor: crosshair; }
.canvas-hint { margin: 6px 0 0; color: var(--pg-muted); font-size: 10px; }

@media (max-width: 860px) {
  .pixel-tools { grid-template-columns: 1fr; align-items: start; gap: 12px; }
  .canvas-controls { justify-content: space-between; flex-wrap: wrap; }
}

@media (max-width: 520px) {
  .tool-card { padding: 17px 15px; }
  .canvas-controls { align-items: flex-start; flex-direction: column; }
  .zoom-control { grid-template-columns: auto minmax(78px, 1fr) auto; width: 100%; }
  .zoom-control input { width: 100%; }
  .canvas-actions { width: 100%; justify-content: space-between; }
  .tool-action { padding: 0 5px; }
}
</style>
