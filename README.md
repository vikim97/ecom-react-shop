# Ecom React Shop

Web app bán hàng mẫu viết bằng **React 18 + Vite + React Router**, dùng để support tự dựng một AUT, gắn snippet Katalon TrueTest và tái hiện các lỗi khách hay gặp. Không có backend: giỏ hàng, login và đơn hàng lưu trong `localStorage`.

## Chạy ở máy

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # build ra thư mục dist/
```

## Cấu trúc

```
index.html               # snippet TrueTest nằm ở đây
src/
  main.jsx, App.jsx      # router + providers
  components/            # Header, Footer, ProductCard, RequireAuth, ShadowCounter
  pages/                 # Home, ProductDetail, Cart, Checkout, Login, Account, Lab, Receipt
  context/               # CartContext, AuthContext
  data/products.js       # sản phẩm + tài khoản demo
public/images/           # ảnh sản phẩm (SVG, không cần mạng ngoài)
  lib/truetest.js        # TrueTest.setSessionAttributes (có retry)
public/
  help-widget.html       # trang trong iframe ở /lab
  lab/csp-*.html         # 2 trang tĩnh để thử CSP
```

## Trang và tình huống TrueTest

| Route | Tình huống |
|---|---|
| `/` | Search, lọc `<select>`, sort, Add to cart. Element có `data-testid` |
| `/product/:id` | Dropdown size, radio, number, checkbox |
| `/cart` | Mỗi dòng theo sản phẩm + size/màu/gói quà, tăng/giảm số lượng, promo `SAVE10` (đúng/sai) |
| `/checkout` | Form có validate. Thẻ dùng `autocomplete="cc-*"` (bị redact). "Internal note" có class `katalon-excluded`. Đặt hàng xong mở receipt dạng **popup** |
| `/login` | `admin@sandbox.test` / `admin123`, `viewer@sandbox.test` / `viewer123`. Role gửi làm session attribute `userRole` |
| `/account/*` | Route phía client (SPA). Date picker điền giá trị bằng code, autocomplete tự viết, upload file, bảng 300 dòng |
| `/lab` | Popup, new tab, iframe, drag and drop, hover menu, modal Esc, ID động, Shadow DOM, download, session dài, `session_name` |
| `/lab/csp-blocked.html`, `/lab/csp-ok.html` | CSP chặn và CSP cho phép agent |

## Deploy lên Vercel (miễn phí)

1. vercel.com → Add New → Project → Import repo này. Vercel tự nhận Vite (build `npm run build`, output `dist`).
2. `vercel.json` đã có rewrite để F5 ở `/cart`, `/account/orders`… không bị 404.

Netlify / Cloudflare Pages cũng được: build `npm run build`, publish `dist`, thêm rewrite SPA về `/index.html`.

## Cấu hình TrueTest

1. True Platform → `Account Settings > System > Configurations > Application Under Test > + Create AUT`, tick **Enable for TrueTest**.
2. Thêm **Data Tracking Environment** và **Test Execution Environment** với URL Vercel.
3. Lấy client code `KA-…` trên AUT detail, rồi:
   ```bash
   npm run set-client-code -- KA-1234567-01
   git commit -am "Set TrueTest client code" && git push
   ```
4. Gán license TrueTest và associate AUT vào project có repo Git.
5. Mở site → DevTools → Network → lọc `KA-` → click vài chỗ. Thấy `POST kip.katalon.com/v1/KA-…` trả 200 là agent chạy.
6. Duyệt vài hành trình, đóng tab, vào `Monitoring > Journey Maps` → Generate.

## Bài tập gợi ý

- **Domain sai:** đổi URL Data Tracking Environment sang host khác, xem `/config` trả 403.
- **CSP:** so sánh Network tab ở 2 trang `/lab/csp-*.html`.
- **Privacy:** gõ vào "Internal note", xem raw event: bước vẫn có, giá trị trống.
- **Session attribute:** login admin và viewer ở 2 session, sinh map với filter `userRole = 'admin'`.
- **Popup / new tab:** bật/tắt *Link related tabs* rồi so kết quả.
- **SPA:** chuyển tab ở `/account`, xem TrueTest đặt tên page thế nào và Page Exclusions có áp lại không.
- **Session dài:** bấm "Click me" ở `/lab` vượt max steps.

Chỉ dùng dữ liệu giả. Không có thanh toán thật.
