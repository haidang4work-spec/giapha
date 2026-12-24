# Trang gia phả họ Đào Phúc: cài đặt và nhập dữ liệu

## 1. Đưa trang lên mạng (khoảng 10 phút, miễn phí)

1. Vào https://vercel.com và đăng nhập bằng tài khoản GitHub.
2. **Add New → Project**, chọn repo `giapha`, bấm **Import**. Nếu code còn ở nhánh khác `main` thì gộp vào `main` trước.
3. Bấm **Deploy**. Lần đầu trang sẽ báo chưa có database, đó là bình thường.
4. Trong project vừa tạo: **Storage → Create Database → Supabase** (gói Free, vùng Singapore), nối vào project.
5. **Deployments → Redeploy**.
6. Mở trang web, bấm **Cài database**, rồi đăng ký. Người đăng ký đầu tiên là **admin**, nên hãy đăng ký ngay.

Chi tiết và cách sửa lỗi: [../vi/cai-dat.md](../vi/cai-dat.md). Cho người nhà đăng ký: [../vi/tai-khoan.md](../vi/tai-khoan.md).

## 2. Nhập phả đồ

1. Tải file [`data/gia-pha-ho-dao-phuc.json`](../../data/gia-pha-ho-dao-phuc.json) về máy.
2. Đăng nhập bằng tài khoản admin, mở **Sao lưu & Phục hồi**.
3. Ở mục **Phục hồi dữ liệu**, chọn file vừa tải.

**Chú ý:** phục hồi sẽ **thay toàn bộ** dữ liệu đang có. Chỉ làm lúc mới cài. Sau này hãy sửa trực tiếp trên web.

## 3. Dò lại dữ liệu

- [pha-do-chep-tay.md](pha-do-chep-tay.md): toàn bộ cây dạng chữ để in ra dò.
- [can-xac-nhan.md](can-xac-nhan.md): những điểm cần gia đình quyết định.
