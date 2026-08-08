<template>
  <div
    ref="handle"
    class="resize-handle"
    :class="{ dragging }"
  ></div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue';

const handle = ref(null);
const dragging = ref(false);

let splitRight = null;

function onMouseMove(e) {
  if (!dragging.value || !splitRight) return;
  const container = document.querySelector('.split-container');
  if (!container) return;
  const rect = container.getBoundingClientRect();
  const newWidth = rect.right - e.clientX;
  const minW = 250;
  const maxW = 700;
  if (newWidth >= minW && newWidth <= maxW) {
    splitRight.style.width = newWidth + 'px';
  }
}

function onMouseUp() {
  if (!dragging.value) return;
  dragging.value = false;
  document.body.style.cursor = '';
  document.body.style.userSelect = '';
}

function onMouseDown() {
  dragging.value = true;
  document.body.style.cursor = 'col-resize';
  document.body.style.userSelect = 'none';
}

onMounted(() => {
  splitRight = document.querySelector('.split-right');
  if (handle.value) {
    handle.value.addEventListener('mousedown', onMouseDown);
  }
  document.addEventListener('mousemove', onMouseMove);
  document.addEventListener('mouseup', onMouseUp);
});

onUnmounted(() => {
  if (handle.value) {
    handle.value.removeEventListener('mousedown', onMouseDown);
  }
  document.removeEventListener('mousemove', onMouseMove);
  document.removeEventListener('mouseup', onMouseUp);
});
</script>

<style scoped>
.resize-handle {
  width: 6px;
  cursor: col-resize;
  background: transparent;
  position: relative;
  flex-shrink: 0;
  margin: 0 -3px;
  z-index: 10;
}

.resize-handle::before {
  content: '';
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 4px;
  height: 40px;
  background: var(--border);
  border-radius: 2px;
  transition: 0.2s;
}

.resize-handle:hover::before,
.resize-handle.dragging::before {
  background: var(--accent);
}

.resize-handle:active {
  cursor: col-resize;
}
</style>
