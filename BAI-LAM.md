# IN4203 - Kiểm tra thực hành - Đề số 01

- Họ và tên: Lê Thị Thùy Trang
- MSSV: 0024419419
- Lớp: IN4203

## Phần 1. Chức năng đã làm

Ghi "xong", "một phần" hoặc "chưa làm".

| TT | Chức năng | Kết quả |
|---|---|---|
| 1 | Mở ứng dụng | xong |
| 2 | Thẻ homestay | xong |
| 3 | Danh sách | xong |
| 4 | Tìm kiếm | xong |
| 5 | Chi tiết | xong |
| 6 | Đặt phòng | xong |
| 7 | Xác nhận | xong |
| 8 | Cử chỉ | xong |

## Phần 2. Ý tưởng của em

### 1. Tính tổng tiền phòng theo số đêm và ăn sáng
- **Giúp ai, trong việc gì:** Giúp khách đặt homestay chủ động chọn số đêm ở và biết ngay tổng chi phí tạm tính (gồm tiền phòng và phụ phí ăn sáng `+50.000 đ / đêm` nếu chọn) trước khi xác nhận đặt phòng.
- **Dùng kiến thức của bài nào:**
  - Bài 2, 3: Bố cục `View`, `Text`, `Pressable`, `StyleSheet`.
  - Bài 5: Quản lý trạng thái bằng `useState` (`nights`).
  - Bài 8: Kết hợp dữ liệu form và công tắc `Switch`.
  - Bài 9: Hiển thị số đêm và tổng tiền trong `Modal` xác nhận.
- **Cách dùng thử:**
  1. Ở tab **Khám phá**, chạm vào một homestay bất kỳ rồi bấm **Đặt phòng**.
  2. Bấm nút **`−`** / **`+`** để thay đổi số đêm (1–30 đêm) và bật/tắt công tắc **Có ăn sáng** (`+50.000 đ / đêm`).
  3. Quan sát khung **Tạm tính** tự động cập nhật tiền phòng, tiền ăn sáng và **Tổng tiền**.
  4. Nhập họ tên, số điện thoại hợp lệ rồi bấm **Xác nhận đặt phòng** để kiểm tra lại thông tin và tổng tiền trong `Modal`.

### 2. Chức năng bổ sung khác
- **Thanh điều hướng dưới (Khám phá & Yêu thích):** Chuyển nhanh giữa danh sách tất cả homestay (**Khám phá**) và danh sách các homestay đã nhấn giữ yêu thích (**Yêu thích**). Khi hoàn tất đặt phòng, ứng dụng tự quay về tab **Khám phá**.
- **Vuốt ngang để xoá homestay:** Trên tab **Khám phá**, vuốt ngang thẻ homestay (trái hoặc phải) bằng `PanResponder` và `Animated` để xoá khỏi danh sách (và gỡ khỏi mục **Yêu thích** nếu đang được đánh dấu).
