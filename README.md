# Lab 02 — Chat UI Vue 3

## Thông tin sinh viên

| Hạng mục | Chi tiết |
|---|---|
| Họ tên |Hà Thị Phương Thanh |
| Mã sinh viên | 1771020626 |
| Lớp | CNTT 17-10 |
| Link repository | oppa-sa-rang-hê-ro |
| Cách chạy project | npm install và npm run dev |

---

# Kết quả thực hiện

| Hạng mục | Chi tiết |
|---|---|
| Chức năng | Gửi tin nhắn, bot trả lời tự động, xóa hội thoại, cảnh báo ký tự, transition animation, AI chat giả lập. |
| AI hỗ trợ | Scaffold Vue 3, Pinia store, composable, debug emit, thiết kế UI Messenger. |
| Sinh viên tự làm | Chỉnh CSS, thêm giao diện Messenger, thêm AI rule-based, sửa lỗi emit, thêm dữ liệu bot. |
| Kiểm tra hiểu code | Nếu bỏ emit thì component cha sẽ không nhận được dữ liệu từ component con. |
| Ảnh minh chứng | Giao diện chat Messenger có bot AI và animation. |

---

# Luồng dữ liệu

MessageInput
↓ emit(send-message)

ChatWindow
↓ gọi action Pinia

chatStore
↓ cập nhật messages

MessageBubble
↓ render giao diện

Người dùng thấy tin nhắn mới ngay lập tức.

---

# Công nghệ sử dụng

- Vue 3
- Vite
- Pinia
- Axios
- Composition API
- TransitionGroup

---

# Các chức năng đã hoàn thành

- Gửi tin nhắn
- Bot trả lời tự động
- Hiệu ứng typing
- Giao diện Messenger
- Animation chat
- Pinia store
- Axios đọc JSON
- watch cảnh báo ký tự
- onMounted focus input
- TransitionGroup animation

---

# Hướng dẫn chạy project

```bash
npm install
npm run dev
```