<script setup lang="ts">
import { ref, onBeforeUnmount } from 'vue'
import { CloudRain, Orbit, Keyboard, Volume2 } from 'lucide-vue-next'
import { soundEngine } from '../utils/soundEngine'

const rainOn = ref(false)
const rainVol = ref(0.55)

const droneOn = ref(false)
const droneVol = ref(0.45)

const pressCount = ref(0)
const keys = [
  { label: 'ESC', pitch: -0.5 },
  { label: '⌘', pitch: 0 },
  { label: '⏎', pitch: 0.4 },
]

function toggleRain() {
  rainOn.value = !rainOn.value
  soundEngine.toggleRain(rainOn.value, rainVol.value)
}

function onRainVolChange(e: Event) {
  const val = Number((e.target as HTMLInputElement).value)
  rainVol.value = val
  if (rainOn.value) soundEngine.setRainVolume(val)
}

function toggleDrone() {
  droneOn.value = !droneOn.value
  soundEngine.toggleDrone(droneOn.value, droneVol.value)
}

function onDroneVolChange(e: Event) {
  const val = Number((e.target as HTMLInputElement).value)
  droneVol.value = val
  if (droneOn.value) soundEngine.setDroneVolume(val)
}

function pressKey(pitch: number) {
  pressCount.value++
  soundEngine.playKeyClick(pitch)
}

onBeforeUnmount(() => {
  soundEngine.toggleRain(false, 0)
  soundEngine.toggleDrone(false, 0)
})
</script>

<template>
  <section class="bento-card">
    <div class="card-header">
      <div class="card-title">
        <Volume2 :size="16" />
        <span>赛博白噪音与按键台</span>
      </div>
      <span class="card-badge">Web Audio API</span>
    </div>

    <!-- 雨声通道 -->
    <div class="mixer-row">
      <button
        class="channel-btn"
        :class="{ active: rainOn }"
        @click="toggleRain"
      >
        <CloudRain :size="18" />
        <span>雨声白噪音</span>
        <span class="state-dot" />
      </button>
      <input
        type="range"
        min="0"
        max="1"
        step="0.01"
        :value="rainVol"
        class="vol-slider"
        aria-label="雨声音量"
        @input="onRainVolChange"
      />
    </div>

    <!-- 飞船低频氛围音通道 -->
    <div class="mixer-row">
      <button
        class="channel-btn"
        :class="{ active: droneOn }"
        @click="toggleDrone"
      >
        <Orbit :size="18" />
        <span>飞船低频氛围</span>
        <span class="state-dot" />
      </button>
      <input
        type="range"
        min="0"
        max="1"
        step="0.01"
        :value="droneVol"
        class="vol-slider"
        aria-label="飞船氛围音音量"
        @input="onDroneVolChange"
      />
    </div>

    <!-- 机械键盘试听按键 -->
    <div class="keycap-area">
      <div class="keycap-label">
        <Keyboard :size="14" />
        <span>机械轴体试听</span>
        <span class="count-text">已敲击 {{ pressCount }} 次</span>
      </div>
      <div class="keycap-row">
        <button
          v-for="k in keys"
          :key="k.label"
          class="mech-key"
          @click="pressKey(k.pitch)"
        >
          {{ k.label }}
        </button>
      </div>
    </div>
  </section>
</template>

<style scoped>
.mixer-row {
  display: flex;
  align-items: center;
  gap: 12px;
}

.channel-btn {
  flex: 1;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 14px;
  border-radius: 14px;
  background: var(--bg-surface);
  border: 1px solid var(--border-card);
  font-size: 13px;
  font-weight: 600;
  color: var(--text-secondary);
  transition: all 0.2s ease;
}

.channel-btn.active {
  background: var(--accent-soft);
  border-color: var(--accent);
  color: var(--accent);
}

.state-dot {
  margin-left: auto;
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--text-muted);
  transition: background-color 0.2s ease, box-shadow 0.2s ease;
}

.channel-btn.active .state-dot {
  background: var(--accent);
  box-shadow: 0 0 8px var(--accent);
}

.vol-slider {
  width: 96px;
  accent-color: var(--accent);
  cursor: pointer;
}

.keycap-area {
  margin-top: auto;
  padding-top: 8px;
  border-top: 1px dashed var(--border-card);
}

.keycap-label {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  color: var(--text-muted);
  margin-bottom: 10px;
}

.count-text {
  margin-left: auto;
  font-variant-numeric: tabular-nums;
}

.keycap-row {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 10px;
}

.mech-key {
  height: 48px;
  border-radius: 12px;
  background: var(--bg-surface);
  border: 1px solid var(--border-card);
  box-shadow: 0 5px 0 rgba(0, 0, 0, 0.28),
    inset 0 1px 0 rgba(255, 255, 255, 0.14);
  font-weight: 700;
  font-size: 13px;
  letter-spacing: 0.04em;
  color: var(--text-primary);
  transition: transform 0.06s ease, box-shadow 0.06s ease;
}

.mech-key:active {
  transform: translateY(4px);
  box-shadow: 0 1px 0 rgba(0, 0, 0, 0.28);
}
</style>