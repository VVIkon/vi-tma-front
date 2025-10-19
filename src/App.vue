<template>
  <div id="app" class="tma-app" :style="appStyles">
    <div v-if="!isReady" class="loading">
      Initializing Telegram Mini App...
    </div>

    <div v-else class="app-content">
      <header class="app-header">
        <h1>VVIkonBot TMA</h1>
        <div v-if="user" class="user-info">
          👋 Hello, {{ user.first_name }}!
          <div class="user-id">ID: {{ user.id }}</div>
          <div v-if="user.is_premium" class="premium-badge">⭐ Premium</div>
        </div>
        <div v-else class="user-info">
          🔒 Not authorized
        </div>
      </header>

      <main class="app-main">
        <MessageSender />
      </main>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useTelegramComponents } from './composables/useTelegramComponents'
import { useInitData } from './composables/useInitData'
import MessageSender from './components/MessageSender.vue'

const tmaComponents = useTelegramComponents()
const initData = useInitData()

const isReady = computed(() => tmaComponents.isReady && initData.isReady)
const user = computed(() => initData.user)
const theme = computed(() => initData.theme.value)

const appStyles = computed(() => {
  const themeValue = theme.value
  return {
    '--tg-theme-bg-color': themeValue.bgColor || '#ffffff',
    '--tg-theme-text-color': themeValue.textColor || '#000000',
    '--tg-theme-hint-color': themeValue.hintColor || '#999999',
    '--tg-theme-link-color': themeValue.linkColor || '#2481cc',
    '--tg-theme-button-color': themeValue.buttonColor || '#2481cc',
    '--tg-theme-button-text-color': themeValue.buttonTextColor || '#ffffff',
    '--tg-theme-secondary-bg-color': themeValue.secondaryBgColor || '#f0f0f0',
  }
})
</script>

<style scoped>
.tma-app {
  min-height: 100vh;
  background: var(--tg-theme-bg-color, #ffffff);
  color: var(--tg-theme-text-color, #000000);
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  transition: all 0.3s ease;
}

.loading {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
  font-size: 16px;
  color: var(--tg-theme-text-color, #000000);
}

.app-header {
  padding: 16px;
  border-bottom: 1px solid var(--tg-theme-secondary-bg-color, #f0f0f0);
  background: var(--tg-theme-bg-color, #ffffff);
}

.user-info {
  margin-top: 8px;
  font-size: 14px;
  color: var(--tg-theme-hint-color, #999999);
}

.user-id {
  font-size: 12px;
  opacity: 0.7;
}

.premium-badge {
  display: inline-block;
  margin-left: 8px;
  padding: 2px 6px;
  background: gold;
  color: #000;
  border-radius: 4px;
  font-size: 10px;
  font-weight: bold;
}

.app-main {
  padding: 16px;
  background: var(--tg-theme-bg-color, #ffffff);
}
</style>
