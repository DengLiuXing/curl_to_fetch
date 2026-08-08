<template>
  <div class="box">
    <div class="box-head">
      <span class="label">
        <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 4h12"/><path d="M6 20h12"/><path d="M6 12h12"/></svg>
        输入 curl 命令
      </span>
    </div>
    <textarea
      id="curlInput"
      v-model="curlInput"
      placeholder="粘贴 curl 命令..."
      spellcheck="false"
    ></textarea>
  </div>
</template>

<script setup>
import { useCurlConverter } from '../composables/useCurlConverter.js';

const { curlInput } = useCurlConverter();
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

textarea {
  width: 100%;
  border: none;
  outline: none;
  resize: vertical;
  font-family: inherit;
  font-size: 0.82rem;
  line-height: 1.6;
  padding: 14px;
  background: var(--code-bg);
  color: var(--text);
  tab-size: 2;
  min-height: 120px;
}
</style>
