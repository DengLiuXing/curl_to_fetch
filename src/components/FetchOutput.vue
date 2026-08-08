<template>
  <div class="box">
    <div class="box-head">
      <span class="label">
        <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M8 8h8"/><path d="M8 12h8"/></svg>
        生成的 fetch 代码
      </span>
    </div>
    <div class="code-block">{{ displayCode }}</div>
  </div>
</template>

<script setup>
import { computed } from 'vue';
import { useCurlConverter } from '../composables/useCurlConverter.js';

const { fetchCode } = useCurlConverter();

const displayCode = computed(() => fetchCode.value || '// 请输入 curl 命令开始转换');
</script>

<style scoped>
.box {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  overflow: hidden;
  margin-bottom: 16px;
  transition: 0.3s;
}

.box-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 8px 14px;
  background: var(--surface);
  border-bottom: 1px solid var(--border);
  font-size: 0.75rem;
  color: var(--muted);
}

.box-head .label {
  display: flex;
  align-items: center;
  gap: 6px;
}

.box-head .label svg {
  color: var(--accent);
  flex-shrink: 0;
}

.code-block {
  width: 100%;
  border: none;
  outline: none;
  font-family: inherit;
  font-size: 0.82rem;
  line-height: 1.6;
  padding: 14px;
  background: var(--code-bg);
  color: var(--text);
  min-height: 160px;
  white-space: pre-wrap;
  word-break: break-all;
  overflow: auto;
  max-height: 400px;
}
</style>
