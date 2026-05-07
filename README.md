# ✈️ Travel Booking System – Orchestration-Driven SOA

> Hệ thống đặt tour du lịch được xây dựng theo kiến trúc **Orchestration-Driven SOA**, trong đó **Orchestrator Service đóng vai trò trung tâm điều phối toàn bộ luồng nghiệp vụ**.

---

# 📚 Project Overview

| Nội dung | Thông tin |
|----------|------------|
| 📖 Môn học | Kiến trúc và Thiết kế Phần mềm |
| 🧠 Bài toán | Travel Booking System |
| 🏗️ Kiến trúc | Orchestration-Driven SOA |
| 🎯 Mục tiêu | Centralized control flow, loose coupling |

---

# 👨‍💻 Team Members & Responsibilities

| Thành viên | Vai trò |
|------------|--------|
| 👨‍💻 Người 1 | Frontend (ReactJS) |
| 👨‍💻 Người 2 | Orchestrator Service |
| 👨‍💻 Người 3 | User Service |
| 👨‍💻 Người 4 | Tour Service |
| 👨‍💻 Người 5 | Booking + Payment Service |

---

# 🧠 Architecture: Orchestration-Driven SOA

## 🔥 Core Idea

- Có **1 Orchestrator Service trung tâm**
- Các service KHÔNG gọi trực tiếp nhau
- Mọi luồng đều đi qua Orchestrator

---

# ⚙️ System Components

| Thành phần | Vai trò |
|------------|---------|
| 🎯 Orchestrator Service | Điều phối toàn bộ flow |
| 👤 User Service | Quản lý người dùng |
| 🏝️ Tour Service | Quản lý tour |
| 🧾 Booking Service | Tạo booking |
| 💳 Payment Service | Xử lý thanh toán |
| 🖥️ Frontend | Giao diện ReactJS |

---

# 🔄 Main Flow Architecture

## ✈️ Flow đặt tour

```text
Frontend
   ↓
Orchestrator Service
   ↓
User Service
   ↓
Tour Service
   ↓
Booking Service
   ↓
Payment Service
   ↓
Frontend (response)
```

---

# 🧠 Orchestrator Service (Core)

## 📌 API

```http
POST /book-tour
```

---

## 🔥 Orchestration Flow

Orchestrator thực hiện:

1. Validate user
   → gọi User Service

2. Lấy thông tin tour
   → gọi Tour Service

3. Tạo booking
   → gọi Booking Service

4. Thanh toán
   → gọi Payment Service

5. Trả kết quả về frontend

---

