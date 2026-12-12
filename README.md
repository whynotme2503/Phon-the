# Huyen Dieu học Phồn

Web ôn thi TOCFL chữ Phồn thể, đi từ Band A lên B rồi C.

## Học theo sách, theo tốc độ của mình

- Không còn lịch theo ngày và không có hạn chót. Nội dung chia theo **Sách → Chương → Bài**; người học tự chọn sách, chương, bài và học theo thứ tự nào cũng được. Trang **Tổng quan** gợi ý bài tiếp theo và nhớ bài mở gần nhất.
- Band A: 來學華語 quyển 1–4 (40 bài). Band B: quyển 5–6 (21 bài). Phần còn lại của bảng từ TOCFL (入門/基礎, 進階/高階, 流利/精通) chia thành các "sách" bảng từ, mỗi phần khoảng 50 từ.
- Mỗi bài sách có: chủ đề, danh sách từ (bấm vào từ để xem giải thích: nghĩa, từ loại, cách dùng, cụm từ hay đi kèm, ví dụ, câu thật trong bài nghe/đọc, phân tích chữ, từ dễ nhầm, mẹo nhớ), các điểm ngữ pháp (công thức, cách dùng, ví dụ có phân tích, lỗi thường gặp, so sánh cấu trúc gần nghĩa), bài nghe và bài đọc của bài đó.
- Web tự chấm và tự đánh dấu hoàn thành như cũ: từ vựng cần nắm 95%, bài nghe và bài đọc cần đúng 80%, luyện tập đơn vị 80%, kiểm tra lại 90%.
- Câu hỏi của quyển 4, 5, 6 và bài đọc Band B có nhãn độ khó: dễ, vừa, khó.

## Mở web

Bật GitHub Pages: **Settings → Pages → Source: Deploy from a branch → Branch: `main`, thư mục `/ (root)` → Save**.
Sau khoảng một phút, web chạy tại `https://whynotme2503.github.io/Phon-the/`.

## Các file

| File | Nội dung | Khi nào sửa |
|---|---|---|
| `days.js` | Bài nghe và bài đọc (tham số "ngày" giờ chỉ dùng nội bộ để xếp bài vào đúng sách/bài) | Khi thêm bài |
| `noidung.js`, `noidung-a.js`, `noidung-a2.js`, `noidung-b.js` | Chủ đề bài, ngữ pháp, giải thích từ trọng tâm, từ dễ nhầm của sách 1–6 (định dạng ghi ở đầu `noidung.js`) |
| `noidung-tv1.js` … `noidung-tv6.js` | Ghi chú gọn (định dạng `TVS`) cho mọi từ còn lại của sách 1–6, mỗi dòng một từ | Khi thêm/sửa giải thích từ |
| `noidung-c.js` | Band C: điểm ngữ pháp văn viết gắn vào phần bảng từ chứa hư từ đó, cùng ghi chú từ | Khi thêm/sửa giải thích Band C |
| `noidung-doc-b.js` | Gắn bài đọc Band B vào từng bài sách 5–6 (trường `ls`) và thêm bài đọc mới cho bài còn thiếu (cờ `nw:1`) | Khi thêm bài đọc Band B |
| `noidung-doc-c.js` | 9 bài đọc Band C do Claude biên soạn (cờ `cl:1`), mỗi đơn vị C1–C9 một bài, nằm ở phần luyện tập tổng hợp | Khi thêm bài đọc Band C | Khi thêm/sửa giải thích |
| `data.js` | Bộ thẻ chữ Phồn, từ riêng Đài Loan, bài nghe đọc Band B và C, đề thi thử Band A | Khi thêm bài |
| `words.js` | 7.517 từ của bảng từ TOCFL kèm nghĩa tiếng Việt, đã chia theo sách/đơn vị. Tạo tự động | Không sửa tay |
| `app.js` | Cách web hoạt động: sách/chương/bài, thẻ nhớ, chấm điểm, giọng đọc | Khi muốn đổi tính năng |
| `style.css` | Màu sắc, cỡ chữ, bố cục | Khi muốn đổi giao diện |
| `index.html` | Khung trang, tên web | Hiếm khi |
| `t2s.js` | Bảng chữ Phồn → Giản, tạo tự động | Không cần sửa |
| `fflate.js` | Thư viện đọc file zip (fflate, giấy phép MIT) | Không cần sửa |
| `config.js` | Địa chỉ máy chủ tài khoản | Sửa một lần sau khi dựng Worker |
| `server/worker.js` | Code máy chủ, dán lên Cloudflare Worker | Khi đổi cách hoạt động của tài khoản |
| `server/schema.sql` | Bảng dữ liệu, chạy một lần trên D1 | Hầu như không |
| `manifest.webmanifest`, `sw.js`, `icons/` | Phần giúp web cài được như app và mở được khi mất mạng | Không cần sửa |

## Thêm bài cho một ngày trong `days.js`

- Bài nghe: `D(ngày, 'tên dạng bài', ['男：…','女：…'], 'câu hỏi', 'đúng|sai|sai');`
- Câu đọc: `R1(ngày, 'tên dạng bài', 'câu văn', 'câu hỏi', 'đúng|sai|sai');`
- Bảng hiệu, thông báo: `SG(ngày, 'nội dung bảng', 'đúng|sai|sai');`

## Thêm nội dung trong `data.js`

Đáp án đúng luôn viết **đầu tiên**, web tự xáo trộn khi hiển thị.

- **Thêm chữ vào bộ thẻ** (`RAW_DECKS`): mỗi cặp gồm chữ Giản rồi chữ Phồn viết liền, các cặp cách nhau một dấu cách. Ví dụ: `爱愛 欢歡`.
- **Thêm từ vựng Đài Loan** (`VOCAB`): mỗi dòng `Đại lục|Đài Loan|nghĩa`.
- **Thêm bài nghe** (`LISTEN`): `{b:"B", l:["男：…","女：…"], qs:[["câu hỏi",["đúng","sai","sai","sai"]]]}`. `b` là band A, B hoặc C.
- **Thêm bài đọc** (`READ`): `{b:"C", t:"tiêu đề", x:"nội dung", qs:[[…]]}`. Muốn bài nằm trong một bài sách cụ thể thì thêm `ls:"b5-2"` (khoá bài). Chỉ thêm vào cuối mảng.
- **Thêm câu điền từ** (`GAPS`): `{b:"B", s:"câu có ＿＿", o:["đúng","sai","sai","sai"]}`.

## Tài khoản và đồng bộ

Mặc định web chỉ lưu tiến độ trên từng máy. Muốn tiến độ đi theo người học giữa điện thoại và máy tính thì dựng một máy chủ nhỏ trên Cloudflare, miễn phí, làm một lần: xem `server/HUONG-DAN.md`.

Dựng xong thì có hai vai:

- **Giáo viên** vào `#quan-tri`, nhập `ADMIN_KEY`, cấp mã cho học viên và xem số tài khoản, lượt truy cập, ai học đến đâu. Web không cho tự mở tài khoản, mã chỉ do giáo viên cấp.
- **Học viên** vào mục Tài khoản, nhập mã và mật khẩu được cấp. Mỗi tài khoản giữ một bản tiến độ riêng trên máy, nên hai người dùng chung một máy không lẫn nhau.

Mật khẩu được băm PBKDF2-SHA256 trước khi lưu, nên quên là phải cấp lại chứ không xem lại được. Sai mật khẩu 20 lần trong một giờ thì mã đó bị khoá tạm.

Tài khoản chỉ dùng để lưu tiến độ, không khoá nội dung: web tĩnh thì bài học nằm trong file mà trình duyệt phải tải về, ai cũng đọc được.

## File nghe của sách

Các bài nghe có nhãn "giọng thật" dùng file nghe của bộ sách 來學華語: bài khoá quyển 1 đến 6, cùng phần nghe hiểu của sách bài tập quyển 2, 3 và 4. Tổng cộng 111 track. Kho này không chứa các file đó. Mỗi thiết bị nạp một lần ở trang Tổng quan, mục File nghe của sách: chọn file zip gọn (111 track, đã cắt bớt phần đọc lại và nén nhẹ, khoảng 71 MB), hoặc chính các file zip gốc của sách. File được giữ trong trình duyệt của thiết bị đó, không gửi đi đâu.

Tên file trong gói gọn chính là mã track (`B5-L03-T.mp3`, `W4-L07-6.mp3`); tên gốc của sách (`B5-L03-1-Text.mp3`, `B4-L07-6-workbook Part IV.mp3`) cũng được nhận. File nào không khớp mã nào thì web bỏ qua.

Trong `days.js`, một bài dùng file nghe của sách viết bằng `BK(ngày, 'tên', 'khoá track', 'tên hiện trên trình phát', giây bắt đầu, giây kết thúc, [[câu hỏi, 'đúng|sai|sai']], 1 nếu câu hỏi có sẵn trong file nghe)`.

## Cài như app

- **Android, máy tính (Chrome, Edge):** mở web, bấm nút **Cài app vào máy** ở thanh bên, hoặc vào menu trình duyệt chọn *Cài đặt ứng dụng*.
- **iPhone, iPad (Safari):** mở web, bấm nút Chia sẻ, chọn *Thêm vào Màn hình chính*.

App tự lấy bản mới mỗi khi mở lúc có mạng. Mất mạng thì dùng bản đã lưu lần trước.

## Lưu ý

- Tiến độ học lưu riêng trên từng thiết bị. Dùng mục **Sao lưu tiến độ** ở trang Tổng quan để tải file sao lưu và nhập sang máy khác.
- Giọng đọc dùng giọng tiếng Trung có sẵn của trình duyệt. Chrome và Edge trên máy tính cho kết quả tốt nhất.
- Đề thi thử và các bài nghe đọc do Claude soạn theo khung đề chính thức, không phải đề của Ủy ban TOCFL.

## Nguồn dữ liệu

- Bảng từ TOCFL bản 2023 của Ủy ban TOCFL (華測會), lấy qua kho [ivankra/tocfl](https://github.com/ivankra/tocfl).
- Nghĩa tiếng Việt từ [CVDICT](https://github.com/ph0ngp/CVDICT) của Phong Phan, giấy phép [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Nghĩa được chọn tự động và rút gọn; phần dữ liệu này trong `words.js` cũng theo giấy phép CC BY-SA 4.0.
- Band A đi theo bộ sách 來學華語 quyển 1 đến 4, Band B theo quyển 5 và 6 (Ủy ban Sự vụ Cộng đồng người Hoa hải ngoại). Web không chép lại bài khoá và không chứa file nghe của sách. Quyển 5 và 6 không có sách bài tập tiếng Việt nên phần bài tập đọc của Band B do Claude soạn mới theo khung đề TOCFL.

## Rollback

Trước lần nâng cấp 12/12/2026 (Sách → Chương → Bài), bản chạy thật được lưu ở tag và nhánh
`backup-pre-v2-2026-12-12` (commit `98a2494`). Worker và D1 không đổi trong lần nâng cấp này, nên quay lại chỉ cần đưa mã web về bản đó:

```
git revert --no-edit <commit-nâng-cấp>      # an toàn, giữ lịch sử
git push origin main
```

Hoặc, nếu cần khẩn cấp: `git checkout main && git reset --hard backup-pre-v2-2026-12-12 && git push --force-with-lease origin main`.
Tiến độ học viên lưu ở D1 và trình duyệt, định dạng không đổi nên cả hai chiều đều đọc được.
