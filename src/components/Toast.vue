<template>
  <div ref="el" class="toast"></div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { setToastElement } from '../utils/toast.js';

const el = ref(null);

onMounted(() => {
  if (el.value) setToastElement(el.value);
});
</script>

<style scoped>
.toast {
  position: fixed;
  top: 20px;
  right: 20px;
  padding: 10px 18px;
  border-radius: var(--radius);
  background: var(--accent2);
  color: #fff;
  font-size: 0.8rem;
  font-family: inherit;
  transform: translateX(120%);
  transition: transform 0.3s;
  z-index: 99;
}

.toast.show {
  transform: translateX(0);
}
</style>
