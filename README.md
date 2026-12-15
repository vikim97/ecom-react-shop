# Sandbox Shop: app mẫu để tự test TrueTest

App shop nhỏ viết bằng HTML/JS thuần: không cần `npm`, không cần build, không có backend (giỏ hàng, login và đơn hàng đều lưu trong `localStorage`). Mục đích là để support tự dựng một AUT, gắn snippet TrueTest và tái hiện các lỗi khách hay gặp.

## Có gì bên trong

| Trang | Tình huống TrueTest |
|---|---|
| `index.html` Shop | Search, lọc theo `<select>`, sort, Add to cart. Phần lớn element có `data-testid` (để thử *Support priority get attributes for smart locator*) |
| `product.html` | Dropdown size, radio, number, checkbox |
| `cart.html` | Tăng/giảm số lượng, promo code `SAVE10` (đúng/sai), sang checkout |
| `checkout.html` | Form có validate. Thẻ dùng `autocomplete="cc-*"` (bị redact tự động). Field "Internal note" có class `katalon-excluded`. Date input. Sau khi đặt hàng có nút mở **popup** receipt |
| `login.html` | Login giả: `admin@sandbox.test` / `admin123` hoặc `viewer@sandbox.test` / `viewer123`. Role được gửi làm session attribute `userRole` |
| `account.html` | **SPA**: tab đổi hash, không reload. Date picker điền giá trị bằng code (*Programmatic Input Capture*). Autocomplete tự viết bằng `<li>` (*Custom Click*). Upload file. Bảng 300 dòng (*Smart Text exclusions*, hiệu năng) |
| `lab.html` | Popup, new tab (*Link related tabs*), iframe cùng origin, drag and drop, hover menu, modal đóng bằng Esc, ID động, Shadow DOM, download CSV, session dài (*Include Sessions With Length*), đặt `session_name` |
| `lab/csp-blocked.html` | CSP không cho `*.katalon.com`, nên agent bị chặn (`(blocked:csp)`) |
| `lab/csp-ok.html` | CSP đúng 3 directive trong docs, nên agent chạy |

## Deploy lên Vercel (miễn phí)

1. Tạo repo GitHub mới (ví dụ `truetest-sandbox`) và copy toàn bộ thư mục này vào.
2. Vào vercel.com → Add New → Project → Import repo đó → Deploy. Không cần chọn framework (chọn "Other").
3. Bạn sẽ có URL dạng `https://truetest-sandbox-xxx.vercel.app`.

Hoặc deploy thẳng từ máy, không cần GitHub: `npx vercel` trong thư mục này rồi làm theo hướng dẫn.

Các nền tảng khác cũng chạy được vì đây chỉ là file tĩnh: Netlify (kéo thả thư mục), Cloudflare Pages, GitHub Pages.

## Cấu hình TrueTest

1. True Platform → `Account Settings > System > Configurations > Application Under Test > + Create AUT`, tick **Enable for TrueTest**.
2. Thêm **Data Tracking Environment** với URL Vercel ở trên. Thêm **Test Execution Environment** cùng URL, login method để No Authentication trước.
3. Copy client code `KA-…` trên AUT detail, rồi chạy:
   ```bash
   ./set-client-code.sh KA-1234567-01
   ```
   Commit và push. Vercel tự deploy lại.
4. Gán license (`Account > License Management > TrueTest`) và associate AUT vào project có repo Git.
5. Mở site → DevTools → Network → lọc `KA-` → click vài chỗ. Thấy `POST kip.katalon.com/v1/KA-…` trả 200 là agent chạy.
6. Duyệt vài hành trình (login → mua hàng → checkout, vào lab), đóng tab, rồi vào `Monitoring > Journey Maps` → Generate.

## Gợi ý bài tập

- **Domain sai:** đổi URL của Data Tracking Environment thành một host khác, xem `/config` trả 403.
- **CSP:** mở `lab/csp-blocked.html` và `lab/csp-ok.html`, so sánh Network tab.
- **Privacy:** gõ vào "Internal note", rồi xem raw event của session: bước vẫn có nhưng giá trị trống.
- **Session attribute:** login bằng admin và viewer ở hai session, rồi sinh map với filter `userRole = 'admin'`.
- **Popup và new tab:** bật/tắt *Link related tabs* rồi ghi session mới, so kết quả.
- **Session dài:** bấm "Click me" vượt max steps của AUT, xem session có vào map không.
- **Login script:** đổi Test Execution Environment sang login method "Others", viết login script dùng tài khoản demo.

App chỉ để test: không có thanh toán thật, không lưu dữ liệu ra ngoài trình duyệt. Chỉ nhập dữ liệu giả.
