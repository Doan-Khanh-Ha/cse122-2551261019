# Bài tập HTML và CSS - Bài 11: Thư viện ảnh Việt Nam

## Mô tả

Trang thư viện ảnh giới thiệu 6 danh thắng tiêu biểu của Việt Nam (Vịnh Hạ Long, hang Sơn Đoòng, thác Bản Giốc, Fansipan, đồng bằng sông Cửu Long, động Phong Nha). Mỗi ảnh được trình bày bằng thẻ ngữ nghĩa `figure` kèm chú thích `figcaption`, sắp xếp trong lưới CSS `grid`.

Lưới hiển thị 3 cột trên màn hình rộng, tự động rút xuống 2 cột khi bề rộng nhỏ hơn 800px và 1 cột khi nhỏ hơn 500px nhờ media query.

Đây là bài tập giao diện tĩnh, không có JavaScript.

## Minh Họa

![Ảnh minh họa trang](images/page_illustration.jpg)

## Cài đặt

Không cần cài đặt thư viện hay công cụ build. Để chạy HTML thuận tiện và tự động tải lại khi chỉnh sửa:

1. Mở thư mục bài tập bằng Visual Studio Code.
2. Cài đặt extension **Live Server** (tác giả: *Ritwick Dey*) từ mục Extensions (`Ctrl + Shift + X`).

## Cách sử dụng

- **Chạy bằng Live Server (khuyên dùng):** Mở file `index.html`, nhấn **Go Live** ở góc dưới bên phải VS Code hoặc chuột phải vào `index.html` và chọn **Open with Live Server**.
- **Mở trực tiếp:** Mở file `index.html` bằng trình duyệt để xem trang. Kiểu trình bày nằm trong `css/style.css`.

## Tệp chính

- `index.html`: cấu trúc lưới thư viện ảnh và các thẻ `figure` / `figcaption`.
- `css/style.css`: kiểu trình bày thẻ, nền tối và bố cục responsive.
- `images/`: 6 ảnh danh thắng (`1-vinh-ha-long.jpg` đến `6-phong-nha.jpg`).

## Tác giả và liên hệ

Repository: [Doan-Khanh-Ha/cse122-2551261019](https://github.com/Doan-Khanh-Ha/cse122-2551261019)

