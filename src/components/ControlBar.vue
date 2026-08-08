<template>
  <div class="ctrl">
    <select v-model="encoding">
      <option value="utf-8">UTF-8</option>
      <option value="gbk">GBK</option>
      <option value="iso-8859-1">ISO-8859-1</option>
    </select>

    <button @click="loadExample">
      <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v14"/><path d="M5 12l7-7 7 7"/></svg>
      载入示例
    </button>

    <button @click="clearAll">
      <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 6l12 12"/><path d="M18 6L6 18"/></svg>
      清空
    </button>

    <button @click="triggerFileInput">
      <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16v16H4z"/><path d="M8 12l3 3 5-5"/></svg>
      选择文件
    </button>

    <button class="btn btn-outline" @click="insertFilePathToInput">
      <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 6h8"/><path d="M8 12h8"/><path d="M8 18h5"/></svg>
      插入文件路径
    </button>

    <input
      ref="fileInput"
      type="file"
      style="display:none"
      @change="onFileChange"
    />

    <span v-if="selectedFile.name" class="file-name">
      已选择：{{ selectedFile.name }}
    </span>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { useCurlConverter } from '../composables/useCurlConverter.js';

const {
  encoding,
  selectedFile,
  handleFileSelect,
  insertFilePath,
  loadExample,
  clearAll
} = useCurlConverter();

const fileInput = ref(null);

function triggerFileInput() {
  if (fileInput.value) {
    fileInput.value.value = '';
    fileInput.value.click();
  }
}

function onFileChange(e) {
  const file = e.target.files?.[0];
  handleFileSelect(file || null);
}

function insertFilePathToInput() {
  const path = insertFilePath();
  if (!path) return;
  // 在光标处插入
  const textarea = document.getElementById('curlInput');
  if (textarea) {
    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    textarea.setRangeText(path, start, end, 'end');
    textarea.focus();
  }
}
</script>

<style scoped>
.ctrl {
  display: flex;
  gap: 10px;
  margin-bottom: 12px;
  flex-wrap: wrap;
  align-items: center;
}

.ctrl select,
.ctrl button {
  font-family: inherit;
  font-size: 0.8rem;
  padding: 6px 14px;
  border-radius: var(--radius);
  border: 1px solid var(--border);
  background: var(--surface);
  color: var(--text);
  cursor: pointer;
  transition: 0.2s;
  display: flex;
  align-items: center;
  gap: 6px;
}

.ctrl button:hover {
  border-color: var(--accent);
  color: var(--accent);
}

.ctrl select:focus {
  outline: none;
  border-color: var(--accent);
}

.file-name {
  color: var(--muted);
  font-size: 0.82rem;
  margin-left: 4px;
}
</style>
