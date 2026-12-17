<script setup lang="ts">
import { Github, Mail } from 'lucide-vue-next'
</script>

<template>
  <footer class="bento-card footer-card">
    <p class="farewell">Thanks for dropping by ✨</p>
    <div class="links">
      <a
        href="https://github.com/quynj"
        target="_blank"
        rel="noopener noreferrer"
        class="icon-link"
        aria-label="GitHub 主页"
      >
        <Github :size="18" />
        <span>GitHub</span>
      </a>
      <a href="mailto:hi.yq@qq.com" class="icon-link" aria-label="发送邮件">
        <Mail :size="18" />
        <span>Email</span>
      </a>
    </div>
  </footer>
</template>

<style scoped>
.footer-card {
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  padding: 18px 24px;
}

.farewell {
  font-size: 14px;
  font-weight: 600;
  color: var(--text-secondary);
}

.links {
  display: flex;
  align-items: center;
  gap: 10px;
}

.icon-link {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 8px 14px;
  border-radius: 12px;
  background: var(--bg-surface);
  border: 1px solid var(--border-card);
  color: var(--text-primary);
  font-size: 13px;
  font-weight: 600;
  text-decoration: none;
  transition: background-color 0.2s ease, transform 0.15s ease;
}

.icon-link:hover {
  background: var(--accent-soft);
  color: var(--accent);
  transform: translateY(-1px);
}
</style>