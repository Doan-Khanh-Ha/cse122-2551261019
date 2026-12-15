# Bài 13 — Đồng hồ số điện tử thời gian thực (`setInterval`)

## Description

Ứng dụng đồng hồ điện tử LED 7 thanh hiển thị thời gian thực theo định dạng `hh:mm:ss`:
- Tách chữ số hàng chục (`Math.floor(n / 10)`) và hàng đơn vị (`n % 10`) để ánh xạ sang bộ ảnh số `00.gif` → `09.gif`, ngăn cách bởi 2 dấu hai chấm nhấp nháy `haicham.gif`.
- Cập nhật tự động mỗi giây bằng `setInterval(updateClock, 1000)` kết hợp hiển thị lời chào theo giờ hệ thống (*Chào buổi sáng!*, *Chào buổi chiều!*, *Chào buổi tối!*).

## Structure

```text
ex13/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── images/
│   ├── 00.gif ... 09.gif
│   └── haicham.gif
└── README.md
```

## Usage

Mở `ex13/index.html` trên trình duyệt hoặc chạy qua VS Code Live Server để xem đồng hồ LED chạy theo thời gian thực.

## Author

- **Name:** [Doan-Khanh-Ha/cse122-2551261019](https://github.com/Doan-Khanh-Ha/cse122-2551261019)
