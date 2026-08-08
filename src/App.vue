<template>
  <div class="wrap">
    <TheHeader />
    <ControlBar />
    <div class="split-container">
      <div class="split-left">
        <CurlInput />
        <CustomHeaders />
        <ActionBar />
        <FetchOutput />
      </div>
      <ResizeHandle />
      <ResponsePanel />
    </div>
    <footer>所有请求均在浏览器本地执行，不会经过任何第三方服务器</footer>
  </div>
  <Toast />
</template>

<script setup>
import TheHeader from './components/TheHeader.vue';
import ControlBar from './components/ControlBar.vue';
import CurlInput from './components/CurlInput.vue';
import CustomHeaders from './components/CustomHeaders.vue';
import ActionBar from './components/ActionBar.vue';
import FetchOutput from './components/FetchOutput.vue';
import ResizeHandle from './components/ResizeHandle.vue';
import ResponsePanel from './components/ResponsePanel.vue';
import Toast from './components/Toast.vue';
</script>
