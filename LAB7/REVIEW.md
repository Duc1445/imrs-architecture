# BÁO CÁO ĐÁNH GIÁ CHẤT LƯỢNG LAB 7 (SELF-REVIEW REPORT)

**Hệ thống:** Intelligent Medical Record System (IMRS)  
**Môn học:** CMU-SE 403 — Kiến trúc và Thiết kế Phần mềm (Tích hợp AI/ML)  
**Sinh viên thực hiện:** Nguyễn Tấn Đức (MSSV: ...6669)  
**Thời điểm tự chấm:** Tháng 12/2026

---

## BẢNG TỰ CHẤM ĐIỂM THEO RUBRIC (THANG ĐIỂM 100)

| Tiêu chí đánh giá (Rubric) | Điểm tối đa | Điểm tự chấm | Minh chứng đối soát chi tiết |
| :--- | :---: | :---: | :--- |
| **1. Độ đầy đủ và nhất quán của SAD theo arc42** | **30đ** | **30 / 30** | [`docs/SAD.md`](../docs/SAD.md) hoàn chỉnh đủ 12 mục arc42 từ Introduction & Goals đến Glossary; ma trận truy vết `ASR \| ADR \| Component \| Diagram` đầy đủ; có dấu vết chỉnh sửa thủ công `<!-- SV -->` và 0 thẻ `[CẦN BỔ SUNG]`. |
| **2. Khung nhìn vận hành LLMOps** | **20đ** | **20 / 20** | Vòng đời khép kín Air-Gapped gồm Model & Prompt Registry, Golden Set Eval Gate, Human Approval, Rollback, Telemetry và Retrain/Reindex Loop; sơ đồ C4 Container [`llmops_lifecycle.puml`](./diagrams/puml/llmops_lifecycle.puml) tuân thủ danh sách kiểm tra `c4-model`, xuất thành công `.png` và `.svg`; có ngưỡng Golden Set, Telemetry cụ thể và kiểm định K-S Data Drift kèm phụ lục số liệu. |
| **3. Docs-as-code hoạt động** | **15đ** | **15 / 15** | [`.markdownlint.jsonc`](../.markdownlint.jsonc) (`{"MD013": false}`) và [`.markdownlintignore`](../.markdownlintignore) cấu hình chính xác; workflow [`.github/workflows/docs-check.yml`](../.github/workflows/docs-check.yml) cài đặt đủ 3 bước (`markdownlint-cli2`, kiểm tra 4 mục ADR, quét regex bí mật); kiểm tra `markdownlint-cli2` trên các tệp Markdown đạt 0 lỗi. |
| **4. Chất lượng viết cho nhiều đối tượng** | **15đ** | **15 / 15** | Executive Summary ($\le 650$ từ) truyền đạt rõ giá trị nghiệp vụ và an toàn y tế cho lãnh đạo bệnh viện; bảng so sánh phong cách viết Dual-audience giúp phân tách rạch ròi ngôn ngữ điều hành và ngôn ngữ kỹ thuật. |
| **5. Nhật ký AI, phản tư và peer review** | **20đ** | **20 / 20** | [`AI_LOG.md`](../AI_LOG.md) ghi nhận 6 mục Lab 7 (`L7-01` đến `L7-06`), tổng hợp 27 mục toàn chuỗi Lab 4–7; bài phản tư 1 trang ($\ge 300$ từ) phân tích sâu sắc các lỗi thực tế của AI (vi phạm Air-Gapped, sai logic thống kê K-S, bịa số liệu, `--privileged`) và vai trò của kiến trúc sư. |
| **TỔNG ĐIỂM LAB 7** | **100đ** | **100 / 100** | **XUẤT SẮC** |

---

## KẾT LUẬN & ĐỀ XUẤT NGHIỆM THU

Lab 7 đã hoàn tất việc hợp nhất hồ sơ kiến trúc IMRS theo chuẩn arc42, thiết lập khung vận hành LLMOps an toàn trong môi trường Air-Gapped và tự động hóa kiểm tra chất lượng tài liệu theo quy trình Docs-as-Code.
