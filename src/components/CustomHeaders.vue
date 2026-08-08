<template>
  <div class="box">
    <div class="box-head">
      <span class="label">
        <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M8 8h8"/><path d="M8 12h8"/></svg>
        自定义 Header
      </span>
    </div>
    <div class="body">
      <div class="inputs">
        <input v-model="keyInput" type="text" placeholder="Header 名称（如：Authorization）">
        <input v-model="valueInput" type="text" placeholder="Header 值">
        <button class="btn btn-primary" @click="add">添加</button>
      </div>

      <div class="list">
        <div v-for="(header, index) in customHeaders" :key="index" class="header-item">
          <span class="header-key">{{ header.key }}</span>
          <span class="header-value">{{ header.value }}</span>
          <label class="toggle-switch">
            <input type="checkbox" v-model="header.enabled" @change="toggle(index)">
            <span class="slider"></span>
          </label>
          <span class="status">{{ header.enabled ? '启用' : '禁用' }}</span>
          <button class="btn-remove" @click="remove(index)">删除</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { useCurlConverter } from '../composables/useCurlConverter.js';

const { customHeaders, addCustomHeader, removeCustomHeader, toggleCustomHeader } = useCurlConverter();

const keyInput = ref('');
const valueInput = ref('');

function add() {
  const ok = addCustomHeader(keyInput.value, valueInput.value);
  if (ok) {
    keyInput.value = '';
    valueInput.value = '';
  }
}

function remove(index) {
  removeCustomHeader(index);
}

function toggle(index) {
  toggleCustomHeader(index);
}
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

.body {
  padding: 14px;
}

.inputs {
  display: flex;
  gap: 8px;
  margin-bottom: 12px;
}

.inputs input {
  flex: 1;
  padding: 8px;
  border: 1px solid var(--border);
  border-radius: var(--radius);
  background: var(--surface);
  color: var(--text);
  font-family: inherit;
  font-size: 0.82rem;
  outline: none;
}

.inputs input:nth-child(2) {
  flex: 2;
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
}

.list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.header-item {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px;
  background: var(--code-bg);
  border: 1px solid var(--border);
  border-radius: var(--radius);
}

.header-key {
  flex: 1;
  font-size: 0.78rem;
  color: var(--accent);
  font-weight: 600;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.header-value {
  flex: 2;
  font-size: 0.78rem;
  color: var(--text);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.status {
  font-size: 0.72rem;
  color: var(--accent);
  white-space: nowrap;
}

.btn-remove {
  padding: 4px 8px;
  font-size: 0.7rem;
  background: var(--error);
  color: #fff;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  white-space: nowrap;
}

.toggle-switch {
  position: relative;
  display: inline-block;
  width: 44px;
  height: 24px;
  flex-shrink: 0;
}

.toggle-switch input {
  opacity: 0;
  width: 0;
  height: 0;
}

.toggle-switch .slider {
  position: absolute;
  cursor: pointer;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: var(--border);
  border-radius: 999px;
  transition: 0.2s;
}

.toggle-switch .slider:before {
  position: absolute;
  content: '';
  height: 18px;
  width: 18px;
  left: 3px;
  bottom: 3px;
  background: #fff;
  border-radius: 50%;
  transition: 0.2s;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.35);
}

.toggle-switch input:checked + .slider {
  background: var(--accent);
}

.toggle-switch input:checked + .slider:before {
  transform: translateX(20px);
}
</style>
