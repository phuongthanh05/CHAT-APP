<script setup>

import { ref } from 'vue'

const emit = defineEmits(['send-message'])

const message = ref('')

const sendMessage = () => {

  if(!message.value.trim()) return

  emit('send-message', message.value)

  message.value = ''
}

</script>

<template>

  <div class="input-container">

    <input
      v-model="message"
      type="text"
      placeholder="Nhập tin nhắn..."
      @keyup.enter="sendMessage"
    />

    <button @click="sendMessage">
      Gửi
    </button>

  </div>

</template>

<style scoped>

.input-container{
  display: flex;
  gap: 12px;
  align-items: center;
}

input{
  flex: 1;
  padding: 16px 18px;
  border-radius: 999px;
  border: 1px solid rgba(15, 23, 42, 0.08);
  outline: none;
  font-size: 15px;
  background: rgba(255, 255, 255, 0.95);
  box-shadow: inset 0 1px 3px rgba(15, 23, 42, 0.08);
  transition: border-color 0.2s ease, box-shadow 0.2s ease;
}

input:focus {
  border-color: rgba(56, 189, 248, 0.9);
  box-shadow: inset 0 1px 3px rgba(15, 23, 42, 0.1), 0 0 0 3px rgba(56, 189, 248, 0.12);
}

button{
  background: linear-gradient(135deg, #2f8dff, #8b5cf6);
  color: white;
  border: none;
  padding: 0 28px;
  border-radius: 999px;
  min-height: 48px;
  cursor: pointer;
  font-weight: bold;
  transition: transform 0.2s ease, opacity 0.2s ease, box-shadow 0.2s ease;
  box-shadow: 0 10px 20px rgba(56, 189, 248, 0.2);
}

button:hover{
  transform: translateY(-2px);
  opacity: 0.95;
}

button:active {
  transform: translateY(0);
}

</style>