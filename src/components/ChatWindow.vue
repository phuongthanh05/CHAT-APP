<script setup>
import { computed, ref, watch, nextTick } from 'vue'
import { useChatStore } from '../stores/chatStore'

import MessageBubble from './MessageBubble.vue'
import MessageInput from './MessageInput.vue'

import { useBotReply } from '../composables/useBotReply'

const chatStore = useChatStore()
const chatBody = ref(null)

const themes = [
  { name: 'theme-blue', label: 'Xanh dương' },
  { name: 'theme-green', label: 'Xanh lá' },
  { name: 'theme-red', label: 'Đỏ' },
  { name: 'theme-pink', label: 'Hồng' },
  { name: 'theme-purple', label: 'Tím' },
  { name: 'theme-orange', label: 'Cam' },
  { name: 'theme-yellow', label: 'Vàng' },
  { name: 'theme-teal', label: 'Xanh ngọc' },
  { name: 'theme-cyan', label: 'Cyan' },
  { name: 'theme-indigo', label: 'Indigo' },
  { name: 'theme-dark', label: 'Tối' },
  { name: 'theme-light', label: 'Sáng' },
  { name: 'theme-sunset', label: 'Hoàng hôn' },
  { name: 'theme-ocean', label: 'Đại dương' },
  { name: 'theme-forest', label: 'Rừng xanh' },
  { name: 'theme-rose', label: 'Hoa hồng' },
  { name: 'theme-neon', label: 'Neon' },
  { name: 'theme-galaxy', label: 'Ngân hà' },
  { name: 'theme-lavender', label: 'Lavender' },
  { name: 'theme-gold', label: 'Vàng gold' }
]

const themeIndex = ref(0)
const currentTheme = computed(() => themes[themeIndex.value].name)
const themeLabel = computed(() => themes[themeIndex.value].label)

const cycleTheme = () => {
  themeIndex.value = (themeIndex.value + 1) % themes.length
}

const scrollToBottom = async () => {
  await nextTick()
  if (!chatBody.value) return
  chatBody.value.scrollTo({ top: chatBody.value.scrollHeight, behavior: 'smooth' })
}

watch(
  () => chatStore.messages.length,
  () => {
    scrollToBottom()
  }
)

const { getRandomReply } = useBotReply()

const handleSendMessage = (content) => {
  chatStore.sendUserMessage(content)
  scrollToBottom()

  chatStore.isBotTyping = true

  setTimeout(() => {
    const reply = getRandomReply(content)
    chatStore.sendBotMessage(reply)
    chatStore.isBotTyping = false
  }, 1000)
}
</script>

<template>
  <div class="phone-shell">
    <div class="phone-frame">
      <div class="phone-notch"></div>
      <div class="chat-container" :class="currentTheme">

        <div class="chat-header">
          <div class="header-left">
            <div class="avatar"></div>
            <div>
              <h2>Anh iu </h2>
              <p>Đang hoạt động</p>
            </div>
          </div>

          <div class="header-right">
            <button class="btn-clear" @click="chatStore.clearMessages()">Xoá</button>
            <button class="btn-theme" @click="cycleTheme()">Màu: {{ themeLabel }}</button>
          </div>
        </div>

        <div class="chat-body" ref="chatBody">
          <TransitionGroup name="fade">
            <MessageBubble
              v-for="msg in chatStore.messages"
              :key="msg.id"
              :message="msg"
            />
          </TransitionGroup>

          <p v-if="chatStore.isBotTyping" class="typing">
            🤖 Bot đang nhập...
          </p>
        </div>

        <div class="chat-footer">
          <MessageInput @send-message="handleSendMessage" />
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.phone-shell {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  padding: 20px 0;
}

.phone-frame {
  width: min(420px, 100%);
  height: min(880px, 100vh);
  padding: 18px;
  border-radius: 52px;
  background: linear-gradient(180deg, #131d2b, #1f2a3c);
  box-shadow: 0 38px 90px rgba(0, 0, 0, 0.45);
  position: relative;
}

.phone-notch {
  width: 180px;
  height: 28px;
  margin: 0 auto 14px;
  border-radius: 16px;
  background: rgba(255, 255, 255, 0.12);
  box-shadow: inset 0 1px 2px rgba(255, 255, 255, 0.18);
}

.chat-container {
  width: 100%;
  height: 100%;
  background: rgba(248, 251, 255, 0.96);
  backdrop-filter: blur(14px);
  border-radius: 38px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  border: 1px solid rgba(255, 255, 255, 0.55);
  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.12);
  --header-start: #3a7bff;
  --header-end: #7f5cff;
  --user-start: #1f8fff;
  --user-end: #00c6ff;
  --bot-bg: white;
  --bot-text: #1f2937;
  --button-bg: rgba(255, 255, 255, 0.18);
  --footer-bg: rgba(255, 255, 255, 0.94);
}

.chat-container.theme-purple {
  --header-start: #7c3aed;
  --header-end: #9333ea;
  --user-start: #8b5cf6;
  --user-end: #c084fc;
  --bot-bg: #f8f4ff;
  --bot-text: #2c0d57;
  --button-bg: rgba(255, 255, 255, 0.18);
  --footer-bg: rgba(248, 241, 255, 0.95);
}

.chat-container.theme-green {
  --header-start: #16a34a;
  --header-end: #22c55e;
  --user-start: #10b981;
  --user-end: #34d399;
  --bot-bg: #f0fdf4;
  --bot-text: #14532d;
  --button-bg: rgba(255, 255, 255, 0.18);
  --footer-bg: rgba(240, 253, 244, 0.95);
}

.chat-container.theme-dark {
  --header-start: #0f172a;
  --header-end: #1e293b;
  --user-start: #475569;
  --user-end: #64748b;
  --bot-bg: #1e293b;
  --bot-text: #d1d5db;
  --button-bg: rgba(255, 255, 255, 0.1);
  --footer-bg: rgba(15, 23, 42, 0.9);
}
.chat-container.theme-blue {
  --header-start: #2563eb;
  --header-end: #3b82f6;
  --user-start: #3b82f6;
  --user-end: #60a5fa;
}

.chat-container.theme-red {
  --header-start: #dc2626;
  --header-end: #ef4444;
  --user-start: #ef4444;
  --user-end: #f87171;
  --bot-bg: #fff1f2;
  --bot-text: #7f1d1d;
}

.chat-container.theme-pink {
  --header-start: #db2777;
  --header-end: #ec4899;
  --user-start: #ec4899;
  --user-end: #f9a8d4;
  --bot-bg: #fdf2f8;
}

.chat-container.theme-orange {
  --header-start: #ea580c;
  --header-end: #fb923c;
  --user-start: #f97316;
  --user-end: #fdba74;
}

.chat-container.theme-yellow {
  --header-start: #ca8a04;
  --header-end: #facc15;
  --user-start: #eab308;
  --user-end: #fde047;
  --bot-bg: #fefce8;
  --bot-text: #713f12;
}

.chat-container.theme-teal {
  --header-start: #0f766e;
  --header-end: #14b8a6;
  --user-start: #14b8a6;
  --user-end: #5eead4;
}

.chat-container.theme-cyan {
  --header-start: #0891b2;
  --header-end: #06b6d4;
  --user-start: #06b6d4;
  --user-end: #67e8f9;
}

.chat-container.theme-indigo {
  --header-start: #4338ca;
  --header-end: #6366f1;
  --user-start: #6366f1;
  --user-end: #a5b4fc;
}

.chat-container.theme-light {
  --header-start: #d1d5db;
  --header-end: #f3f4f6;
  --user-start: #9ca3af;
  --user-end: #e5e7eb;
  --bot-bg: white;
  --bot-text: #111827;
}

.chat-container.theme-sunset {
  --header-start: #ff6b6b;
  --header-end: #f59e0b;
  --user-start: #ff8a65;
  --user-end: #ffd54f;
}

.chat-container.theme-ocean {
  --header-start: #0369a1;
  --header-end: #0ea5e9;
  --user-start: #0ea5e9;
  --user-end: #7dd3fc;
}

.chat-container.theme-forest {
  --header-start: #14532d;
  --header-end: #16a34a;
  --user-start: #22c55e;
  --user-end: #86efac;
  --bot-bg: #ecfdf5;
}

.chat-container.theme-rose {
  --header-start: #be123c;
  --header-end: #fb7185;
  --user-start: #f43f5e;
  --user-end: #fda4af;
}

.chat-container.theme-neon {
  --header-start: #00ffcc;
  --header-end: #00ccff;
  --user-start: #00e5ff;
  --user-end: #7df9ff;
  --bot-text: #083344;
}

.chat-container.theme-galaxy {
  --header-start: #4c1d95;
  --header-end: #111827;
  --user-start: #7c3aed;
  --user-end: #a78bfa;
  --bot-bg: #1e1b4b;
  --bot-text: #e0e7ff;
}

.chat-container.theme-lavender {
  --header-start: #8b5cf6;
  --header-end: #c084fc;
  --user-start: #a855f7;
  --user-end: #d8b4fe;
}

.chat-container.theme-gold {
  --header-start: #ca8a04;
  --header-end: #facc15;
  --user-start: #eab308;
  --user-end: #fde68a;
}

.chat-header {
  background: linear-gradient(135deg, var(--header-start), var(--header-end));
  color: white;
  padding: 18px 18px 14px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.header-left {
  display: flex;
  align-items: center;
  gap: 12px;
}

.avatar {
  width: 46px;
  height: 46px;
  border-radius: 50%;
  background: url('https://cdn-icons-png.flaticon.com/512/4712/4712109.png') center / cover no-repeat;
  border: 2px solid rgba(255, 255, 255, 0.88);
  box-shadow: 0 0 0 4px rgba(255, 255, 255, 0.08);
}

.header-right {
  display: flex;
  align-items: center;
  gap: 10px;
}

.btn-clear,
.btn-theme {
  background: var(--button-bg);
  border: 1px solid rgba(255, 255, 255, 0.28);
  color: white;
  border-radius: 999px;
  padding: 8px 14px;
  cursor: pointer;
  font-size: 13px;
  transition: background 0.2s ease, transform 0.2s ease;
}

.btn-clear:hover,
.btn-theme:hover {
  background: rgba(255, 255, 255, 0.35);
  transform: translateY(-1px);
}

.chat-header h2 {
  font-size: 18px;
  margin-bottom: 4px;
}

.chat-header p {
  font-size: 12px;
  opacity: 0.88;
}

.chat-body {
  flex: 1;
  overflow-y: auto;
  padding: 20px 18px 16px;
  background: linear-gradient(180deg, rgba(236, 243, 255, 0.95), rgba(246, 250, 255, 1));
}

.chat-footer {
  padding: 16px 18px 18px;
  background: var(--footer-bg);
  border-top: 1px solid rgba(0, 0, 0, 0.06);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.8);
}

.typing {
  margin-top: 10px;
  color: #4c5b7f;
  font-style: italic;
  animation: blink 1s infinite;
}

@keyframes blink {
  0% { opacity: 0.4; }
  50% { opacity: 1; }
  100% { opacity: 0.4; }
}

/* TRANSITION */

.fade-enter-active {
  transition: all 0.4s ease;
}

.fade-enter-from {
  opacity: 0;
  transform: translateY(20px);
}
</style>
