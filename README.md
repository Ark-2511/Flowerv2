# Hoa Flower — website tiệm hoa (bản tiếng Anh)

## Chạy web trên máy (lần đầu)

1. Cài **Node.js** bản LTS tại https://nodejs.org (bấm Next đến hết).
2. Mở thư mục `Flower`, bấm vào thanh địa chỉ của File Explorer, gõ `cmd` rồi Enter.
3. Gõ lệnh dưới đây rồi Enter (chờ 1–2 phút, chỉ cần làm 1 lần):

   ```
   npm install
   ```

4. Chạy web:

   ```
   npm run dev
   ```

   Mở địa chỉ hiện ra (thường là http://localhost:5173) trên trình duyệt.
   Sửa file nào thì web tự cập nhật. Tắt web: bấm `Ctrl + C` trong cửa sổ cmd.

Những lần sau chỉ cần làm bước 2 và 4.

## Ảnh bó hoa

Bỏ ảnh PNG (nền trong suốt) vào thư mục `images`, đúng tên file:

`suong-mai.png`, `nang-ha.png`, `tim-chieu.png`, `do-tham.png`, `tinh-khoi.png`,
`hong-nhung.png`, `cam-dao.png`, `lua-trang.png`, `khai-van.png`, `may-hong.png`

Bó nào chưa có ảnh thì web tự hiện hình vẽ tạm.

## Sửa nội dung

Mọi chữ, giá, số điện thoại, số Zalo nằm trong `src/data.js`.
Giá ghi theo nghìn đồng (450 = 450.000đ).

## Các trang

| Địa chỉ | Trang |
|---|---|
| `#/` | Trang chủ (giá treo hoa) |
| `#/bo-suu-tap` | Bộ sưu tập theo dịp |
| `#/tat-ca-mau` | Tất cả mẫu |
| `#/mau/suong-mai` | Chi tiết một bó |

Khung đặt hoa mở ra từ nút "Đặt hoa" / "Đặt bó này".
Khi khách bấm "Gửi đơn qua Zalo": web copy sẵn nội dung đơn và mở Zalo của tiệm, khách dán vào để gửi.

## Thư viện dùng

- **GSAP**: chuyển động (hoa đung đưa, cánh hoa rơi, chữ chạy, các bó trượt khi chọn).
- **Lenis**: cuộn trang mượt.
- **React Bits**: chưa dùng. Khi muốn thêm hiệu ứng có sẵn của React Bits, chạy lệnh cài của từng hiệu ứng trên reactbits.dev.

## Đưa web lên mạng

Chạy `npm run build` → thư mục `dist` là bản web hoàn chỉnh, tải lên Vercel / Netlify.
