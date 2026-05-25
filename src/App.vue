<script setup>
import ChatWindow from './components/ChatWindow.vue'
</script>

<template>
  <div class="app-shell">
    <ChatWindow />
  </div>
</template>

<style>
.app-shell {
  width: 100%;
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
  background: radial-gradient(circle at top, rgba(255,255,255,0.16), transparent 28%),
    linear-gradient(135deg, #18202d, #0f1520);
}
</style>