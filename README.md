# Pixel & Harmony

Website về âm nhạc và game: nghe soundtrack, xem review game và chơi minigame đoán thể loại nhạc.
Giao diện tối (dark mode) với màu neon cyan, tím và hồng, phong cách retro pixel.

## Cách chạy
1. Giải nén file zip.
2. Mở file `index.html` bằng trình duyệt (Chrome, Edge, Firefox).
3. Không cần cài đặt hay kết nối cơ sở dữ liệu. Cần internet để tải font chữ Google Fonts; nếu mất mạng, trang dùng font dự phòng.

Lưu ý: trình duyệt chỉ phát âm thanh sau khi người dùng bấm, nên hãy bấm nút ▶ ở phần đầu trang.

## Cấu trúc thư mục
```
pixel-harmony/
├── index.html          Trang chủ (cấu trúc nội dung)
├── css/
│   └── style.css       Toàn bộ giao diện, responsive
├── js/
│   └── main.js         Trình phát nhạc, thư viện, quiz, hiệu ứng
├── assets/
│   └── img/            Logo Spotify, YouTube, Steam, Discord
└── README.md
```

## Chức năng
- **Mini Audio Player:** chọn bản nhạc nền, bật/tắt, chỉnh âm lượng, bật/tắt âm click.
- **Thư viện soundtrack:** 5 bản nhạc thuộc các thể loại RPG, Boss Fight, FPS, Chill; lọc theo thể loại và nghe thử.
- **Góc game thủ:** thẻ giới thiệu game kèm điểm Gameplay/Đồ họa/Âm thanh, trạng thái chơi giả lập, gợi ý "Nghe kèm".
- **Minigame:** nghe giai điệu 5 giây rồi đoán thể loại; có tính điểm và lưu điểm cao nhất bằng localStorage.
- **Công nghệ và liên kết:** badge công nghệ, liên kết tới Spotify, YouTube, Steam, Discord và Lofi Radio.

## Công nghệ sử dụng
- HTML5, CSS3 (Grid, Flexbox, biến CSS, media query)
- JavaScript ES6 (thao tác DOM, Web Audio API, localStorage)
- Google Fonts: Be Vietnam Pro, Press Start 2P

## Ghi chú kỹ thuật
- Toàn bộ nhạc và âm click do Web Audio API tự tổng hợp bằng sóng vuông, tam giác, răng cưa và sin, nên không có file âm thanh và không vướng bản quyền.
- Tên file ảnh viết thường, không dấu, không khoảng trắng.
- Có hỗ trợ điều hướng bằng bàn phím và tùy chọn giảm chuyển động (`prefers-reduced-motion`).
- Hai nút GitHub và Demo live ở phần Công nghệ có thể gắn link riêng khi nộp.
