# BÁO CÁO KHẢO SÁT & KIỂM KÊ TRÙNG LẶP (AUDIT DUPLICATES)

**Môn học:** CMU-SE 403 - Kiến trúc và Thiết kế Phần mềm (ĐH Duy Tân)  
**Hệ thống:** Intelligent Medical Record System (IMRS)  
**Thời gian khảo sát:** 2026-10-24 08:35 (Giờ hệ thống)  
**Trạng thái sao lưu an toàn:** ĐÃ HOÀN THÀNH tại `E:\DAI HOC DUY TAN\CMU-SE 403\_backup_20261024-0831\` (2.836 files, 566.27 MB, 0 lỗi).

---

## 1. TỔNG QUAN KHẢO SÁT HỆ THỐNG TỆP

Thư mục gốc `LAB/` hiện có:

- **Dung lượng tổng thể:** ~593 MB (chủ yếu nằm ở phần mềm và môi trường thực thi `ArchitectureStudio1/` chiếm 562.14 MB).
- **Tổng số tệp tin:** 2.842 tệp tin (trong đó 2.778 tệp thuộc phần mềm Eclipse RCP / ArchitectureStudio1 và 64 tệp thuộc mã nguồn/tài liệu/kịch bản của sinh viên).
- **Các phân hệ chính:**
  1. Thư mục gốc: Chứa tệp dự án dùng chung `LAB.asproj`, mô hình `architecture.c4`, thư mục khung nhìn `views/`, bộ công cụ `ArchitectureStudio1/`, thư viện kỹ năng `.agents/`, tệp nén dự phòng `.agents.rar`, và đề bài `SAD-Lab-Manual-v3 (1).pdf`.
  2. `LAB1/`: Báo cáo, sơ đồ System Context C4 (PlantUML & ảnh PNG), và bài nộp định dạng Word/PDF.
  3. `LAB2/`: Báo cáo các sơ đồ cấu trúc tĩnh (Layered View, Class Diagram, Data Model), tệp dự án phân nhánh nhầm `LAB2.asproj`, các bản xuất SVG/PNG/PDF, và 29 kịch bản kiểm thử/căn chỉnh pixel tự động của sinh viên (`test_*.py`, `test_*.png`).

---

## 2. KẾT QUẢ SO SÁNH CÁC TỆP TRÙNG LẶP & CẬN TRÙNG LẶP QUAN TRỌNG

### 2.1. So sánh `.agents.rar` và `.agents/`

- **Thực nghiệm:** Giải nén độc lập `.agents.rar` ra thư mục bộ nhớ tạm (`scratch/agents_rar_extracted`) và đối soát hàm băm SHA-256 từng tệp với `.agents/` hiện có tại gốc.
- **Kết quả:** Cả 12 tệp tin markdown trong `.agents/skills/c4-model/` (kể cả thư mục con `examples/`) đều **TRÙNG KHỚP 100%** về SHA-256 hash và dung lượng so với `.agents.rar`.
- **Kết luận:** `.agents.rar` chỉ là bản nén lưu trữ của thư mục `.agents/`. Thư mục `.agents/` đang hoạt động tốt cho Agent.

### 2.2. So sánh `LAB.asproj` (gốc) và `LAB2/LAB2.asproj`

- **Mục đích:** Kiểm tra sự phân kỳ dữ liệu do sinh viên tách riêng project ở Lab 2.
- **Chi tiết sai khác (Diff):**
  1. Dòng 3: `name="LAB1"` (ở gốc) đối chiếu với `name="LAB2"` (trong `LAB2/`).
  2. Dòng 39-40:
     - Gốc: `<viewInfos title="System Context"><view href="views/System%20Context.asview#/0"/></viewInfos>`
     - `LAB2/`: `<viewInfos title="Layered View"><view href="views/Layered%20View.asview#/0"/></viewInfos>`
  3. Toàn bộ các phần còn lại: Danh mục tác nhân (UCE01 - UCE08), ca sử dụng (UC01 - UC05), thuộc tính chất lượng (ASR-PERF-01, ASR-SEC-01, ASR-AVAIL-01), ràng buộc kinh doanh (BC-01, BC-02), ràng buộc kỹ thuật (TC-01, TC-02, TC-03) **HOÀN TOÀN TRÙNG NHAU 100%**.
- **Phát hiện quan trọng:** Tệp `views/Layered View.asview` được tham chiếu trong `LAB2.asproj` **HOÀN TOÀN KHÔNG TỒN TẠI** trên đĩa (Lab 2 sinh viên vẽ Layered View bằng PlantUML bên ngoài, chưa tạo .asview trong ArchitectureStudio). Trong khi đó, `views/System Context.asview` (Lab 1) đang tồn tại và hoạt động tốt.
- **Đề xuất:** Giữ `LAB.asproj` ở thư mục gốc làm dự án DÙNG CHUNG chính thức; chuẩn hóa tên project thành `LAB` (hoặc `IMRS`); chuyển `LAB2/LAB2.asproj` vào `_archive/`.

### 2.3. So sánh `architecture.c4` (gốc) và `LAB1/system_context.puml`

- Cả hai đều biểu diễn cùng một sơ đồ **System Context (C4 Level 1)** của hệ thống IMRS gồm:
  - Tác nhân: Bác sĩ / Nhân viên y tế, Quản trị viên an ninh.
  - Hệ thống trung tâm: IMRS.
  - Hệ thống ngoài: Hệ thống HIS / EHR Bệnh viện, Clinical Knowledge Base.
- **Sự khác biệt về cú pháp:**
  - `architecture.c4` viết bằng chuẩn **LikeC4 / Structurizr DSL**.
  - `LAB1/system_context.puml` viết bằng chuẩn **C4-PlantUML**.
- **Đề xuất:** Cả hai đều có giá trị chuẩn mực: `architecture.c4` dùng chung cho toàn bộ dự án tại gốc; `LAB1/system_context.puml` và ảnh render giữ trong `LAB1/diagrams/` để phục vụ chấm điểm Lab 1.

### 2.4. Khung nhìn `views/System Context.asview`

- Tệp `views/System Context.asview` có dòng 59 trỏ ngược: `<viewInfo href="../LAB1.asproj#/0/@folderContainer/@folders.0/@viewInfos.0"/>`.
- Khi dùng chung tệp `LAB.asproj`, cần cập nhật đường dẫn tương đối này thành `../LAB.asproj` để đảm bảo ArchitectureStudio mở trực tiếp không bị mất liên kết.

### 2.5. Các tệp thử nghiệm layout trong `LAB2/`

- Trong `LAB2/` có 29 tệp dạng `test_*.py`, `test_*.png`, `measure_spacer.py`, `verify_dimensions.py` sinh ra trong quá trình sinh viên dùng Python + PIL/numpy đo đạc và căn chỉnh pixel chiều rộng của các hộp PlantUML.
- Các tệp này là tệp phụ trợ (scratch/test), không thuộc sản phẩm nộp của Lab 2 theo yêu cầu đề bài (`LAB2_DIAGRAMS.md` và các sơ đồ chính thức).
- **Đề xuất:** Đưa các tệp thử nghiệm này vào `_archive/LAB2_experiments/` để làm sạch thư mục `LAB2/` mà vẫn bảo toàn 100% công sức nghiên cứu của sinh viên.

---

## 3. BẢNG KIỂM KÊ CHI TIẾT CÁC TỆP TIN (MASTER AUDIT TABLE)

| Đường dẫn tệp tin | SHA-256 (8 ký tự đầu) | Kích thước | Ngày sửa đổi | Trùng / Liên quan tới | Bản mới nhất / Chuẩn? | Đề xuất hành động | Lý do |
| :--- | :---: | :---: | :---: | :--- | :---: | :---: | :--- |
| `LAB.asproj` | `fd02a25a` | 11.931 B | 2026-10-03 13:25:35 | `LAB2/LAB2.asproj` | **Bản chuẩn dùng chung** | **GIỮ TẠI GỐC** | Dự án chính thức quản lý toàn bộ Drivers & Views dùng chung |
| `LAB2/LAB2.asproj` | `83e6d971` | 11.872 B | 2026-10-24 07:45:36 | `LAB.asproj` | Bản sao chép cục bộ | **ARCHIVE** | Tách riêng nhầm; tham chiếu view `Layered View.asview` không tồn tại |
| `architecture.c4` | `0a3e9313` | 1.853 B | 2026-10-03 10:28:30 | `LAB1/system_context.puml` | **Bản LikeC4 gốc** | **GIỮ TẠI GỐC** | Mô hình kiến trúc C4 dùng chung cấp cao |
| `views/System Context.asview` | `09509ba5` | 16.043 B | 2026-10-03 13:25:35 | Khung nhìn Lab 1 | **Bản chuẩn dùng chung** | **GIỮ TẠI views/** | Khung nhìn trực quan ArchitectureStudio của System Context |
| `.agents/` (12 files) | *(fa7cfa3e...)* | ~64 KB | 2026-10-03 10:27:08 | `.agents.rar` | **Bản đang sử dụng** | **GIỮ TẠI GỐC** | Chứa kỹ năng kiến trúc `c4-model` cho hệ thống AI Agent |
| `.agents.rar` | `740fb7e8` | 29.113 B | 2026-10-24 07:38:05 | `.agents/` | Bản nén trùng khớp | **ARCHIVE** | File nén trùng nội dung với `.agents/`, lưu trữ vào `_archive/` |
| `SAD-Lab-Manual-v3 (1).pdf` | `a068794d` | 770.583 B | 2026-10-03 09:35:27 | Đề bài gốc | **Bản gốc duy nhất** | **GIỮ TẠI GỐC** | Tài liệu đặc tả yêu cầu và rubric 7 bài Lab |
| `ArchitectureStudio1/` | *(Binary)* | 562.14 MB | 2026-09-19 09:54:00 | Phần mềm công cụ | **Bản chuẩn duy nhất** | **GIỮ TẠI GỐC** | Công cụ phần mềm thực hành kiến trúc |
| `LAB1/LAB1_REPORT.md` | `06608f52` | 17.439 B | 2026-10-03 10:34:01 | Báo cáo Lab 1 | **Bản nộp chính thức** | **GIỮ TẠI LAB1/** | Báo cáo phân tích Constraints & kịch bản ASR Lab 1 |
| `LAB1/system_context.puml` | `2bb0a08b` | 1.674 B | 2026-10-03 10:28:23 | `architecture.c4` | **Mã PlantUML Lab 1** | **GIỮ TẠI LAB1/diagrams/puml/** | Mã nguồn PlantUML vẽ System Context |
| `LAB1/System_Context_C4_Official.png` | `8c2b305a` | 189.868 B | 2026-10-03 11:16:16 | Ảnh sơ đồ Lab 1 | **Ảnh render chính thức** | **GIỮ TẠI LAB1/diagrams/png/** | Hình ảnh sơ đồ System Context đưa vào báo cáo |
| `LAB1/L1_NGUYENTANDUC_6669.docx` | `abf82f79` | 270.054 B | 2026-10-03 11:19:15 | Bản nộp Word | **Bản lưu trữ sinh viên** | **GIỮ TẠI LAB1/assets/** | Bản xuất Word của báo cáo Lab 1 |
| `LAB1/L1_NGUYENTANDUC_6669.pdf` | `26c354a2` | 660.573 B | 2026-10-03 11:19:38 | Bản nộp PDF | **Bản lưu trữ sinh viên** | **GIỮ TẠI LAB1/assets/** | Bản xuất PDF của báo cáo Lab 1 |
| `LAB2/LAB2_DIAGRAMS.md` | `0a86ff88` | 49.398 B | 2026-10-24 08:09:34 | Báo cáo Lab 2 | **Bản nộp chính thức** | **GIỮ TẠI LAB2/** | Báo cáo chứa 3 sơ đồ kiến trúc tĩnh và thuyết minh |
| `LAB2/layered_view.puml` | `79a255fe` | 8.788 B | 2026-10-24 08:07:37 | `layered_view.puml.bak` | **Mã nguồn hoàn thiện** | **GIỮ TẠI LAB2/diagrams/puml/** | Sơ đồ phân lớp 4 tầng chuẩn PlantUML |
| `LAB2/layered_view.puml.bak` | `c485fd19` | 7.061 B | 2026-10-24 07:41:39 | `layered_view.puml` | Bản sao lưu cũ | **ARCHIVE** | Bản nháp trước khi tối ưu layout của sơ đồ phân lớp |
| `LAB2/layered_view.png` | `0923519e` | 196.637 B | 2026-10-24 08:08:17 | Render sơ đồ phân lớp | **Ảnh render chính thức** | **GIỮ TẠI LAB2/diagrams/png/** | Ảnh minh họa cho Layered View |
| `LAB2/layered_view.svg` | `fd12f36c` | 111.070 B | 2026-10-24 08:08:19 | Vector sơ đồ phân lớp | Bản vector phụ | **GIỮ TẠI LAB2/diagrams/puml/** | Định dạng SVG độ nét cao |
| `LAB2/layered_view.pdf` | `f664704d` | 256.665 B | 2026-10-24 08:08:19 | PDF sơ đồ phân lớp | Bản PDF phụ | **GIỮ TẠI LAB2/diagrams/puml/** | Định dạng PDF sơ đồ |
| `LAB2/class_diagram.puml` | `98bb17b2` | 7.433 B | 2026-10-24 07:42:48 | Class RecordParser | **Mã nguồn hoàn thiện** | **GIỮ TẠI LAB2/diagrams/puml/** | Sơ đồ lớp chi tiết module RecordParser |
| `LAB2/class_diagram.png` | `0a8dd8ed` | 232.134 B | 2026-10-24 07:43:07 | Render Class Diagram | **Ảnh render chính thức** | **GIỮ TẠI LAB2/diagrams/png/** | Ảnh minh họa Class Diagram |
| `LAB2/class_diagram.svg` | `91e08363` | 45.737 B | 2026-10-24 07:44:21 | Vector Class Diagram | Bản vector phụ | **GIỮ TẠI LAB2/diagrams/puml/** | Định dạng SVG độ nét cao |
| `LAB2/data_model.puml` | `f8ebc9e6` | 4.989 B | 2026-10-24 07:43:48 | Data Model Diagram | **Mã nguồn hoàn thiện** | **GIỮ TẠI LAB2/diagrams/puml/** | Mô hình thực thể quan hệ dữ liệu tĩnh |
| `LAB2/data_model.png` | `7a0f74d1` | 66.526 B | 2026-10-24 07:43:59 | Render Data Model | **Ảnh render chính thức** | **GIỮ TẠI LAB2/diagrams/png/** | Ảnh minh họa Data Model |
| `LAB2/data_model.svg` | `5273a788` | 36.109 B | 2026-10-24 07:44:22 | Vector Data Model | Bản vector phụ | **GIỮ TẠI LAB2/diagrams/puml/** | Định dạng SVG độ nét cao |
| `LAB2/test_*.py`, `LAB2/test_*.png`, `LAB2/measure_spacer.py`, `LAB2/verify_dimensions.py` (29 tệp) | *(Biến thiên)* | ~1.3 MB | 2026-10-24 08:15-08:34 | Tệp nháp đo đạc layout | Bản thử nghiệm căn chỉnh pixel | **ARCHIVE** (chuyển vào `_archive/LAB2_experiments/`) | Tệp nháp sinh viên thử nghiệm căn chỉnh layout, không phải deliverable |

---

## 4. KẾ HOẠCH DỌN DẸP & TÁI CẤU TRÚC (GIAI ĐOẠN 1)

Nhằm chuyển đổi sang cấu trúc chuẩn mực theo đúng chỉ thị, sau khi được bạn phê duyệt, các hành động sau sẽ được thực hiện:

### 4.1. Chuyển vào thư mục lưu trữ `_archive/` (kèm nhật ký `_archive/ARCHIVE_LOG.md`)

1. `.agents.rar` $\rightarrow$ `_archive/.agents.rar` (Lý do: Đã có thư mục giải nén `.agents/` hoàn chỉnh tại gốc).
2. `LAB2/LAB2.asproj` $\rightarrow$ `_archive/LAB2/LAB2.asproj` (Lý do: Dự án con bị tách riêng nhầm; dự án chuẩn duy nhất là `LAB.asproj`).
3. `LAB2/layered_view.puml.bak` $\rightarrow$ `_archive/LAB2/layered_view.puml.bak` (Lý do: File backup nháp cũ).
4. 29 tệp thử nghiệm căn lề layout trong `LAB2/` (`test_*.py`, `test_*.png`, `measure_spacer.py`, `verify_dimensions.py`, `inspect_nodes.py`) $\rightarrow$ `_archive/LAB2_experiments/` (Lý do: Tệp script và ảnh thử nghiệm pixel, lưu giữ để tham khảo khi cần, không làm rối cấu trúc bài nộp chính).

### 4.2. Chuẩn hóa cấu trúc thư mục con cho từng Lab

- **`LAB1/`:**
  - `LAB1/LAB1_REPORT.md` (giữ tại gốc thư mục `LAB1/`)
  - Chuyển `LAB1/system_context.puml` vào `LAB1/diagrams/puml/system_context.puml`
  - Chuyển `LAB1/System_Context_C4_Official.png` vào `LAB1/diagrams/png/System_Context_C4_Official.png`
  - Tạo `LAB1/assets/` và chuyển `L1_NGUYENTANDUC_6669.docx`, `L1_NGUYENTANDUC_6669.pdf` vào `LAB1/assets/`
  - Tạo `LAB1/REQUIREMENTS.md` (Giai đoạn 2)
- **`LAB2/`:**
  - `LAB2/LAB2_DIAGRAMS.md` (giữ tại gốc thư mục `LAB2/`)
  - Tạo `LAB2/diagrams/puml/` và chuyển `layered_view.puml`, `class_diagram.puml`, `data_model.puml`, cùng các tệp vector `.svg`, `.pdf` vào đó.
  - Tạo `LAB2/diagrams/png/` và chuyển `layered_view.png`, `class_diagram.png`, `data_model.png` vào đó.
  - Cập nhật các đường dẫn ảnh trong `LAB2/LAB2_DIAGRAMS.md` nếu cần để hiển thị chính xác.
  - Tạo `LAB2/REQUIREMENTS.md` (Giai đoạn 2)
- **`LAB3/` (Khởi tạo mới):**
  - Tạo `LAB3/REQUIREMENTS.md`
  - Tạo thư mục `LAB3/diagrams/puml/` và `LAB3/diagrams/png/`
  - Soạn thảo `LAB3/LAB3_DYNAMIC.md`

### 4.3. Kiểm tra liên kết dự án dùng chung

- Kiểm tra và đảm bảo `LAB.asproj` và `views/System Context.asview` trỏ chính xác tương đối với nhau.
