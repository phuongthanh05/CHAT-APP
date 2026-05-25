import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useChatStore = defineStore('chat', () => {
  const messages = ref([])
  const isBotTyping = ref(false)

  const sendUserMessage = (content) => {
    messages.value.push({
      id: Date.now(),
      sender: 'Bạn',
      content,
      createdAt: new Date(),
      type: 'user',
      status: 'sent',
      color: 'blue'
    })
  }

  const sendBotMessage = (content) => {
    messages.value.push({
      id: Date.now(),
      sender: 'Bot',
      content,
      createdAt: new Date(),
      type: 'bot',
      status: 'sent',
      color: 'gray'
    })
  }

  const setMessageStatus = (id, status) => {
    const message = messages.value.find((msg) => msg.id === id)
    if (message) {
      message.status = status
    }
  }

  const setMessageColor = (id, color) => {
    const message = messages.value.find((msg) => msg.id === id)
    if (message) {
      message.color = color
    }
  }

  const clearMessages = () => {
    messages.value = []
  }

  const messageCount = computed(() => messages.value.length)

  return {
    messages,
    isBotTyping,
    sendUserMessage,
    sendBotMessage,
    setMessageStatus,
    setMessageColor,
    clearMessages,
    messageCount
  }
})