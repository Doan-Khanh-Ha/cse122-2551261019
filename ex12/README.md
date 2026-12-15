# cse122-2551261019

Repository chứa các bài tập môn CSE122 (HTML5, CSS, JavaScript). Mỗi bài nằm trong một thư mục `exNN`.

## Bài 12 - Ứng dụng In lịch tờ theo Ngày - Tháng - Năm

Trang web mô phỏng một tờ lịch bloc truyền thống kết hợp biểu mẫu tra cứu.

### Chức năng

- Tờ lịch hiển thị 4 dòng căn giữa: Năm, Tháng, Ngày (cỡ lớn, in đậm) và Thứ trong tuần.
- Thứ trong tuần được tính tự động từ Ngày/Tháng/Năm bằng `Date.getDay()`.
- Lời chào tự đổi theo giờ của máy tính (`new Date().getHours()`):
  - Trước 12h: "Chào buổi sáng!"
  - Từ 12h đến 17h59: "Chào buổi chiều!"
  - Từ 18h: "Chào buổi tối!"
- Nhập Ngày, Tháng, Năm rồi bấm **In lịch**, tờ lịch cập nhật ngay mà không tải lại trang.
- Báo lỗi khi nhập ngày không tồn tại (ví dụ 31/2).

### Cấu trúc thư mục

```
cse122-2551261019/
└── ex12/
    ├── index.html
    ├── css/
    │   └── style.css
    ├── js/
    │   └── script.js
    └── images/
        └── Nen.gif
```

### Cách chạy

Mở `ex12/index.html` bằng trình duyệt. Không cần cài đặt thêm.

### Bảng thông số thiết kế

| Thành phần | Selector | Màu và kích thước |
| --- | --- | --- |
| Khung chính | `.khung-bai` | Rộng 420px, nền `rgba(255,255,255,0.94)`, bo góc 10px |
| Năm | `.nam` | `#C62828`, 14px |
| Tháng | `.thang` | `#1565C0`, 18px |
| Ngày | `.ngay` | `#C62828`, 52px, in đậm |
| Thứ | `.thu` | `#1565C0`, 18px |
| Lời chào | `.chao` | `#C62828`, 17px, in nghiêng |
| Biểu mẫu | `#form-lich` | Viền `2px solid #1565C0`, bo góc 8px |

### Công nghệ

HTML5, CSS3, JavaScript thuần (không dùng thư viện).
