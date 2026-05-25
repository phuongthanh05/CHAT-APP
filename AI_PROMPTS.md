# AI_PROMPTS.md — Lab 02 Chat UI Vue 3

# Prompt 1

| Hạng mục | Nội dung |
|---|---|
| Mục tiêu | Tạo scaffold Vue 3 chat app |
| Prompt đã dùng | Hãy tạo app chat Vue 3 dùng Composition API và Pinia |
| AI trả lời tóm tắt | AI tạo cấu trúc project gồm components, store và composables |
| Code đã lấy từ AI | MessageBubble, MessageInput, ChatWindow |
| Tôi đã sửa gì | Chỉnh giao diện Messenger và thêm AI trả lời theo nội dung |
| Tôi hiểu gì sau khi sửa | Props truyền dữ liệu xuống, emit gửi dữ liệu lên component cha |

---

# Prompt debug

| Hạng mục | Nội dung |
|---|---|
| Lỗi gặp phải | Emit không hoạt động |
| Prompt hỏi AI | Vì sao emit send-message không chạy |
| Gợi ý AI đưa ra | Kiểm tra tên emit ở component con và tên event ở component cha |
| Cách tôi kiểm tra | So sánh defineEmits và @send-message |
| Cách tôi sửa | Đổi tên event giống nhau |
| Bài học rút ra | Event emit phải cùng tên giữa component cha và con |

---

# Kiểm tra hiểu code

| Hạng mục | Nội dung |
|---|---|
| Dòng code được chọn | emit('send-message', message.value) |
| Nếu bỏ dòng này thì sao? | Component cha sẽ không nhận được dữ liệu |
| Tôi giải thích được gì | emit dùng để gửi dữ liệu từ component con lên component cha |
| Phần tôi chưa chắc | Cách emit nhiều dữ liệu cùng lúc |

---

# Prompt 2

| Hạng mục | Nội dung |
|---|---|
| Mục tiêu | Tạo composable bot reply |
| Prompt đã dùng | Hãy tạo composable useBotReply dùng Axios |
| AI trả lời tóm tắt | AI tạo hàm loadReplies và getRandomReply |
| Code đã lấy từ AI | Axios đọc JSON |
| Tôi đã sửa gì | Thêm chatbot trả lời theo từ khóa |
| Tôi hiểu gì sau khi sửa | composable giúp tái sử dụng logic |

---

# Prompt 3

| Hạng mục | Nội dung |
|---|---|
| Mục tiêu | Làm giao diện giống Messenger |
| Prompt đã dùng | Hãy tạo UI chat giống Messenger |
| AI trả lời tóm tắt | AI thêm gradient, glassmorphism và animation |
| Code đã lấy từ AI | CSS chat container |
| Tôi đã sửa gì | Chỉnh màu sắc và animation |
| Tôi hiểu gì sau khi sửa | CSS scoped chỉ ảnh hưởng component hiện tại |