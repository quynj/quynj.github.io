<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount } from 'vue'
import PortfolioView from './views/PortfolioView.vue'
import PlaygroundView from './views/PlaygroundView.vue'

type Route = 'site' | 'playground'

const route = ref<Route>('site')

function resolveRoute() {
  const hash = window.location.hash
  route.value = hash.startsWith('#playground') ? 'playground' : 'site'
  if (hash === '#playground' || hash === '#/' || hash === '#') {
    window.scrollTo({ top: 0 })
  }
}

onMounted(() => {
  resolveRoute()
  window.addEventListener('hashchange', resolveRoute)
})

onBeforeUnmount(() => {
  window.removeEventListener('hashchange', resolveRoute)
})
</script>

<template>
  <PortfolioView v-if="route === 'site'" />
  <PlaygroundView v-else />
</template>
