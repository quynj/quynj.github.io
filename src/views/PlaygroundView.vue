<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount } from 'vue'
import IdentityCard from '../components/IdentityCard.vue'
import SoundBoardCard from '../components/SoundBoardCard.vue'
import GachaCard from '../components/GachaCard.vue'
import PixelPadCard from '../components/PixelPadCard.vue'
import ReactionGameCard from '../components/ReactionGameCard.vue'
import FooterCard from '../components/FooterCard.vue'

const isDark = ref(true)

function applyTheme(dark: boolean) {
  isDark.value = dark
  document.documentElement.classList.toggle('dark', dark)
  localStorage.setItem('playground_theme', dark ? 'dark' : 'light')
}

function toggleTheme() {
  applyTheme(!isDark.value)
}

onMounted(() => {
  const saved = localStorage.getItem('playground_theme')
  applyTheme(saved !== 'light')
})

onBeforeUnmount(() => {
  document.documentElement.classList.remove('dark')
})
</script>

<template>
  <div class="pg">
    <main class="bento-wrapper">
      <a class="pg-back" href="#/">← 返回主页</a>

      <div class="bento-grid">
        <IdentityCard
          class="area-identity"
          :is-dark="isDark"
          @toggle-theme="toggleTheme"
        />
        <SoundBoardCard class="area-sound" />
        <GachaCard class="area-gacha" />
        <PixelPadCard class="area-pixel" />
        <ReactionGameCard class="area-game" />
        <FooterCard class="area-footer" />
      </div>
    </main>
  </div>
</template>

<style scoped>
.bento-wrapper {
  max-width: 1080px;
  margin: 0 auto;
  padding: clamp(20px, 4vw, 48px) 20px;
}

.pg-back {
  display: inline-block;
  margin-bottom: 18px;
  font-size: 13px;
  font-weight: 600;
  color: var(--text-secondary);
  text-decoration: none;
  transition: color 0.2s ease;
}

.pg-back:hover {
  color: var(--accent);
}

.bento-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 18px;
}

.area-identity {
  grid-column: span 2;
}

.area-sound,
.area-gacha,
.area-pixel,
.area-game {
  grid-column: span 1;
}

.area-footer {
  grid-column: span 3;
}

/* 平板端自适应 */
@media (max-width: 900px) {
  .bento-grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .area-identity,
  .area-footer,
  .area-pixel {
    grid-column: span 2;
  }
}

/* 移动端自适应 */
@media (max-width: 600px) {
  .bento-grid {
    grid-template-columns: 1fr;
  }

  .area-identity,
  .area-sound,
  .area-gacha,
  .area-pixel,
  .area-game,
  .area-footer {
    grid-column: span 1;
  }
}
</style>
