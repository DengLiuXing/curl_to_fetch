<template>
  <div class="btns">
    <button class="btn btn-primary" @click="convert">
      <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="23 4 23 10 17 10"/><polyline points="1 20 1 14 7 14"/><path d="M3.51 9a9 9 0 0114.13-3.36L23 10"/><path d="M20.49 15a9 9 0 01-14.13 3.36L1 14"/></svg>
      转换
    </button>

    <button class="btn btn-outline" @click="copyCode">
      <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1"/></svg>
      复制代码
    </button>

    <button class="btn btn-exec" :disabled="!canExecute" @click="execFetch">
      <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polygon points="5 3 19 12 5 21 5 3"/></svg>
      页面内执行 fetch
    </button>
  </div>
</template>

<script setup>
import { useCurlConverter } from '../composables/useCurlConverter.js';

const { canExecute, convert, copyCode, execFetch } = useCurlConverter();
</script>

<style scoped>
.btns {
  display: flex;
  gap: 10px;
  margin-bottom: 16px;
  flex-wrap: wrap;
}

.btn {
  font-family: inherit;
  font-size: 0.82rem;
  padding: 8px 20px;
  border-radius: var(--radius);
  border: none;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 6px;
  transition: 0.2s;
  font-weight: 600;
}

.btn-primary {
  background: var(--accent2);
  color: #fff;
}

.btn-primary:hover {
  filter: brightness(1.2);
  transform: translateY(-1px);
}

.btn-outline {
  background: transparent;
  border: 1px solid var(--border);
  color: var(--text);
}

.btn-outline:hover {
  border-color: var(--accent);
  color: var(--accent);
}

.btn-exec {
  background: var(--success);
  color: #fff;
}

.btn-exec:hover {
  filter: brightness(1.15);
}

.btn-exec:disabled {
  opacity: 0.5;
  cursor: not-allowed;
  filter: none;
}

@media (max-width: 600px) {
  .btns {
    flex-direction: column;
  }

  .btn {
    justify-content: center;
  }
}
</style>
