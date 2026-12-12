# ToánTHPT Hub — Nền tảng Ôn thi THPTQG Môn Toán

Ứng dụng web thuần (HTML5 + CSS3 + Vanilla JavaScript + KaTeX 0.16.11), chạy trực tiếp qua `index.html` hoặc máy chủ tĩnh mà không cần cài Node.js hay công cụ build.

## Bảng màu giao diện
- **Deep Navy:** `#112D4E`
- **Steel Blue:** `#3F72AF`
- **Ice Blue:** `#DBE2EF`
- **Nền tổng thể:** `#F9F7F7`

## 5 Phân hệ chức năng
1. **Mục lục tài liệu (`#catalog`):** 3 nhóm lớn (*Đại số*, *Hình học*, *Tổ hợp*) → 13 chuyên đề chuẩn GDPT 2018 → Danh sách tài liệu kèm xem trước, tải xuống, xóa và upload kéo-thả.
2. **Thi thử & Chấm điểm (`#exams`):** Hỗ trợ Trắc nghiệm (A/B/C/D), Đúng/Sai (a/b/c/d), Trả lời ngắn; chấm điểm ngay khi nộp, sửa lỗi từng câu và công cụ giáo viên tự nạp đề/đáp án (`ExamParser`).
3. **Trợ lý AI Gemini (`#ai`):** Tích hợp Gemini API (`gemini-2.5-flash` / `gemini-2.0-flash`) đọc ngữ cảnh tài liệu đã tải lên, thống kê lỗi sai theo chuyên đề và có chế độ dự phòng nội bộ khi chưa nhập API Key.
4. **Diễn đàn Toán học (`#forum`):** Giao diện chuyên mục kiểu Diễn đàn Toán học, hỗ trợ ghim bài, lọc/sắp xếp, thích, Quote, đính kèm ảnh và bộ gõ công thức LaTeX kèm xem trước trực tiếp.
5. **Tài khoản cá nhân (`#account`):** Đăng nhập bằng Gmail (`@gmail.com`), hồ sơ cá nhân và 3 mục lưu trữ: *Lịch sử đã đọc*, *Yêu thích*, *Đã hoàn thành*.

## Cách chạy trên Windows
1. Mở trực tiếp `index.html` bằng trình duyệt, **hoặc**
2. Chạy server cục bộ bằng PowerShell:
   ```powershell
   powershell -ExecutionPolicy Bypass -File .\serve.ps1
   ```
   Sau đó truy cập `http://localhost:8080/`.
