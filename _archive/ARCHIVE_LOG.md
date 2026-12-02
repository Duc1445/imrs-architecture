# NHẬT KÝ LƯU TRỮ VÀ DỌN DẸP TỆP DƯ THỪA (ARCHIVE & CLEANUP LOG)
**Hệ thống:** Intelligent Medical Record System (IMRS)  
**Môn học:** CMU-SE 403 - Kiến trúc và Thiết kế phần mềm (ĐH Duy Tân)  
**Thời điểm thực thi:** 2026-10-29 13:35 (Giờ hệ thống)  
**Người thực hiện:** Trợ lý kỹ thuật AI (Theo yêu cầu chuẩn hóa và dọn dẹp của người dùng)  

---

## 1. NGUYÊN TẮC DỌN DẸP & CHUẨN HÓA
- Xóa bỏ triệt để các tệp nháp thử nghiệm pixel, bản vẽ cũ không còn sử dụng để giảm tải không gian lưu trữ và tránh gây nhầm lẫn khi nộp bài.
- Loại bỏ các tệp dự án phân nhánh sai (`LAB2.asproj`), các thư mục backup cũ từ giai đoạn thử nghiệm (`_backup`, `views_bak*`).
- Chuẩn hóa toàn bộ hệ thống sử dụng duy nhất tệp dự án ArchitectureStudio [`LAB.asproj`](../LAB.asproj) (và bản sao [`LAB.asproject`](../LAB.asproject)) tại thư mục gốc.
- Đảm bảo 100% các sơ đồ chính thức (PlantUML và Figma 8K Ultra-HD / Vector SVG) được giữ nguyên vẹn, đồng bộ và hiển thị hoàn hảo trong các báo cáo.

---

## 2. DANH MỤC CÁC TỆP ĐÃ ĐƯỢC DỌN DẸP (XÓA BỎ)

### 2.1. Thư mục và tệp sao lưu cũ (Obsolete Backups):
1. `views_bak-20261024-0845/`: Thư mục sao lưu khung nhìn cũ ngày 24/10.
2. `_backup/`: Thư mục sao lưu tổng thể cũ ngày 24/10.
3. `LAB.asproj.bak-20261024-0845`: Tệp sao lưu dự án cũ ngày 24/10.

### 2.2. Tệp và thư mục phân nhánh nhầm trong LAB2 (Obsolete LAB2 Clones):
1. `LAB2/LAB2.asproj`: Tệp dự án phân nhánh nhầm; đã chuyển toàn bộ sang `LAB.asproj`.
2. `LAB2/views/`: Thư mục khung nhìn phân nhánh nhầm; toàn bộ khung nhìn chuẩn nằm tại `views/` gốc.
3. `LAB2/c4_l3_layered_architecture_lab2_refactored.png`: Tệp ảnh trùng lặp 100% với bản vẽ chính thức `c4_l3_layered_architecture_lab2_ultra_hd.png`.

### 2.3. Tệp trùng lặp trong LAB3 (Redundant LAB3 Files):
1. `LAB3/c4_l2_runtime_async_pipeline_lab3_refactored.png`: Tệp ảnh trùng lặp 100% với bản vẽ chính thức `c4_l2_runtime_async_pipeline_lab3_ultra_hd.png`.

### 2.4. Toàn bộ kịch bản và ảnh thử nghiệm layout cũ (`_archive/LAB2_experiments/`):
- Đã xóa 83 tệp thử nghiệm (`test_*.py`, `test_*.png`, `measure_spacer.py`, `verify_dimensions.py`...) sinh ra trong quá trình căn chỉnh pixel ban đầu.

---

## 3. TRẠNG THÁI HIỆN TẠI CỦA THƯ MỤC `_archive/`
Thư mục `_archive/` lưu trữ minh bạch:
1. `ARCHIVE_LOG.md`: Bản nhật ký dọn dẹp minh bạch này.
2. `validate_asproj.py`: Kịch bản Python tự động kiểm định tính toàn vẹn của tệp dự án `LAB.asproj`.
3. `.agents.rar`: Bản nén dự phòng của thư viện kỹ năng `.agents/`.
4. `scripts/`: Thư mục lưu trữ toàn bộ các kịch bản tự động hóa Node.js và Python đã hoàn tất nhiệm vụ:
   - Các script dựng và xuất bản Figma Canvas: `draw_lab4_frame.mjs`, `draw_lab5_frame.mjs`, `draw_lab6_frame.mjs`, `export_figma_diagrams.mjs`.
   - Các script xử lý Frame A và B cũ: `finalize_frame_a.mjs`, `fix_details_a.mjs`, `fix_frame_a.mjs`, `perfect_frame_a.mjs`, `perfect_frame_b.mjs`, `refactor_frame_b.mjs`, `update_legend_b.mjs`.
   - Các script tiện ích runtime: `render_kroki.py`, `run_bridge.mjs`, `test_utf8.mjs`.

---

## 4. DỌN DẸP NGÀY 2026-11-14 (GIAI ĐOẠN 11 - SWARM SELF-CHECK & WORKSPACE CLEANUP)
- Sau khi Swarm 4 subagent thẩm định chéo độc lập đạt kết quả 100/100 cho toàn bộ Lab 1 đến Lab 6:
  - Đã di chuyển toàn bộ 14 kịch bản `.mjs` và `.py` trung gian từ thư mục gốc vào `_archive/scripts/`.
  - Đã xóa sạch tệp tạm `check_persp.py` và thư mục bộ nhớ đệm `__pycache__/`.
  - Thư mục gốc đạt độ tinh gọn tuyệt đối 100%, chỉ lưu trữ các tệp bàn giao kiến trúc và báo cáo chính thức.

---

## 5. DỌN DẸP & QUẢN TRỊ TÁI CẤU TRÚC FIGMA C4 COMPONENT MODEL (2026-11-14 10:15)
- Thực thi Swarm tái cấu trúc toàn diện 3 sơ đồ Lab 4, Lab 5, Lab 6 trên Figma Desktop Canvas theo chuẩn Simon Brown C4 Component ([c4model.com/diagrams/component](https://c4model.com/diagrams/component)):
  - Các script tạo bản vẽ mới đã được tổ chức trực tiếp vào `_archive/scripts/`: `draw_lab4_frame_c4_simon_brown.mjs`, `draw_lab5_c4_component.mjs`, `draw_lab6_c4_final.mjs`, `draw_c4_lab6_perfect.mjs`.
  - Script trích xuất ảnh `export_figma_diagrams.mjs` đã được cập nhật đồng bộ các Node ID mới (`60:1047`, `60:522`, `60:1404`).
  - Thư mục gốc duy trì trạng thái 100% tinh gọn, không tồn tại bất kỳ tệp nháp tạm nào.

