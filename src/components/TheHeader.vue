<template>
  <header>
    <div>
      <h1>curl to fetch</h1>
      <p>将 curl 命令转换为浏览器 fetch 代码</p>
    </div>
    <div class="themes">
      <button
        v-for="theme in themes"
        :key="theme"
        :data-t="theme"
        :class="{ active: currentTheme === theme }"
        :title="themeLabel(theme)"
        @click="setTheme(theme)"
      ></button>
    </div>
  </header>
</template>

<script setup>
import { useTheme } from '../composables/useTheme.js';

const { themes, currentTheme, setTheme } = useTheme();

function themeLabel(theme) {
  const map = {
    default: '暗黑',
    light: '明亮',
    warm: '暖色',
    green: '森林'
  };
  return map[theme];
}
</script>

<style scoped>
header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
}

header h1 {
  font-size: 1.5rem;
  font-weight: 700;
  background: linear-gradient(135deg, var(--accent), var(--muted));
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  color: transparent;
}

header p {
  font-size: 0.75rem;
  color: var(--muted);
  margin-top: 2px;
}

.themes {
  display: flex;
  gap: 6px;
}

.themes button {
  width: 28px;
  height: 28px;
  border-radius: 50%;
  border: 2px solid var(--border);
  cursor: pointer;
  transition: transform 0.2s, border-color 0.2s;
}

.themes button:hover {
  transform: scale(1.15);
  border-color: var(--accent);
}

.themes button.active {
  border-color: var(--accent);
  box-shadow: 0 0 8px var(--accent);
}

.themes button[data-t="default"] {
  background: linear-gradient(135deg, #0d1117, #161b22);
}

.themes button[data-t="light"] {
  background: linear-gradient(135deg, #fff, #f6f8fa);
}

.themes button[data-t="warm"] {
  background: linear-gradient(135deg, #1c1917, #292524);
}

.themes button[data-t="green"] {
  background: linear-gradient(135deg, #0a1a0f, #0f2517);
}

@media (max-width: 600px) {
  header h1 {
    font-size: 1.2rem;
  }
}
</style>
