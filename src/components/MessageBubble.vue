<script setup>
import { computed } from 'vue'
import { useChatStore } from '../stores/chatStore'

const props = defineProps({
  message: Object
})

const chatStore = useChatStore()

const statusOptions = [
  { value: 'sent', label: 'Đã gửi' },
  { value: 'delivered', label: 'Đã nhận' },
  { value: 'read', label: 'Đã đọc' }
]

const statusLabel = computed(() => {
  return statusOptions.find((item) => item.value === props.message.status)?.label || 'Đã gửi'
})
</script>

<template>
  <div class="message-wrapper" :class="[message.type, `status-${message.status || 'sent'}`]">

    <div class="bubble" :style="bubbleStyle">

      <p class="sender">
        {{ message.type === 'bot' ? 'Bot' : 'Bạn' }}
      </p>

      <p class="content">
        {{ message.content }}
      </p>

      <div class="message-meta">
        <small>{{ new Date(message.createdAt).toLocaleTimeString() }}</small>
        <span class="status-badge">{{ statusLabel }}</span>
      </div>

    </div>

  </div>
</template>

<style scoped>
.message-wrapper {
  display: flex;
  margin: 12px 0;
  align-items: flex-end;
}

/* USER bên phải */
.message-wrapper.user {
  justify-content: flex-end;
}

/* BOT bên trái */
.message-wrapper.bot {
  justify-content: flex-start;
}

.bubble {
  width: fit-content;
  max-width: 72%;
  padding: 14px 18px;
  border-radius: 26px;
  position: relative;
  word-wrap: break-word;
  animation: popup 0.3s ease;
  box-shadow: 0 18px 40px rgba(15, 23, 42, 0.08);
  transition: border-color 0.2s ease, box-shadow 0.2s ease;
  background: linear-gradient(135deg, var(--user-start), var(--user-end));
  color: white;
}

/* USER message */
.message-wrapper.user .bubble {
  background: linear-gradient(135deg, var(--user-start), var(--user-end));
  color: white;
  border-bottom-right-radius: 6px;
}

.message-wrapper.user .bubble::after {
  content: '';
  position: absolute;
  right: -8px;
  bottom: 4px;
  width: 18px;
  height: 18px;
  background: linear-gradient(135deg, var(--user-start), var(--user-end));
  border-bottom-left-radius: 14px;
}

/* BOT message */
.message-wrapper.bot .bubble {
  background: var(--bot-bg);
  color: var(--bot-text);
  border-bottom-left-radius: 6px;
  border: 1px solid rgba(148, 163, 184, 0.08);
}

.message-wrapper.bot .bubble::before {
  content: '';
  position: absolute;
  left: -8px;
  bottom: 4px;
  width: 18px;
  height: 18px;
  background: var(--bot-bg);
  border-bottom-right-radius: 14px;
  box-shadow: -1px 1px 1px rgba(148, 163, 184, 0.06);
}

.status-sent .bubble {
  border-left: 4px solid #3b82f6;
}

.status-delivered .bubble {
  border-left: 4px solid #f59e0b;
}

.status-read .bubble {
  border-left: 4px solid #10b981;
}

.sender {
  font-size: 12px;
  font-weight: 600;
  opacity: 0.65;
  margin-bottom: 6px;
}

.message-wrapper.user .sender {
  display: none;
}

.content {
  font-size: 15px;
  line-height: 1.6;
  margin: 0;
}

.message-meta {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 10px;
  gap: 10px;
}

.status-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 4px 10px;
  border-radius: 999px;
  font-size: 11px;
  opacity: 0.8;
  background: rgba(15, 23, 42, 0.06);
}

.status-sent .status-badge {
  background: rgba(59, 130, 246, 0.14);
  color: #1d4ed8;
}

.status-delivered .status-badge {
  background: rgba(245, 158, 11, 0.14);
  color: #b45309;
}

.status-read .status-badge {
  background: rgba(16, 185, 129, 0.14);
  color: #047857;
}

.color-control {
  margin-top: 12px;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  font-size: 12px;
  color: rgba(15, 23, 42, 0.7);
}

.color-control span {
  min-width: 68px;
}

.color-buttons {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

.color-buttons button {
  border: 1px solid rgba(15, 23, 42, 0.12);
  background: white;
  color: #0f172a;
  border-radius: 999px;
  padding: 6px 12px;
  cursor: pointer;
  transition: transform 0.15s ease, background 0.15s ease, border-color 0.15s ease;
}

.color-buttons button.active {
  border-color: rgba(59, 130, 246, 0.4);
  background: rgba(59, 130, 246, 0.14);
}

.color-buttons button:hover {
  transform: translateY(-1px);
}

.status-control {
  margin-top: 12px;
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 12px;
  color: rgba(15, 23, 42, 0.7);
}

.status-control label {
  display: flex;
  align-items: center;
  gap: 8px;
}

.status-control select {
  border: 1px solid rgba(15, 23, 42, 0.12);
  border-radius: 999px;
  padding: 6px 10px;
  background: white;
  color: #0f172a;
  font-size: 12px;
  outline: none;
}

small {
  display: block;
  margin-top: 8px;
  font-size: 11px;
  opacity: 0.6;
}

/* animation */
@keyframes popup {
  from {
    opacity: 0;
    transform: translateY(12px) scale(0.94);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}
</style>