# Roster F&B

Bản chạy thử (MVP) ứng dụng quản lý nhân sự cho nhà hàng F&B: xếp roster, heatmap nhân sự, sơ đồ chỗ ngồi, giao target doanh thu theo bàn/khu vực/nhân viên, nhập doanh thu theo ca, giờ công và quỹ lương, dashboard P&L lao động (labor cost %, SPLH, upsell).

## Chạy thử

Ứng dụng là **một file HTML duy nhất**, không cần cài đặt hay build:

- Mở `index.html` bằng trình duyệt (Chrome, Edge, Safari, Firefox), hoặc
- Bật GitHub Pages cho repo (Settings → Pages → nhánh `main`, thư mục `/`).

Dữ liệu mẫu được tạo tự động (outlet 27 nhân viên, 4 khu vực, doanh thu 60 ngày). Mọi thay đổi được lưu trong `localStorage` của trình duyệt; trang **Thiết lập outlet** có nút khôi phục dữ liệu mẫu.

## Các màn hình

| Màn hình | Nội dung |
|---|---|
| Tổng quan | 6 KPI, doanh thu & labor cost % theo ngày, heatmap tuần, hiệu suất khu vực, bảng xếp hạng nhân viên, mục "Cần hành động" |
| Roster | Ngày / tuần / tháng, kéo thả ca, gợi ý tự động, cảnh báo OT & nghỉ giữa ca, ngân sách lương, duyệt nghỉ/đổi ca |
| Heatmap nhân sự | Số người có mặt so với nhu cầu theo khung 30/60 phút trong giờ mở cửa |
| Sơ đồ chỗ ngồi | Thêm bớt khu vực, loại bàn, số chỗ; xem phân công, doanh thu, % target theo ca sáng / chiều / tối |
| Target & phân công | Phân bổ target tháng → tuần → ngày → khu vực → bàn → nhân viên; giao bàn theo ca |
| Nhập doanh thu | Nhập tay theo ca, đối chiếu tổng két, chốt ca |
| Giờ công & lương | Import file chấm công (CSV), lương PT theo giờ, FT theo ngày, OT |
| Nhân sự, Thiết lập outlet, Góc nhân viên | Hồ sơ, giờ hoạt động theo thứ, mẫu ca, chức danh, màn hình nhân viên trên điện thoại |

## Tài liệu

- [`docs/prompt-thiet-ke.md`](docs/prompt-thiet-ke.md): prompt thiết kế đầy đủ dùng để dựng ứng dụng.

## Giới hạn của bản MVP

- Chưa có backend: dữ liệu chỉ nằm trên từng trình duyệt, chưa đồng bộ giữa các máy.
- Chưa có PWA (cài như app, thông báo đẩy): cần thêm manifest và service worker khi triển khai lên server.
