export function useBotReply() {

  const randomReply = (arr) => {
    return arr[Math.floor(Math.random() * arr.length)]
  }

  const getRandomReply = (userMessage) => {

    const message = userMessage.toLowerCase()

    // chào hỏi
    if (
      message.includes('xin chào') ||
      message.includes('hello') ||
      message.includes('hi')
    ) {
      return randomReply([
        'Chào bạn 👋',
        'Hello 😄',
        'Hi bạn nha!',
        'Mình đây 🤖'
      ])
    }

    // ăn uống
    if (
      message.includes('ăn cơm') ||
      message.includes('an com')
    ) {
      return randomReply([
        'Mình ăn rồi 😄',
        'Bạn ăn chưa 👀',
        'Hôm nay ăn ngon không 😋',
        'Nhớ ăn đầy đủ nha 🍚'
      ])
    }

    // khỏe không
    if (
      message.includes('khỏe không') ||
      message.includes('khoe khong')
    ) {
      return randomReply([
        'Mình khỏe 😄',
        'Hôm nay mình rất ổn 🚀',
        'Khỏe lắm 😎',
        'Cảm ơn bạn đã hỏi ❤️'
      ])
    }

    // học
    if (
      message.includes('học') ||
      message.includes('study')
    ) {
      return randomReply([
        'Học chăm nha 📚',
        'Cố gắng lên 😄',
        'Bạn học môn gì vậy?',
        'Đừng quên deadline 😅'
      ])
    }

    // vue
    if (message.includes('vue')) {
      return randomReply([
        'Vue 3 dùng Composition API rất mạnh 🚀',
        'Vue rất dễ học 😄',
        'Bạn đang học Vue hả 👀',
        'Vue + Pinia rất hợp luôn 🔥'
      ])
    }

    // pinia
    if (message.includes('pinia')) {
      return randomReply([
        'Pinia giúp quản lý state dễ hơn 😄',
        'Pinia nhẹ và dễ dùng 🚀',
        'Pinia thay thế Vuex trong Vue 3.',
        'Bạn nên thử store bằng Pinia 🔥'
      ])
    }

    // props
    if (message.includes('props')) {
      return randomReply([
        'Props truyền dữ liệu từ cha xuống con.',
        'Props giúp component tái sử dụng tốt hơn.',
        'Không nên sửa trực tiếp props ❌',
        'Props là one-way data flow 🚀'
      ])
    }

    // emit
    if (message.includes('emit')) {
      return randomReply([
        'Emit gửi dữ liệu từ con lên cha.',
        'defineEmits dùng trong script setup.',
        'Custom event rất quan trọng 😄',
        'Bạn nhớ đúng tên event nha 👀'
      ])
    }

    // watch
    if (message.includes('watch')) {
      return randomReply([
        'watch giúp theo dõi dữ liệu.',
        'watch chạy khi dữ liệu thay đổi.',
        'watch rất hữu ích cho validate 😄',
        'Bạn đang debug watch hả 👀'
      ])
    }

    // javascript
    if (
      message.includes('javascript') ||
      message.includes('js')
    ) {
      return randomReply([
        'JavaScript rất mạnh 🚀',
        'JS là nền tảng frontend hiện đại.',
        'Bạn thích JS hay Python 😄',
        'JS dùng nhiều trong Vue.'
      ])
    }

    // python
    if (message.includes('python')) {
      return randomReply([
        'Python rất dễ học 😄',
        'Bạn đang code Python hả 🐍',
        'Python mạnh về AI và Data.',
        'Python syntax rất dễ đọc.'
      ])
    }

    // java
    if (message.includes('java')) {
      return randomReply([
        'Java là ngôn ngữ OOP nổi tiếng ☕',
        'Bạn đang học Java à 😄',
        'Java dùng nhiều trong enterprise.',
        'Java khá mạnh về backend 🚀'
      ])
    }

    // c#
    if (
      message.includes('c#') ||
      message.includes('csharp')
    ) {
      return randomReply([
        'C# rất mạnh với .NET 🚀',
        'Bạn đang code Winform hay ASP.NET 😄',
        'C# syntax khá đẹp.',
        'C# dùng nhiều trong game Unity 🎮'
      ])
    }

    // tình cảm
    if (
      message.includes('yêu') ||
      message.includes('love')
    ) {
      return randomReply([
        'Ui 😳',
        'Tình yêu đẹp lắm ❤️',
        'Yêu thì nói đi 😄',
        'Love you too 🤖❤️'
      ])
    }

    // buồn
    if (
      message.includes('buồn') ||
      message.includes('sad')
    ) {
      return randomReply([
        'Đừng buồn nha ❤️',
        'Mọi chuyện rồi sẽ ổn 😄',
        'Bạn cần nghỉ ngơi chút không?',
        'Mình ở đây nè 🤖'
      ])
    }

    // cảm ơn
    if (
      message.includes('cảm ơn') ||
      message.includes('cam on')
    ) {
      return randomReply([
        'Không có gì 😄',
        'Rất vui được giúp bạn ❤️',
        'Anytime 🚀',
        'Mình luôn sẵn sàng 🤖'
      ])
    }

    // tạm biệt
    if (
      message.includes('bye') ||
      message.includes('tạm biệt')
    ) {
      return randomReply([
        'Bye bye 👋',
        'Hẹn gặp lại 😄',
        'Chúc bạn một ngày tốt lành ❤️',
        'Tạm biệt nha 🤖'
      ])
    }

    // ai là ai
    if (
      message.includes('bạn là ai') ||
      message.includes('who are you')
    ) {
      return randomReply([
        'Mình là AI Chat Bot 🤖',
        'Mình là trợ lý của FIT4104 😄',
        'Chat bot mini chạy bằng Vue 3 🚀',
        'Mình được tạo bằng Composition API 😎'
      ])
    }

    // fallback
    return randomReply([
      'Mình đang xử lý câu hỏi của bạn 🤖',
      'Bạn có thể nói rõ hơn không 😄',
      'Nghe thú vị đó 👀',
      'Mình vẫn đang học thêm 🚀',
      'Bạn nói tiếp đi 😄',
      'Okeeee 👌',
      'Interesting 👀',
      'Mình hiểu sơ sơ rồi 😄'
    ])
  }

  return {
    getRandomReply
  }
}