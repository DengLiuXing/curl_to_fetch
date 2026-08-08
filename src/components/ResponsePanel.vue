<template>
  <div ref="panel" class="split-right resp-panel">
    <div class="resp-tabs">
      <button :class="{ active: activeTab === 0 }" @click="activeTab = 0">响应体</button>
      <button :class="{ active: activeTab === 1 }" @click="activeTab = 1">响应头</button>
    </div>
    <div class="resp-body">
      <button class="resp-fullscreen-btn" @click="toggleFullScreen">
        {{ isFullScreen ? '退出全屏' : '全屏' }}
      </button>
      <div style="padding:12px">
        <div class="status" :class="statusClass">
          <span class="dot"></span>
          {{ statusText }}
        </div>
      </div>
      <div v-show="activeTab === 0" class="resp-content">{{ response.body }}</div>
      <div v-show="activeTab === 1" class="resp-content">{{ response.headers }}</div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue';
import { useCurlConverter } from '../composables/useCurlConverter.js';

const { response } = useCurlConverter();

const activeTab = ref(0);
const panel = ref(null);
const isFullScreen = ref(false);

const statusClass = computed(() => {
  if (response.value.loading) return 'wait';
  if (response.value.ok === null) return 'wait';
  return response.value.ok ? 'ok' : 'err';
});

const statusText = computed(() => {
  if (response.value.loading) return '请求中...';
  if (response.value.ok === null) return '等待执行';
  if (response.value.status) return `${response.value.status} ${response.value.statusText}`;
  return response.value.ok ? '请求成功' : '请求失败';
});

function toggleFullScreen() {
  if (!document.fullscreenElement) {
    if (panel.value?.requestFullscreen) panel.value.requestFullscreen();
    else if (panel.value?.webkitRequestFullscreen) panel.value.webkitRequestFullscreen();
  } else {
    if (document.exitFullscreen) document.exitFullscreen();
    else if (document.webkitExitFullscreen) document.webkitExitFullscreen();
  }
}

function onFullScreenChange() {
  isFullScreen.value = !!document.fullscreenElement;
}

onMounted(() => {
  document.addEventListener('fullscreenchange', onFullScreenChange);
});

onUnmounted(() => {
  document.removeEventListener('fullscreenchange', onFullScreenChange);
});
</script>

<style scoped>
.split-right {
  width: 460px;
  min-width: 250px;
  max-width: 700px;
  display: flex;
  flex-direction: column;
}

.resp-panel {
  display: flex;
  flex-direction: column;
  height: 100%;
}

.resp-tabs {
  display: flex;
  gap: 0;
  margin-bottom: 0;
  position: relative;
}

.resp-tabs button {
  flex: 1;
  padding: 8px;
  font-family: inherit;
  font-size: 0.78rem;
  border: 1px solid var(--border);
  border-bottom: none;
  background: var(--surface);
  color: var(--muted);
  cursor: pointer;
  transition: 0.2s;
  border-radius: var(--radius) var(--radius) 0 0;
}

.resp-tabs button.active {
  color: var(--accent);
  border-bottom-color: var(--surface);
  position: relative;
  z-index: 1;
}

.resp-body {
  border: 1px solid var(--border);
  border-radius: 0 0 var(--radius) var(--radius);
  background: var(--surface);
  flex: 1;
  display: flex;
  flex-direction: column;
  min-height: 0;
}

.resp-fullscreen-btn {
  position: absolute;
  right: 18px;
  top: 18px;
  padding: 4px 10px;
  font-size: 0.7rem;
  background: rgba(88, 166, 255, 0.15);
  color: var(--accent);
  border: 1px solid transparent;
  border-radius: 4px;
  cursor: pointer;
  transition: 0.2s;
  opacity: 0.6;
  z-index: 2;
}

.resp-fullscreen-btn:hover {
  opacity: 1;
  background: rgba(88, 166, 255, 0.25);
}

.resp-panel:fullscreen,
.resp-panel:-webkit-full-screen {
  width: 100vw;
  height: 100vh;
  max-height: none;
  position: fixed;
  top: 0;
  left: 0;
  z-index: 999;
}

.resp-panel:fullscreen .resp-content,
.resp-panel:-webkit-full-screen .resp-content {
  max-height: calc(100vh - 80px);
}

.resp-content {
  padding: 14px;
  font-size: 0.82rem;
  line-height: 1.6;
  white-space: pre;
  word-break: break-all;
  flex: 1;
  overflow-x: auto;
  overflow-y: auto;
  min-height: 60px;
  background: var(--code-bg);
  color: var(--text);
}

.status {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 10px;
  border-radius: 20px;
  font-size: 0.75rem;
  font-weight: 600;
  margin-bottom: 10px;
}

.status.ok {
  background: rgba(63, 185, 80, 0.15);
  color: var(--success);
}

.status.err {
  background: rgba(248, 81, 73, 0.15);
  color: var(--error);
}

.status.wait {
  background: rgba(125, 133, 144, 0.15);
  color: var(--muted);
}

.status .dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: currentColor;
}

.status.wait .dot {
  animation: pulse 1s infinite;
}
</style>
