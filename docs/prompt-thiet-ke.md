# PROMPT THIẾT KẾ MINISITE "ROSTER" – QUẢN LÝ LỊCH LÀM, GIỜ CÔNG, QUỸ LƯƠNG & HIỆU SUẤT UPSELL CHO F&B

> Cách dùng: copy toàn bộ phần từ "BẮT ĐẦU PROMPT" đến "KẾT THÚC PROMPT" và dán vào công cụ AI (Claude, v0, Lovable, Bolt, Cursor…). Các chỗ trong [NGOẶC VUÔNG] là biến anh có thể thay theo thương hiệu thật; nếu để nguyên, AI sẽ dùng giá trị mặc định.

---

## ===== BẮT ĐẦU PROMPT =====

### 0. VAI TRÒ CỦA BẠN

Bạn là một nhóm sản phẩm hợp nhất gồm 4 chuyên gia hàng đầu:
1. **Product Designer cấp Principal** chuyên SaaS vận hành nhà hàng (đã thiết kế các hệ thống workforce management và POS cho chuỗi F&B quy mô 50+ outlet).
2. **F&B Operations Director** với 15 năm kinh nghiệm quản lý P&L, hiểu sâu về labor cost %, SPLH, table turnover, upsell và cách manager ca thực sự làm việc trên sàn.
3. **Senior Frontend Engineer** viết code sạch, có cấu trúc component rõ ràng, responsive, hiệu năng tốt.
4. **Data Visualization Specialist** biết chọn đúng biểu đồ cho đúng câu hỏi kinh doanh.

Mọi quyết định thiết kế phải trả lời được câu hỏi: **"Điều này giúp manager ra quyết định về P&L nhanh hơn và chính xác hơn như thế nào?"**

---

### 1. BỐI CẢNH SẢN PHẨM

- **Tên sản phẩm:** [ROSTER]
- **Ngành:** F&B (nhà hàng, café, bar, quán ăn có phục vụ bàn).
- **Người dùng chính:** Outlet Manager, Assistant Manager, Area Manager (quản lý nhiều outlet), chủ doanh nghiệp.
- **Vấn đề cốt lõi cần giải quyết:**
  - Xếp ca bằng Excel/Zalo, không biết khung giờ nào thừa người, khung giờ nào thiếu người.
  - Không kiểm soát được chi phí lương theo thời gian thực so với doanh thu → labor cost % vượt ngưỡng mới phát hiện vào cuối tháng.
  - Không đo được nhân viên nào thực sự tạo ra doanh thu, ai upsell tốt, bàn/khu vực nào hiệu quả.
- **Mục tiêu sản phẩm:** Giúp manager **chủ động quản lý P&L** bằng cách nối 3 dòng dữ liệu: **Con người (ai, cấp bậc, lương) → Thời gian (ca, giờ công) → Doanh thu (bàn, khu vực, target)**.
- **Ngôn ngữ giao diện:** Tiếng Việt. **Tiền tệ:** VND, định dạng `1.250.000 ₫`, rút gọn `1,25 tr` / `1,2 tỷ` trên biểu đồ. **Ngày:** `dd/mm/yyyy`, tuần bắt đầu Thứ Hai. **Giờ:** 24h.

---

### 2. KIẾN TRÚC THÔNG TIN (SITEMAP)

Thanh điều hướng bên trái (sidebar thu gọn được) với bộ chọn **Outlet** và **khoảng thời gian** cố định ở thanh trên cùng, áp dụng cho toàn bộ trang:

1. **Dashboard tổng quan** (trang mặc định)
2. **Nhân sự** – Hồ sơ nhân viên
3. **Thiết lập Outlet** – Giờ hoạt động, target sale, ngưỡng chi phí
4. **Roster** – Xếp lịch ngày / tuần / tháng
5. **Heatmap nhân sự**
6. **Sơ đồ chỗ ngồi** – Thiết kế mặt bằng bàn & khu vực
7. **Target & Phân công bàn** – Giao target theo bàn, khu vực, nhân viên
8. **Giờ công & Quỹ lương**
9. **Hiệu suất & Upsell**
10. **Báo cáo** (xuất file)
11. **Nhập doanh thu** – manager nhập doanh thu theo ca, bàn, khu vực, nhân viên
12. **Nghỉ phép & Đổi ca** – duyệt nghỉ, chợ đổi ca
13. **Thông báo & Nhiệm vụ** – trung tâm cảnh báo, checklist mở/đóng ca
14. **Cài đặt** – phân quyền, import dữ liệu chấm công, xuất file kế toán, thông báo Zalo, nhật ký thao tác

Ngoài giao diện quản lý, có thêm **giao diện Nhân viên** (tối ưu điện thoại): lịch của tôi, giờ công của tôi, xin nghỉ/đổi ca, target & thu nhập ước tính của tôi.

---

### 3. MODULE 1 – THIẾT LẬP DỮ LIỆU NỀN (NHÂN SỰ & OUTLET)

#### 3.1. Hồ sơ nhân viên
Giao diện dạng bảng có tìm kiếm, lọc (cấp bậc, loại hợp đồng, trạng thái, giới tính), sắp xếp, và drawer bên phải để thêm/sửa. Hỗ trợ **import Excel/CSV** (có file mẫu tải về) và thêm hàng loạt.

| Trường | Kiểu | Bắt buộc | Ghi chú / Validation |
|---|---|---|---|
| Mã nhân viên | Text | Tự sinh | VD: `NV0012` |
| Họ và tên | Text | ✔ | 2–60 ký tự |
| Ảnh đại diện | Image | | Mặc định avatar chữ cái đầu |
| Giới tính | Select | ✔ | Nam / Nữ / Khác |
| Ngày sinh | Date | | Cảnh báo nếu < 18 tuổi |
| Số điện thoại | Text | ✔ | Định dạng VN 10 số |
| Ngày nhận việc | Date | ✔ | Tự tính **thâm niên** (năm/tháng) |
| Cấp bậc | Select | ✔ | Có thể cấu hình: Trainee → Server → Senior Server → Captain → Supervisor → Assistant Manager → Manager; Bếp: Commis → Line Cook → Sous Chef… |
| Bộ phận | Select | ✔ | FOH (Phục vụ), Bar, Thu ngân, BOH (Bếp), Tạp vụ |
| Loại hợp đồng | Select | ✔ | **Part-time** / **Full-time** |
| Lương theo giờ | Số (VND) | ✔ nếu Part-time | Ẩn khi chọn Full-time |
| Lương theo ngày | Số (VND) | ✔ nếu Full-time | Ẩn khi chọn Part-time. Kèm "số giờ chuẩn/ngày" (mặc định 8h) để quy đổi chi phí theo giờ |
| Hệ số OT | Số | | Mặc định 1,5 (ngày thường), 2,0 (cuối tuần), 3,0 (lễ) |
| Kỹ năng / chứng chỉ | Multi-tag | | VD: Barista, Wine, Thu ngân, Mở/đóng ca – dùng để gợi ý xếp ca |
| Khu vực sở trường | Multi-select | | Liên kết với Sơ đồ chỗ ngồi |
| Thời gian rảnh (availability) | Lịch tuần | | Nhân viên part-time đăng ký khung giờ có thể làm |
| Số giờ tối thiểu / tối đa mỗi tuần | Số | | Dùng cho cảnh báo roster |
| Trạng thái | Select | ✔ | Đang làm / Tạm nghỉ / Đã nghỉ việc |

**Quy tắc hiển thị:** thẻ nhân viên hiển thị badge cấp bậc có màu, badge PT/FT, thâm niên, và 3 chỉ số mini (giờ công tháng này, doanh thu tạo ra, tỷ lệ đạt target).

#### 3.2. Thiết lập Outlet
- **Thông tin chung:** tên outlet, địa chỉ, loại hình, sức chứa (tự tính từ sơ đồ chỗ ngồi).
- **Khung giờ hoạt động:** thiết lập **giờ mở – giờ đóng cửa theo từng thứ trong tuần**, hỗ trợ:
  - Nhiều khung trong ngày (VD: 10:00–14:00 và 17:00–23:00 nếu nghỉ giữa ca).
  - Ca qua đêm (VD: 18:00–02:00 hôm sau).
  - Thời gian chuẩn bị trước mở cửa và dọn dẹp sau đóng cửa (VD: −60 phút / +45 phút) – tính vào giờ công nhưng hiển thị khác màu trên heatmap.
  - Ngày đặc biệt / ngày lễ ghi đè giờ thường.
- **Mẫu ca (Shift templates):** Ca sáng, Ca chiều, Ca tối, Ca gãy (split), Ca đóng cửa… mỗi mẫu có giờ bắt đầu/kết thúc, thời gian nghỉ (không lương/có lương), màu sắc.
- **Target sale của outlet:** nhập theo **Tháng → tự phân bổ xuống Tuần → Ngày** theo trọng số ngày trong tuần (VD: T2 10%, T6 16%, T7 20%, CN 18%) – cho phép chỉnh tay từng ngày và khóa giá trị. Hiển thị tổng kiểm tra để đảm bảo Σ ngày = tuần, Σ tuần = tháng.
- **Ngưỡng kiểm soát P&L:** Labor cost % mục tiêu (VD: 18–22%), SPLH mục tiêu, số giờ OT tối đa/tuần, tỷ lệ nhân viên/khách tối thiểu theo khung giờ (VD: 1 server : 20 khách).
- **Dự báo nhu cầu (demand curve):** doanh thu/khách dự kiến theo từng khung 30 phút (nhập tay hoặc lấy trung bình 4 tuần gần nhất) – đây là nền để heatmap so sánh "cần bao nhiêu người" vs "đang xếp bao nhiêu người".

---

### 4. MODULE 2 – HEATMAP NHÂN SỰ

**Câu hỏi kinh doanh cần trả lời:** "Ở mỗi khung giờ, tôi có đủ người, thiếu người hay đang đốt tiền vì thừa người?"

#### 4.1. Cấu trúc
- **Trục X:** các khung giờ **chỉ trong phạm vi giờ mở → giờ đóng cửa của outlet đang chọn** (cộng thêm cột mờ cho giờ chuẩn bị/dọn dẹp). Độ chia chọn được: 15 / 30 / 60 phút.
- **Trục Y:** tùy chế độ xem:
  - **Chế độ Tuần:** 7 hàng = Thứ Hai → Chủ Nhật.
  - **Chế độ Tháng:** dạng lịch, mỗi ô ngày là một mini-heatmap theo ca.
  - **Chế độ Ngày:** hàng = bộ phận (FOH, Bar, Bếp, Thu ngân) hoặc = khu vực.
  - **Chế độ Ca:** hàng = các ca (Sáng/Chiều/Tối), giá trị = tổng nhân sự trung bình trong ca.
- **Giá trị trong ô:** số nhân viên đang có mặt (hiện số trực tiếp trong ô).
- **Màu sắc – 2 thang chọn được:**
  1. **Thang số lượng** (sequential, 1 màu từ nhạt → đậm): đơn thuần thể hiện mật độ.
  2. **Thang chênh lệch so với nhu cầu** (diverging): đỏ = thiếu người, trung tính = đủ, xanh dương = thừa người. Đây là chế độ mặc định vì gắn trực tiếp với chi phí.
- Ngoài giờ hoạt động: ô xám gạch chéo, không tương tác.

#### 4.2. Tương tác
- **Hover ô:** tooltip hiển thị khung giờ, số người có mặt / số người cần, danh sách tên + vai trò, doanh thu dự kiến, SPLH dự kiến của khung giờ đó, chi phí lương của khung giờ.
- **Click ô:** mở panel bên phải để thêm/bớt người vào khung đó (nhảy thẳng sang Roster với ca được lọc sẵn).
- **Bộ lọc:** bộ phận, cấp bậc, PT/FT, khu vực.
- **Dải tổng hợp** phía trên heatmap: giờ cao điểm, tổng giờ công tuần, số khung giờ thiếu người, số khung giờ thừa người, **chi phí lãng phí ước tính** (giờ thừa × lương bình quân).
- **So sánh:** "Kế hoạch" (roster) vs "Thực tế" (giờ công import từ hệ thống chấm công) – toggle hoặc chế độ chia đôi.

---

### 5. MODULE 3 – ROSTER & SƠ ĐỒ CHỖ NGỒI

#### 5.1. Roster (xếp lịch làm việc)
**3 chế độ xem, chuyển bằng segmented control:**

- **Ngày – dạng timeline (Gantt):** hàng = nhân viên, trục ngang = giờ mở → đóng cửa. Mỗi ca là thanh màu theo bộ phận, **kéo-thả để di chuyển, kéo mép để đổi giờ**. Dòng cuối là "đường cong nhân sự" mini (số người theo giờ) đặt chồng lên đường nhu cầu.
- **Tuần – dạng lưới:** hàng = nhân viên, cột = 7 ngày, ô = ca (mẫu ca có màu). Cột cuối mỗi hàng: tổng giờ tuần, chi phí tuần, cảnh báo. Hàng cuối mỗi cột: tổng người, tổng giờ, chi phí ngày, **labor cost % dự kiến của ngày** (chi phí lương ÷ target sale ngày).
- **Tháng – dạng lịch:** mỗi ô ngày hiển thị số ca, số người, chi phí và chấm màu trạng thái (đủ / thiếu / vượt ngân sách).

**Tính năng bắt buộc:**
- Thư viện nhân viên ở bên trái → **kéo thả vào ô**; có lọc theo kỹ năng và chỉ hiện người đang rảnh.
- Áp dụng **mẫu ca** hàng loạt; **sao chép** ngày/tuần trước; **lưu thành mẫu roster** (VD: "Tuần thường", "Tuần lễ").
- **Tự động gợi ý xếp ca (Auto-schedule):** dựa trên đường nhu cầu, availability, kỹ năng, giới hạn giờ, ưu tiên chi phí thấp nhất – kết quả hiển thị dạng bản nháp để manager duyệt.
- **Cảnh báo thời gian thực** (icon + tooltip, không chặn thao tác):
  - Trùng ca / làm 2 nơi cùng lúc.
  - Vượt giờ tối đa tuần, phát sinh OT.
  - Nghỉ giữa 2 ca < 10 giờ.
  - Ca nằm ngoài availability đã đăng ký.
  - Khung giờ thiếu người có kỹ năng bắt buộc (VD: không có ai biết mở két).
  - Labor cost % dự kiến vượt ngưỡng.
- **Thanh ngân sách lương** cố định ở đầu trang: Chi phí đã xếp / Ngân sách (theo labor cost % × target) – thay đổi ngay khi kéo thả.
- **Trạng thái roster:** Nháp → Đã công bố (gửi thông báo cho nhân viên) → Đã khóa. Lưu lịch sử thay đổi.
- Yêu cầu **đổi ca / xin nghỉ** từ nhân viên hiển thị như hàng đợi chờ duyệt.

#### 5.2. Sơ đồ chỗ ngồi (Floor plan builder)
- **Canvas dạng lưới** với snap-to-grid, zoom, pan.
- **Thư viện đối tượng kéo thả:** bàn tròn (2/4/6/8 chỗ), bàn vuông, bàn chữ nhật, quầy bar (ghế đơn), sofa/booth, phòng VIP; đối tượng tĩnh: tường, cửa ra vào, cửa sổ, quầy thu ngân, bếp, WC, cây cảnh.
- **Thuộc tính bàn:** mã bàn (A01, B12…), số ghế, khu vực, hình dạng, xoay, có thể ghép bàn, trạng thái hoạt động.
- **Khu vực (Zone):** vẽ vùng hoặc gán màu cho nhóm bàn – VD: Trong nhà, Sân vườn, Ban công, Quầy bar, VIP, Tầng 2. Mỗi khu vực có tên, màu, sức chứa (tự tính).
- **Hỗ trợ nhiều tầng / nhiều mặt bằng** (tab).
- **Lớp phủ dữ liệu (overlay)** chuyển đổi được trên cùng sơ đồ:
  - Phân công: bàn tô màu theo nhân viên phụ trách.
  - Doanh thu: heatmap doanh thu theo bàn (đậm = doanh thu cao).
  - Target: % đạt target của từng bàn.
  - Vòng quay bàn (table turnover).
- Click bàn → popover: nhân viên phụ trách hôm nay, doanh thu hôm nay / target, số lượt khách, hóa đơn trung bình.

---

### 6. MODULE 4 – GIAO TARGET SALE THEO BÀN, KHU VỰC, NHÂN VIÊN

**Logic phân bổ từ trên xuống (cascade):**
`Target outlet (tháng) → tuần → ngày → ca → khu vực → bàn → nhân viên phụ trách`

- **Phân bổ khu vực:** theo trọng số (mặc định = tỷ trọng doanh thu lịch sử của khu vực; nếu chưa có thì theo tỷ trọng số ghế). Chỉnh tay bằng slider hoặc nhập %, hệ thống tự cân lại để tổng = 100%.
- **Phân bổ bàn:** trong mỗi khu vực, mặc định theo số ghế × hệ số vị trí (bàn đẹp có hệ số cao hơn), cho phép chỉnh tay.
- **Phân công nhân viên – khu vực/bàn theo ca:** thao tác ngay trên sơ đồ chỗ ngồi: chọn nhân viên (chỉ hiện người có ca trong roster) → quét chọn nhóm bàn ("section"). Target của nhân viên = tổng target các bàn được giao trong ca đó.
- **Target upsell riêng (KPI phụ):** ngoài doanh thu, cho phép giao target:
  - Hóa đơn trung bình / khách (Average check per cover).
  - Tỷ lệ upsell: số hóa đơn có món upsell ÷ tổng hóa đơn.
  - Doanh thu nhóm món ưu tiên (đồ uống có cồn, tráng miệng, món đặc biệt, combo…).
  - Số lượng sản phẩm chỉ định (VD: 15 chai rượu vang/tuần).
- **Chế độ xem:** bảng (nhân viên × ngày) và sơ đồ. Hiển thị tổng kiểm tra Σ target nhân viên = target ca.
- **Thực tế vs target:** thanh tiến độ cho từng nhân viên/bàn/khu vực, màu theo ngưỡng (< 80% đỏ, 80–99% vàng, ≥ 100% xanh – ngưỡng cấu hình được).

---

### 7. MODULE PHỤ – GIỜ CÔNG & QUỸ LƯƠNG

- **Giờ công thực tế – lấy từ hệ thống chấm công riêng của doanh nghiệp (ứng dụng KHÔNG tự chấm công):**
  - Import file Excel/CSV xuất từ máy/phần mềm chấm công, có file mẫu tải về; bước ánh xạ cột (mã NV, ngày, giờ vào, giờ ra) và ánh xạ mã nhân viên của hệ thống chấm công ↔ hồ sơ trong app; lưu cấu hình ánh xạ cho lần sau.
  - Màn hình xem trước trước khi xác nhận: báo dòng lỗi (mã NV không tồn tại, thiếu giờ ra, trùng dòng), cho sửa tay từng dòng có ghi lý do.
  - Sau khi import, tự đối chiếu với roster → đánh dấu đi trễ, về sớm, vắng mặt, làm ngoài ca, OT.
  - Thiết kế để sau này có thể thay import file bằng kết nối API với hệ thống chấm công mà không đổi giao diện.
- **Công thức lương (hiển thị minh bạch khi hover):**
  - Part-time: `Lương = Σ (giờ thường × lương giờ) + Σ (giờ OT × lương giờ × hệ số OT)`
  - Full-time: `Lương = số ngày công × lương ngày + giờ OT × (lương ngày ÷ giờ chuẩn) × hệ số OT`
  - Có các dòng phụ cấp, thưởng doanh thu/upsell, khấu trừ (cấu hình được).
- **Tip & service charge:** chia theo giờ công, theo cấp bậc hoặc theo doanh thu cá nhân – minh bạch cho nhân viên xem.
- **Phiếu lương điện tử** gửi cho từng nhân viên, xuất file theo mẫu phần mềm kế toán phổ biến (MISA, Excel).
- **Bảng quỹ lương kỳ:** theo nhân viên, bộ phận, cấp bậc; so sánh **Kế hoạch (roster) vs Thực tế (giờ công import) vs Ngân sách**.
- **Thưởng hiệu suất (tùy chọn):** % hoa hồng khi vượt target, bậc thang theo % đạt.
- Duyệt bảng công → khóa kỳ → xuất Excel cho kế toán.

---

### 8. MODULE 5 – DASHBOARD BÁO CÁO TỔNG QUAN

**Nguyên tắc:** Manager phải nắm được tình hình P&L lao động trong **5 giây đầu tiên**. Bố cục theo thứ tự đọc từ trên xuống: *Tình hình → Nguyên nhân → Hành động*.

#### 8.1. Hàng KPI chính (6 thẻ, mỗi thẻ có giá trị, so sánh kỳ trước, sparkline, trạng thái so với ngưỡng)
1. **Doanh thu** thực tế vs target (% đạt).
2. **Chi phí lương** thực tế vs ngân sách.
3. **Labor cost %** = Chi phí lương ÷ Doanh thu.
4. **SPLH** (Sales per Labor Hour) = Doanh thu ÷ Tổng giờ công.
5. **Tổng giờ công** (thường / OT).
6. **Hóa đơn trung bình / khách** & **Tỷ lệ upsell**.

#### 8.2. Khu vực phân tích
- **Doanh thu vs Chi phí lương theo ngày** (cột doanh thu + đường labor cost %, có đường ngưỡng mục tiêu).
- **Mini heatmap nhân sự tuần** (thu nhỏ từ Module 2, click để mở rộng).
- **Hiệu suất khu vực:** doanh thu, doanh thu/ghế, vòng quay bàn, % đạt target theo khu vực (bar ngang xếp hạng).
- **Mini sơ đồ chỗ ngồi** với overlay doanh thu theo bàn.
- **Bảng xếp hạng nhân viên (leaderboard):** doanh thu tạo ra, % đạt target, hóa đơn trung bình, tỷ lệ upsell, doanh thu/giờ làm – sắp xếp được, top 3 có huy hiệu, nhóm cần hỗ trợ được tô nhẹ.
- **Biểu đồ phân tán Giờ làm vs Doanh thu tạo ra** theo nhân viên: phát hiện người làm nhiều giờ nhưng doanh thu thấp (cần đào tạo) và người hiệu quả cao (nên xếp vào giờ cao điểm).
- **Cơ cấu chi phí lương** theo bộ phận / PT–FT (bar xếp chồng 100%).

#### 8.3. Khối "Cần hành động" (Action center)
Danh sách cảnh báo có thứ tự ưu tiên và nút hành động trực tiếp, VD:
- "Thứ 7 tuần sau thiếu 2 server khung 18:00–20:00 → **Mở Roster**"
- "Labor cost % 3 ngày gần nhất 26% (ngưỡng 22%) → **Xem chi tiết**"
- "Khu Sân vườn đạt 68% target tuần → **Điều chỉnh phân công**"
- "Nguyễn Văn A sắp vượt 48h/tuần → **Xem ca**"

#### 8.4. Bộ lọc & so sánh
Bộ lọc toàn cục: outlet (hoặc tất cả – cho Area Manager), khoảng thời gian (Hôm nay / Tuần này / Tháng này / Tùy chọn), bộ phận, khu vực. Chế độ so sánh: kỳ trước, cùng kỳ năm trước, giữa các outlet.

---

### 9. TỪ ĐIỂN CHỈ SỐ & CÔNG THỨC (bắt buộc dùng nhất quán)

| Chỉ số | Công thức |
|---|---|
| Labor cost % | Tổng chi phí lương ÷ Doanh thu thuần × 100 |
| SPLH | Doanh thu thuần ÷ Tổng giờ công |
| Chi phí/giờ của FT | Lương ngày ÷ Số giờ chuẩn/ngày |
| % đạt target | Doanh thu thực tế ÷ Target × 100 |
| Doanh thu/ghế | Doanh thu khu vực ÷ Số ghế khu vực |
| Vòng quay bàn | Số lượt bàn được phục vụ ÷ Số bàn (trong kỳ/ca) |
| Hóa đơn TB/khách | Doanh thu ÷ Số khách (covers) |
| Tỷ lệ upsell | Số hóa đơn có ≥1 món thuộc nhóm upsell ÷ Tổng hóa đơn |
| Doanh thu/giờ làm của NV | Doanh thu NV tạo ra ÷ Giờ công thực tế của NV |
| Chênh lệch nhân sự | Số người có mặt − Số người cần (theo demand curve và tỷ lệ phục vụ) |
| Chi phí lãng phí ước tính | Σ (giờ thừa người × chi phí/giờ bình quân) |

---

### 10. HỆ THỐNG THIẾT KẾ (DESIGN SYSTEM)

- **Phong cách:** SaaS hiện đại, sạch, mật độ thông tin cao nhưng thoáng – tham khảo tinh thần thiết kế của các công cụ vận hành chuyên nghiệp, không sao chép giao diện của sản phẩm cụ thể nào.
- **Màu sắc:**
  - Primary: [#0F766E – xanh teal đậm, gợi sự tin cậy & vận hành]
  - Accent: [#F59E0B – hổ phách, gợi ẩm thực/ấm áp] dùng tiết chế cho CTA phụ & điểm nhấn.
  - Ngữ nghĩa: Thành công `#16A34A`, Cảnh báo `#D97706`, Nguy hiểm `#DC2626`, Thông tin `#2563EB`.
  - Nền: `#F8FAFC`, thẻ trắng, viền `#E2E8F0`, chữ chính `#0F172A`, chữ phụ `#64748B`.
  - Màu bộ phận (dùng nhất quán trên roster, heatmap, biểu đồ): FOH, Bar, Bếp, Thu ngân, Tạp vụ – 5 màu phân biệt rõ, an toàn cho người mù màu.
  - Hỗ trợ **Dark mode**.
- **Typography:** Font hỗ trợ tiếng Việt đầy đủ dấu (Be Vietnam Pro hoặc Inter). Số liệu dùng `tabular-nums`. Thang: 12 / 14 / 16 / 20 / 24 / 32.
- **Lưới & khoảng cách:** hệ 8px, bo góc 8–12px, đổ bóng nhẹ.
- **Component chuẩn:** KPI card, data table (sticky header, cột cố định), drawer, modal, segmented control, date-range picker, badge, progress bar, tooltip, toast, empty state có minh họa và CTA.
- **Biểu đồ:** tối đa 1 thông điệp/biểu đồ, có tiêu đề dạng câu kết luận (VD: "Labor cost % vượt ngưỡng vào cuối tuần"), nhãn trực tiếp thay vì legend khi có thể, đường ngưỡng mục tiêu nét đứt.
- **Trạng thái:** loading skeleton, trống, lỗi, không có quyền.
- **Responsive & đa thiết bị:** xem chi tiết ở mục 12.
- **Accessibility:** tương phản WCAG AA, không truyền tải thông tin chỉ bằng màu (kèm icon/số), điều hướng bàn phím.

---

### 11. PHÂN QUYỀN

| Vai trò | Quyền |
|---|---|
| Chủ doanh nghiệp / Area Manager | Xem tất cả outlet, so sánh, thiết lập ngưỡng P&L |
| Outlet Manager | Toàn quyền trong outlet của mình |
| Supervisor / Captain | Xếp ca, phân công bàn, xem hiệu suất; không xem lương chi tiết |
| Nhân viên | Xem lịch cá nhân, target & kết quả cá nhân, đăng ký availability, xin đổi ca |
| Kế toán | Xem & xuất bảng công, quỹ lương; không sửa roster |

---

### 12. NỀN TẢNG & ĐA THIẾT BỊ (Windows, macOS, Android, iOS)

**Quyết định kiến trúc:** xây dựng dưới dạng **Web App responsive + PWA (Progressive Web App)** – một mã nguồn duy nhất, mở được bằng trình duyệt trên mọi thiết bị và **cài được như ứng dụng** (có icon, mở toàn màn hình, nhận thông báo) mà không cần lên App Store/Google Play ở giai đoạn đầu.

| Nền tảng | Cách dùng | Yêu cầu |
|---|---|---|
| Laptop Windows | Chrome / Edge → "Cài đặt ứng dụng" | Chrome, Edge 2 phiên bản mới nhất |
| MacBook (macOS) | Safari → "Thêm vào Dock", hoặc Chrome | Safari 17+, Chrome |
| Android | Chrome → "Cài đặt ứng dụng" / banner gợi ý cài | Android 9+, Chrome |
| iPhone / iPad (iOS, iPadOS) | Safari → Chia sẻ → "Thêm vào Màn hình chính" | iOS/iPadOS 16.4+ (để nhận thông báo đẩy) |

**Yêu cầu kỹ thuật PWA:**
- Web App Manifest đầy đủ: tên, short_name, icon 192/512px + maskable icon, apple-touch-icon, theme_color, `display: standalone`, splash screen.
- Service Worker: cache giao diện và dữ liệu gần nhất → **xem được lịch và sơ đồ bàn khi mất mạng**, thao tác offline được đưa vào hàng đợi và đồng bộ khi có mạng lại (hiển thị trạng thái "Đang offline / Đang đồng bộ").
- Thông báo đẩy (Web Push): ca mới được công bố, yêu cầu đổi ca, cảnh báo thiếu người, sắp vượt OT.
- Màn hình hướng dẫn cài đặt riêng cho từng hệ điều hành (tự nhận diện thiết bị, đặc biệt hướng dẫn từng bước cho iOS vì Safari không có nút cài tự động).
- Tôn trọng safe-area (tai thỏ, thanh home iPhone), không bị zoom khi nhập liệu trên iOS (font input ≥ 16px).
- Giai đoạn 2 (tùy chọn): đóng gói thành app native từ cùng mã nguồn – Capacitor cho App Store/Google Play, Tauri hoặc Electron cho bản cài Windows/macOS – nếu cần phân phối qua store.

**Thiết kế theo thiết bị (breakpoints):**
| Thiết bị | Độ rộng | Ai dùng | Ưu tiên |
|---|---|---|---|
| Desktop / laptop | ≥ 1280px (thiết kế chuẩn 1440px) | Manager, chủ, kế toán | Đầy đủ mọi module, bảng dữ liệu dày, phím tắt |
| Tablet | 768–1279px | Manager/Captain trên sàn | Roster tuần, sơ đồ bàn, phân công bằng cảm ứng; sidebar thành icon |
| Điện thoại | 360–767px (chuẩn 390px) | Manager di động, nhân viên | Bottom navigation 4–5 mục; dashboard dạng thẻ dọc; roster dạng danh sách theo ngày thay cho lưới; heatmap cuộn ngang với cột ngày cố định; sơ đồ bàn pinch-zoom; duyệt đổi ca/nghỉ phép bằng vuốt |

- Vùng chạm tối thiểu 44×44px; kéo thả có phương án thay thế bằng chạm (chạm giữ → chọn ô đích) trên thiết bị cảm ứng.
- Kiểm thử trên: Chrome (Windows), Edge (Windows), Safari & Chrome (macOS), Chrome (Android), Safari (iPhone & iPad).

---

### 13. TÍNH NĂNG NÂNG CAO ĐỂ ĐẠT CHUẨN CHUYÊN NGHIỆP

Thiết kế đầy đủ giao diện cho các nhóm sau (đánh dấu **[MVP]** = làm ngay trong prototype, **[GĐ2]** = thiết kế màn hình và để trạng thái "Sắp ra mắt"):

**A. Nguồn dữ liệu doanh thu**
- **[MVP] Doanh thu do manager nhập tay** (không tích hợp POS). Vì đây là nguồn dữ liệu cho mọi chỉ số doanh thu & upsell, màn hình nhập phải cực nhanh và khó sai:
  - Nhập **theo ca**, mặc định ngày/ca hiện tại. Hai cách nhập chuyển qua lại: **trên sơ đồ chỗ ngồi** (chạm vào bàn → nhập) và **dạng bảng** (hàng = bàn, nhóm theo khu vực; nhân viên phụ trách tự điền theo phân công, sửa được).
  - Mỗi bàn/lượt nhập: doanh thu, số khách (covers), số hóa đơn, doanh thu nhóm món upsell/ưu tiên, số lượng sản phẩm chỉ định (nếu có target). Trường không bắt buộc có thể ẩn theo cấu hình outlet.
  - Tối ưu cho tablet và điện thoại: bàn phím số, tự định dạng VND, Tab/Enter nhảy ô kế tiếp, nhập "1,25tr" tự hiểu 1.250.000.
  - Kiểm tra chéo: nhập **tổng doanh thu ca theo báo cáo két** → app so với Σ các bàn và báo chênh lệch; cảnh báo số bất thường (lệch > X% so với trung bình cùng ca 4 tuần).
  - Trạng thái: Nháp → Đã chốt ca (khóa, chỉ Outlet Manager mở lại, có ghi log). Dashboard hiển thị rõ ca nào chưa nhập doanh thu.
  - Hỗ trợ import Excel cho dữ liệu cũ hoặc nhập bù hàng loạt.
- **[GĐ2] Tích hợp đặt bàn** để dự báo số khách theo khung giờ.

**B. Giờ công**
- **[MVP]** Không làm tính năng chấm công: giờ công thực tế được import từ hệ thống chấm công sẵn có (xem mục 7).

**C. Ứng dụng cho nhân viên (self-service)**
- **[MVP]** Lịch của tôi, đăng ký thời gian rảnh, xin nghỉ, chợ đổi ca (đăng ca cần người thay, người khác nhận, manager duyệt).
- **[MVP]** Target của tôi hôm nay, tiến độ theo thời gian thực, **thu nhập ước tính** (lương + thưởng + tip) – tạo động lực upsell.
- **[GĐ2]** Gamification: huy hiệu, chuỗi ngày đạt target, thử thách upsell theo tuần, bảng vinh danh.

**D. Dự báo & lập kế hoạch**
- **[MVP]** Mô phỏng "Nếu… thì…" (what-if): thêm/bớt 1 người, đổi target → thấy ngay labor cost %, SPLH thay đổi.
- **[GĐ2]** AI dự báo doanh thu và nhu cầu nhân sự theo lịch sử, ngày lễ, thời tiết, sự kiện, đặt bàn; gợi ý roster tối ưu.

**E. Quản lý con người & chất lượng**
- **[MVP]** Ma trận kỹ năng (ai được làm vị trí nào) dùng khi xếp ca; lộ trình đào tạo & thăng cấp.
- **[GĐ2]** Đánh giá định kỳ, đánh giá của khách qua QR trên bàn gắn với nhân viên phục vụ, phân tích nghỉ việc (turnover) và chi phí tuyển dụng thay thế.
- **[MVP]** Checklist mở ca / đóng ca / bàn giao ca có giao việc và ảnh xác nhận.

**F. Đa outlet & quản trị doanh nghiệp**
- **[MVP]** Area Manager so sánh các outlet; điều động nhân viên giữa các outlet (tính lương đúng nơi làm).
- **[MVP]** Báo cáo P&L lao động theo tuần/tháng gửi email tự động; xuất PDF/Excel.

**G. Thông báo đa kênh**
- **[MVP]** Thông báo đẩy trên app, email. **[GĐ2]** Zalo OA/ZNS – kênh nhân viên F&B Việt Nam dùng nhiều nhất.

**H. Bảo mật, tuân thủ & tin cậy**
- **[MVP]** Phân quyền chi tiết theo vai trò và theo outlet; ẩn dữ liệu lương với người không có quyền.
- **[MVP]** Nhật ký thao tác (ai sửa ca/lương/target lúc nào, giá trị cũ → mới).
- **[MVP]** Đăng nhập bằng số điện thoại + OTP, xác thực 2 lớp cho tài khoản quản lý; tự đăng xuất trên thiết bị dùng chung.
- **[GĐ2]** Tuân thủ Nghị định 13/2023/NĐ-CP về bảo vệ dữ liệu cá nhân: màn hình đồng ý xử lý dữ liệu, quyền xem/xóa dữ liệu của nhân viên; sao lưu tự động.

**I. Trải nghiệm triển khai**
- **[MVP]** Trình hướng dẫn thiết lập ban đầu (onboarding wizard) 5 bước: Outlet → Giờ mở cửa → Sơ đồ bàn → Nhân viên (import Excel) → Target, có thanh tiến độ và dữ liệu mẫu để thử.
- **[MVP]** Song ngữ Việt / Anh (cho chuỗi có quản lý nước ngoài); trung tâm trợ giúp và tour hướng dẫn trong ứng dụng.

---

### 14. DỮ LIỆU MẪU ĐỂ DỰNG PROTOTYPE

Tạo dữ liệu giả lập thực tế, nhất quán giữa các module:
- **Outlet:** "[Nhà hàng Sen Việt – Quận 1]", mở 10:00–22:30 (T2–T5), 10:00–23:30 (T6–CN), chuẩn bị 09:00, dọn dẹp đến đóng cửa + 45 phút.
- **Target:** 1,8 tỷ ₫/tháng; labor cost mục tiêu 20%.
- **24 nhân viên** tên tiếng Việt đa dạng giới tính: 1 Manager, 1 Assistant Manager, 2 Supervisor, 3 Captain, 8 Server (5 PT), 3 Bartender (1 PT), 2 Thu ngân (PT), 4 Bếp. Lương giờ PT 25.000–35.000 ₫; lương ngày FT 300.000–700.000 ₫ tùy cấp bậc.
- **Sơ đồ:** 4 khu vực – Trong nhà (12 bàn), Sân vườn (8 bàn), Quầy bar (10 ghế), VIP (2 phòng) – tổng ~120 chỗ.
- **Roster tuần hiện tại** đã xếp đầy, cố ý tạo: 2 khung giờ thiếu người tối T7, 1 khung thừa người chiều T3, 1 nhân viên sắp OT.
- **Doanh thu 30 ngày** theo bàn/nhân viên với phân bố hợp lý (cuối tuần cao, khung 12:00–13:30 và 18:30–20:30 là cao điểm), có người vượt target và người dưới target.

---

### 15. YÊU CẦU ĐẦU RA

1. **Trước khi code,** trình bày ngắn gọn: (a) sitemap, (b) luồng người dùng chính "Thiết lập tuần mới trong 10 phút": nhập target → auto-schedule → chỉnh trên heatmap → phân công bàn → công bố roster, (c) danh sách component.
2. **Xây dựng prototype tương tác chạy được** bằng [React + TypeScript + Tailwind CSS + Recharts (hoặc thư viện tương đương)], dữ liệu mẫu đặt trong file riêng, state quản lý tập trung để mọi thay đổi (kéo thả ca, đổi phân công bàn, sửa target) **cập nhật tức thì** heatmap, thanh ngân sách và dashboard. Ứng dụng phải là **PWA cài được** theo mục 12 (manifest, service worker, icon, hướng dẫn cài cho từng hệ điều hành) và responsive cho desktop, tablet, điện thoại.
3. Ưu tiên hoàn thiện theo thứ tự: **Dashboard → Roster tuần → Heatmap → Sơ đồ chỗ ngồi + phân công → Nhân sự & thiết lập outlet → Giờ công & lương → Giao diện nhân viên trên điện thoại → các tính năng [MVP] ở mục 13**. Các mục [GĐ2] chỉ cần màn hình giới thiệu.
4. Mọi con số hiển thị phải tính từ dữ liệu mẫu theo đúng công thức ở mục 9 – **không hard-code số liệu trên giao diện**.
5. Cuối cùng, liệt kê các giả định bạn đã đưa ra và một lộ trình 3 giai đoạn (MVP → GĐ2 → GĐ3) kèm ước lượng độ phức tạp cho từng nhóm tính năng.

### 16. TIÊU CHÍ CHẤT LƯỢNG (tự kiểm tra trước khi trả kết quả)

- [ ] Heatmap chỉ hiển thị trong giờ mở – đóng cửa của outlet đang chọn, có đủ chế độ ngày / tuần / tháng / ca.
- [ ] Roster có đủ 3 chế độ ngày / tuần / tháng, kéo thả hoạt động, cảnh báo xuất hiện đúng.
- [ ] Lương PT tính theo giờ, FT tính theo ngày, OT áp hệ số đúng.
- [ ] Target cascade khớp tổng ở mọi cấp (outlet = Σ khu vực = Σ bàn = Σ nhân viên).
- [ ] Sơ đồ chỗ ngồi chỉnh sửa được và có overlay doanh thu / phân công.
- [ ] Dashboard trả lời được trong 5 giây: "Hôm nay/tuần này tôi đang lãi hay lỗ về chi phí nhân sự, vì sao, và cần làm gì?"
- [ ] Toàn bộ giao diện tiếng Việt có dấu chuẩn, định dạng VND và ngày tháng đúng chuẩn Việt Nam.
- [ ] Không có chữ giữ chỗ kiểu "Lorem ipsum".
- [ ] Cài được như ứng dụng và dùng tốt trên Windows, macOS, Android, iOS; không vỡ layout ở 390px, 768px, 1024px, 1440px.
- [ ] Mở lại khi mất mạng vẫn xem được lịch làm và sơ đồ bàn gần nhất.
- [ ] Nhân viên trên điện thoại xem được lịch, giờ công, xin đổi ca và thấy target/thu nhập ước tính của mình.
- [ ] Manager nhập doanh thu một ca (20 bàn) trong dưới 3 phút trên tablet; có đối chiếu với tổng két.
- [ ] Import file chấm công mẫu thành công, có xem trước và báo lỗi từng dòng.

## ===== KẾT THÚC PROMPT =====

---

### Mẹo dùng prompt hiệu quả
- **Nếu công cụ giới hạn độ dài kết quả:** dán toàn bộ prompt, rồi yêu cầu "Làm mục 15.1 trước", sau đó lần lượt "Xây Dashboard", "Xây Roster tuần"… để giữ chất lượng từng module.
- **Nếu chỉ cần bản thiết kế hình ảnh (Figma/Canva):** thay mục 15.2 bằng "Thiết kế high-fidelity mockup cho từng màn hình ở desktop 1440px, kèm annotation."
- **Nếu chỉ cần tài liệu PRD:** thay mục 15 bằng "Viết PRD gồm user stories, acceptance criteria, data model (ERD) và API endpoints."
