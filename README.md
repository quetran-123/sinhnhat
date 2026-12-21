# Thiệp Chúc Mừng Sinh Nhật — Trần Ngọc Diệp (v25.0) 🎂

Trang web chúc mừng sinh nhật tương tác dành cho **Trần Ngọc Diệp** (tuổi 25), ký tên **Gỏi**, được xây dựng bằng **C# (.NET 8 Web API)** và **ReactJS (Vite)**.

## Tính năng nổi bật
1. **Màn hình báo lỗi giả (`System.BirthdayException`)**: Chọc nhẹ kiểu Visual Studio / C#; bấm **Bỏ qua** sẽ hiện thông báo vui, bấm **Fix Bug & Cập nhật v25.0** sẽ bật nhạc sinh nhật + pháo hoa.
2. **Phong bì 3D tương tác**: Chạm vào phong bì có con dấu `25` để mở thiệp từ **Gỏi**.
3. **Bánh kem thổi nến**: Bấm từng ngọn nến (hoặc bấm "Thổi tất cả nến") để thổi tắt nến, có hiệu ứng khói + pháo hoa.
4. **Nhạc sinh nhật tích hợp**: Phát giai điệu *Happy Birthday* nhẹ nhàng (Web Audio API, không cần file ngoài, có nút Bật/Tắt nhạc).
5. **Ô gửi điều ước tuổi 25**: Kết nối trực tiếp với Backend C# (`POST /api/wishes`, lưu tại `backend/data/wishes.json`), đồng thời có chế độ dự phòng tự lưu cục bộ nếu backend đang ngủ.

---

## Cách chạy trên máy (Local)

### 1. Chạy Backend C# (.NET 8)
```powershell
cd backend
dotnet run
```
Backend chạy tại `http://localhost:5000`.

### 2. Chạy Frontend ReactJS
Mở một cửa sổ terminal mới:
```powershell
cd frontend
npm install
npm run dev
```
Mở trình duyệt tại `http://localhost:5173`.

---

## Cách đưa lên mạng miễn phí để gửi link (bấm là mở thiệp ngay!)

### Bước 1: Đưa code lên GitHub
Tạo 1 repository trên GitHub rồi đẩy thư mục `Sinhnhat` lên.

### Bước 2: Deploy Backend C# lên Render (Miễn phí)
1. Vào [render.com](https://render.com) -> **New +** -> **Web Service** -> chọn repo GitHub.
2. **Root Directory**: `backend`
3. **Runtime**: `Docker` (đã có sẵn `backend/Dockerfile`).
4. Chọn gói **Free** -> bấm **Create Web Service**.
5. Copy đường link backend Render cấp (ví dụ: `https://birthday-api-xxxx.onrender.com`).

### Bước 3: Deploy Frontend ReactJS lên Vercel (Miễn phí)
1. Vào [vercel.com](https://vercel.com) -> **Add New Project** -> chọn repo GitHub.
2. **Root Directory**: `frontend`
3. Trong mục **Environment Variables**, thêm:
   - Key: `VITE_API_BASE_URL`
   - Value: đường link backend Render ở Bước 2 (ví dụ: `https://birthday-api-xxxx.onrender.com`)
4. Bấm **Deploy**.
5. Xong! Vercel sẽ cấp đường link đẹp dạng `https://chuc-mung-sinh-nhat-diep.vercel.app` — chỉ cần gửi link này cho anh Diệp bấm vào là mở thiệp ngay lập tức!
