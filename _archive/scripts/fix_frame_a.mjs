import http from 'http';

function callFigma(operation, params = {}) {
  return new Promise((resolve, reject) => {
    const postData = JSON.stringify({ operation, params });
    const req = http.request({
      hostname: '127.0.0.1',
      port: 38451,
      path: '/exec',
      method: 'POST',
      headers: {
        'Content-Type': 'application/json; charset=utf-8',
        'Content-Length': Buffer.byteLength(postData, 'utf-8')
      }
    }, (res) => {
      let data = '';
      res.setEncoding('utf8');
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        try {
          resolve(JSON.parse(data));
        } catch (e) {
          resolve(data);
        }
      });
    });
    req.on('error', reject);
    req.write(postData);
    req.end();
  });
}

async function main() {
  console.log("=== BẮT ĐẦU CHỈNH SỬA FRAME A (C4-L3-Layered-Architecture-Lab2) ===");

  // 1. Resize Frame A to 2104 x 2160
  await callFigma("modify", { id: "3:26", width: 2104, height: 2160 });
  console.log("1. Đã set Frame A size: 2104 x 2160");

  // 2. Header Banner: y=32, h=64
  await callFigma("modify", { id: "3:27", x: 80, y: 32, width: 1944, height: 64 });

  // 3. Doctor Box: y=128, h=80
  await callFigma("modify", { id: "3:33", x: 80, y: 128, width: 1944, height: 80 });

  // 4. Container Boundary: IMRS Backend [Python/FastAPI]
  // Name update & coordinates
  await callFigma("modify", {
    id: "27:83",
    name: "Container: IMRS Backend [Python/FastAPI]",
    x: 80,
    y: 296,
    width: 1944,
    height: 1040,
    stroke: "#64748b",
    strokeWeight: 1.5,
    dashPattern: [8, 8]
  });
  console.log("2. Đã cập nhật Container Boundary: IMRS Backend [Python/FastAPI]");

  // 5. Layer 1: Presentation Layer (y=344, h=200)
  await callFigma("modify", {
    id: "3:36",
    x: 104,
    y: 344,
    width: 1896,
    height: 200,
    layoutMode: "NONE"
  });

  // Presentation Components (360x140 each, symmetrical at col centers 644 and 1460)
  // SpeechInterface: center 644 -> x = 644 - 180 = 464 (rel to Layer 1 x=104 -> relX = 360)
  await callFigma("modify", {
    id: "3:38",
    x: 360,
    y: 44,
    width: 360,
    height: 140,
    layoutMode: "VERTICAL",
    primaryAxisAlignItems: "CENTER",
    counterAxisAlignItems: "CENTER",
    paddingTop: 12,
    paddingBottom: 12,
    paddingLeft: 16,
    paddingRight: 16,
    itemSpacing: 6
  });

  await callFigma("modify", {
    id: "3:39",
    content: "[Component: FastAPI Handler]",
    fontSize: 11,
    fontFamily: "Inter",
    fontWeight: "Semi Bold",
    fontColor: "#1e3a8a",
    textAlign: "CENTER",
    layoutAlign: "STRETCH"
  });
  await callFigma("modify", {
    id: "3:40",
    content: "SpeechInterface",
    fontSize: 14,
    fontFamily: "Inter",
    fontWeight: "Bold",
    fontColor: "#0f172a",
    textAlign: "CENTER",
    layoutAlign: "STRETCH"
  });
  await callFigma("modify", {
    id: "3:42",
    content: "Tiếp nhận tệp âm thanh ghi âm lời dặn lâm sàng từ bác sĩ, chuyển giao sang STTWorker",
    fontSize: 11,
    fontFamily: "Inter",
    fontWeight: "Regular",
    fontColor: "#1e293b",
    textAlign: "CENTER",
    layoutAlign: "STRETCH"
  });

  // WebUIController: center 1460 -> x = 1460 - 180 = 1280 (rel to Layer 1 x=104 -> relX = 1176)
  await callFigma("modify", {
    id: "3:43",
    x: 1176,
    y: 44,
    width: 360,
    height: 140,
    layoutMode: "VERTICAL",
    primaryAxisAlignItems: "CENTER",
    counterAxisAlignItems: "CENTER",
    paddingTop: 12,
    paddingBottom: 12,
    paddingLeft: 16,
    paddingRight: 16,
    itemSpacing: 6
  });

  await callFigma("modify", {
    id: "3:44",
    content: "[Component: REST Controller / React]",
    fontSize: 11,
    fontFamily: "Inter",
    fontWeight: "Semi Bold",
    fontColor: "#1e3a8a",
    textAlign: "CENTER",
    layoutAlign: "STRETCH"
  });
  await callFigma("modify", {
    id: "3:45",
    content: "WebUIController",
    fontSize: 14,
    fontFamily: "Inter",
    fontWeight: "Bold",
    fontColor: "#0f172a",
    textAlign: "CENTER",
    layoutAlign: "STRETCH"
  });
  await callFigma("modify", {
    id: "3:47",
    content: "Tiếp nhận HTTP request từ bác sĩ, xác thực token JWT, điều phối tải bệnh án và tra cứu phác đồ",
    fontSize: 11,
    fontFamily: "Inter",
    fontWeight: "Regular",
    fontColor: "#1e293b",
    textAlign: "CENTER",
    layoutAlign: "STRETCH"
  });
  console.log("3. Đã chuẩn hoá Presentation Layer (2 component 360x140 đối xứng 644 và 1460)");

  // 6. Layer 2: Business Logic Layer (y=696, h=200)
  await callFigma("modify", {
    id: "3:50",
    x: 104,
    y: 696,
    width: 1896,
    height: 200,
    layoutMode: "NONE"
  });

  // 5 Components (each w=216, h=140, gap=192)
  // Comp 1: STTWorker -> center 236 -> relX = 128 - 104 = 24
  await callFigma("modify", {
    id: "3:52",
    x: 24,
    y: 44,
    width: 216,
    height: 140,
    layoutMode: "VERTICAL",
    primaryAxisAlignItems: "CENTER",
    counterAxisAlignItems: "CENTER",
    paddingTop: 10,
    paddingBottom: 10,
    paddingLeft: 12,
    paddingRight: 12,
    itemSpacing: 4
  });
  await callFigma("modify", { id: "3:53", content: "STTWorker", fontSize: 14, fontFamily: "Inter", fontWeight: "Bold", fontColor: "#0f172a", textAlign: "CENTER", layoutAlign: "STRETCH" });
  await callFigma("modify", { id: "27:32", content: "[Component: Whisper STT]", fontSize: 11, fontFamily: "Inter", fontWeight: "Semi Bold", fontColor: "#1e3a8a", textAlign: "CENTER", layoutAlign: "STRETCH" });
  await callFigma("modify", { id: "3:54", content: "Chuyển âm thanh thành văn bản thô, xử lý GPU cục bộ (TC-01, ASR-PERF-01)", fontSize: 11, fontFamily: "Inter", fontWeight: "Regular", fontColor: "#1e293b", textAlign: "CENTER", layoutAlign: "STRETCH" });

  // Comp 2: RecordParser -> center 644 -> relX = 536 - 104 = 432
  await callFigma("modify", {
    id: "3:55",
    x: 432,
    y: 44,
    width: 216,
    height: 140,
    layoutMode: "VERTICAL",
    primaryAxisAlignItems: "CENTER",
    counterAxisAlignItems: "CENTER",
    paddingTop: 10,
    paddingBottom: 10,
    paddingLeft: 12,
    paddingRight: 12,
    itemSpacing: 4
  });
  await callFigma("modify", { id: "3:56", content: "RecordParser", fontSize: 14, fontFamily: "Inter", fontWeight: "Bold", fontColor: "#0f172a", textAlign: "CENTER", layoutAlign: "STRETCH" });
  await callFigma("modify", { id: "27:34", content: "[Component: BioBERT Strategy]", fontSize: 11, fontFamily: "Inter", fontWeight: "Semi Bold", fontColor: "#1e3a8a", textAlign: "CENTER", layoutAlign: "STRETCH" });
  await callFigma("modify", { id: "3:57", content: "Bóc tách cấu trúc bệnh án, trích xuất thực thể NER (bệnh danh, thuốc, liều)", fontSize: 11, fontFamily: "Inter", fontWeight: "Regular", fontColor: "#1e293b", textAlign: "CENTER", layoutAlign: "STRETCH" });

  // Comp 3: PIIRedactor -> center 1052 -> relX = 944 - 104 = 840
  await callFigma("modify", {
    id: "3:58",
    x: 840,
    y: 44,
    width: 216,
    height: 140,
    layoutMode: "VERTICAL",
    primaryAxisAlignItems: "CENTER",
    counterAxisAlignItems: "CENTER",
    paddingTop: 10,
    paddingBottom: 10,
    paddingLeft: 12,
    paddingRight: 12,
    itemSpacing: 4
  });
  await callFigma("modify", { id: "3:59", content: "PIIRedactor", fontSize: 14, fontFamily: "Inter", fontWeight: "Bold", fontColor: "#0f172a", textAlign: "CENTER", layoutAlign: "STRETCH" });
  await callFigma("modify", { id: "27:36", content: "[Component: Security / Trie]", fontSize: 11, fontFamily: "Inter", fontWeight: "Semi Bold", fontColor: "#1e3a8a", textAlign: "CENTER", layoutAlign: "STRETCH" });
  await callFigma("modify", { id: "3:60", content: "Quét và khử định danh dữ liệu PII bệnh nhân trước khi chuyển sang LLM", fontSize: 11, fontFamily: "Inter", fontWeight: "Regular", fontColor: "#1e293b", textAlign: "CENTER", layoutAlign: "STRETCH" });

  // Comp 4: QueryOrchestrator -> center 1460 -> relX = 1352 - 104 = 1248
  await callFigma("modify", {
    id: "3:61",
    x: 1248,
    y: 44,
    width: 216,
    height: 140,
    layoutMode: "VERTICAL",
    primaryAxisAlignItems: "CENTER",
    counterAxisAlignItems: "CENTER",
    paddingTop: 10,
    paddingBottom: 10,
    paddingLeft: 12,
    paddingRight: 12,
    itemSpacing: 4
  });
  await callFigma("modify", { id: "3:62", content: "QueryOrchestrator", fontSize: 14, fontFamily: "Inter", fontWeight: "Bold", fontColor: "#0f172a", textAlign: "CENTER", layoutAlign: "STRETCH" });
  await callFigma("modify", { id: "27:38", content: "[Component: RAG Pipeline]", fontSize: 11, fontFamily: "Inter", fontWeight: "Semi Bold", fontColor: "#1e3a8a", textAlign: "CENTER", layoutAlign: "STRETCH" });
  await callFigma("modify", { id: "3:63", content: "Điều phối hỏi đáp phác đồ RAG thông minh: vector hóa câu hỏi & gọi LLM", fontSize: 11, fontFamily: "Inter", fontWeight: "Regular", fontColor: "#1e293b", textAlign: "CENTER", layoutAlign: "STRETCH" });

  // Comp 5: LocalLLMService -> center 1868 -> relX = 1760 - 104 = 1656
  await callFigma("modify", {
    id: "3:64",
    x: 1656,
    y: 44,
    width: 216,
    height: 140,
    layoutMode: "VERTICAL",
    primaryAxisAlignItems: "CENTER",
    counterAxisAlignItems: "CENTER",
    paddingTop: 10,
    paddingBottom: 10,
    paddingLeft: 12,
    paddingRight: 12,
    itemSpacing: 4
  });
  await callFigma("modify", { id: "3:65", content: "LocalLLMService", fontSize: 14, fontFamily: "Inter", fontWeight: "Bold", fontColor: "#0f172a", textAlign: "CENTER", layoutAlign: "STRETCH" });
  await callFigma("modify", { id: "27:40", content: "[Component: vLLM / Qwen-14B]", fontSize: 11, fontFamily: "Inter", fontWeight: "Semi Bold", fontColor: "#1e3a8a", textAlign: "CENTER", layoutAlign: "STRETCH" });
  await callFigma("modify", { id: "3:66", content: "Mô hình ngôn ngữ lớn cục bộ offline (TC-02), tổng hợp phác đồ điều trị", fontSize: 11, fontFamily: "Inter", fontWeight: "Regular", fontColor: "#1e293b", textAlign: "CENTER", layoutAlign: "STRETCH" });
  console.log("4. Đã chuẩn hoá Business Logic Layer (5 component 216x140 gap=192)");

  // 7. Layer 3: Persistence Layer (y=1048, h=200)
  await callFigma("modify", {
    id: "3:67",
    x: 104,
    y: 1048,
    width: 1896,
    height: 200,
    layoutMode: "NONE"
  });

  // RelationalDBConnector: center 644 -> relX = 360
  await callFigma("modify", {
    id: "3:69",
    x: 360,
    y: 44,
    width: 360,
    height: 140,
    layoutMode: "VERTICAL",
    primaryAxisAlignItems: "CENTER",
    counterAxisAlignItems: "CENTER",
    paddingTop: 12,
    paddingBottom: 12,
    paddingLeft: 16,
    paddingRight: 16,
    itemSpacing: 6
  });
  await callFigma("modify", { id: "3:70", content: "[Component: DAO / SQLAlchemy]", fontSize: 11, fontFamily: "Inter", fontWeight: "Semi Bold", fontColor: "#1e3a8a", textAlign: "CENTER", layoutAlign: "STRETCH" });
  await callFigma("modify", { id: "3:71", content: "RelationalDBConnector", fontSize: 14, fontFamily: "Inter", fontWeight: "Bold", fontColor: "#0f172a", textAlign: "CENTER", layoutAlign: "STRETCH" });
  await callFigma("modify", { id: "3:73", content: "Quản lý kết nối connection pool, giao dịch ACID và CRUD hồ sơ bệnh án, thực thể NER, audit log", fontSize: 11, fontFamily: "Inter", fontWeight: "Regular", fontColor: "#1e293b", textAlign: "CENTER", layoutAlign: "STRETCH" });

  // VectorDBConnector: center 1460 -> relX = 1176
  await callFigma("modify", {
    id: "3:74",
    x: 1176,
    y: 44,
    width: 360,
    height: 140,
    layoutMode: "VERTICAL",
    primaryAxisAlignItems: "CENTER",
    counterAxisAlignItems: "CENTER",
    paddingTop: 12,
    paddingBottom: 12,
    paddingLeft: 16,
    paddingRight: 16,
    itemSpacing: 6
  });
  await callFigma("modify", { id: "3:75", content: "[Component: Qdrant Client / REST]", fontSize: 11, fontFamily: "Inter", fontWeight: "Semi Bold", fontColor: "#1e3a8a", textAlign: "CENTER", layoutAlign: "STRETCH" });
  await callFigma("modify", { id: "3:76", content: "VectorDBConnector", fontSize: 14, fontFamily: "Inter", fontWeight: "Bold", fontColor: "#0f172a", textAlign: "CENTER", layoutAlign: "STRETCH" });
  await callFigma("modify", { id: "3:78", content: "Trừu tượng hóa không gian vector Cosine Similarity, lọc siêu dữ liệu theo vai trò bác sĩ", fontSize: 11, fontFamily: "Inter", fontWeight: "Regular", fontColor: "#1e293b", textAlign: "CENTER", layoutAlign: "STRETCH" });
  console.log("5. Đã chuẩn hoá Persistence Layer (2 component 360x140 đối xứng 644 và 1460)");

  // 8. Layer 4: Database Layer (y=1400, h=200)
  await callFigma("modify", {
    id: "3:81",
    x: 80,
    y: 1400,
    width: 1944,
    height: 200,
    layoutMode: "NONE"
  });

  // PostgreSQL 16: center 644 -> relX = 464 - 80 = 384
  await callFigma("modify", {
    id: "3:83",
    x: 384,
    y: 44,
    width: 360,
    height: 140,
    layoutMode: "VERTICAL",
    primaryAxisAlignItems: "CENTER",
    counterAxisAlignItems: "CENTER",
    paddingTop: 12,
    paddingBottom: 12,
    paddingLeft: 16,
    paddingRight: 16,
    itemSpacing: 6,
    fill: "#1e3a8a",
    cornerRadius: 12,
    stroke: "#3b82f6",
    strokeWeight: 2
  });
  await callFigma("modify", { id: "3:84", content: "[Container: Database (PostgreSQL Relational DB)]", fontSize: 11, fontFamily: "Inter", fontWeight: "Semi Bold", fontColor: "#bfdbfe", textAlign: "CENTER", layoutAlign: "STRETCH" });
  await callFigma("modify", { id: "3:85", content: "PostgreSQL 16 Database", fontSize: 14, fontFamily: "Inter", fontWeight: "Bold", fontColor: "#ffffff", textAlign: "CENTER", layoutAlign: "STRETCH" });
  await callFigma("modify", { id: "3:87", content: "Lưu trữ dữ liệu quan hệ có cấu trúc: hồ sơ bệnh nhân, bệnh án, thực thể NER và nhật ký AILog.", fontSize: 11, fontFamily: "Inter", fontWeight: "Regular", fontColor: "#ffffff", textAlign: "CENTER", layoutAlign: "STRETCH" });

  // Qdrant 1.9: center 1460 -> relX = 1280 - 80 = 1200
  await callFigma("modify", {
    id: "3:89",
    x: 1200,
    y: 44,
    width: 360,
    height: 140,
    layoutMode: "VERTICAL",
    primaryAxisAlignItems: "CENTER",
    counterAxisAlignItems: "CENTER",
    paddingTop: 12,
    paddingBottom: 12,
    paddingLeft: 16,
    paddingRight: 16,
    itemSpacing: 6,
    fill: "#1e3a8a",
    cornerRadius: 12,
    stroke: "#3b82f6",
    strokeWeight: 2
  });
  await callFigma("modify", { id: "3:90", content: "[Container: Database (Vector DB Embeddings)]", fontSize: 11, fontFamily: "Inter", fontWeight: "Semi Bold", fontColor: "#bfdbfe", textAlign: "CENTER", layoutAlign: "STRETCH" });
  await callFigma("modify", { id: "3:91", content: "Qdrant 1.9 Vector DB", fontSize: 14, fontFamily: "Inter", fontWeight: "Bold", fontColor: "#ffffff", textAlign: "CENTER", layoutAlign: "STRETCH" });
  await callFigma("modify", { id: "3:93", content: "Kho vector nhúng ngữ nghĩa chuyên dụng lưu trữ 5.000 phác đồ điều trị chuẩn phục vụ RAG.", fontSize: 11, fontFamily: "Inter", fontWeight: "Regular", fontColor: "#ffffff", textAlign: "CENTER", layoutAlign: "STRETCH" });
  console.log("6. Đã chuẩn hoá Database Layer (2 component 360x140 thẳng cột 644 và 1460)");

  // 9. Reposition all Pill Badges in Business Logic (Gap centers: 440, 848, 1256, 1664)
  // Badge 1 (3: Chuyển văn bản): between STTWorker (end 344) and RecordParser (start 536). Center = 440 (rel to Layer 2: 440 - 104 = 336). Width = 150 -> relX = 336 - 75 = 261
  await callFigma("modify", {
    id: "27:53",
    x: 261,
    y: 92,
    width: 150,
    height: 44,
    fill: "#ffffff",
    stroke: "#94a3b8",
    strokeWeight: 1,
    cornerRadius: 6
  });
  await callFigma("modify", { id: "27:54", content: "(3) Chuyển văn bản", fontSize: 12, fontFamily: "Inter", fontWeight: "Bold", fontColor: "#0f172a", textAlign: "CENTER", width: 140 });
  await callFigma("modify", { id: "27:55", content: "[In-process Call]", fontSize: 11, fontFamily: "Inter", fontWeight: "Medium", fontColor: "#475569", textAlign: "CENTER", width: 140 });

  // Badge 2 (5: Khử PII): between RecordParser (end 752) and PIIRedactor (start 944). Center = 848 (rel: 744). Width = 150 -> relX = 744 - 75 = 669
  await callFigma("modify", {
    id: "27:59",
    x: 669,
    y: 92,
    width: 150,
    height: 44,
    fill: "#ffffff",
    stroke: "#94a3b8",
    strokeWeight: 1,
    cornerRadius: 6
  });
  await callFigma("modify", { id: "27:60", content: "(5) Khử PII", fontSize: 12, fontFamily: "Inter", fontWeight: "Bold", fontColor: "#0f172a", textAlign: "CENTER", width: 140 });
  await callFigma("modify", { id: "27:61", content: "[<<uses>> Call]", fontSize: 11, fontFamily: "Inter", fontWeight: "Medium", fontColor: "#475569", textAlign: "CENTER", width: 140 });

  // Badge 3 (9: Lọc PII): between QueryOrchestrator (start 1352) and PIIRedactor (end 1160). Center = 1256 (rel: 1152). Width = 150 -> relX = 1152 - 75 = 1077
  await callFigma("modify", {
    id: "27:65",
    x: 1077,
    y: 92,
    width: 150,
    height: 44,
    fill: "#ffffff",
    stroke: "#94a3b8",
    strokeWeight: 1,
    cornerRadius: 6
  });
  await callFigma("modify", { id: "27:66", content: "(9) Lọc PII câu hỏi", fontSize: 12, fontFamily: "Inter", fontWeight: "Bold", fontColor: "#0f172a", textAlign: "CENTER", width: 140 });
  await callFigma("modify", { id: "27:67", content: "[<<uses>> Call]", fontSize: 11, fontFamily: "Inter", fontWeight: "Medium", fontColor: "#475569", textAlign: "CENTER", width: 140 });

  // Badge 4 (12: Sinh lời dặn): between QueryOrchestrator (end 1568) and LocalLLMService (start 1760). Center = 1664 (rel: 1560). Width = 150 -> relX = 1560 - 75 = 1485
  await callFigma("modify", {
    id: "27:71",
    x: 1485,
    y: 92,
    width: 150,
    height: 44,
    fill: "#ffffff",
    stroke: "#94a3b8",
    strokeWeight: 1,
    cornerRadius: 6
  });
  await callFigma("modify", { id: "27:72", content: "(12) Sinh lời dặn", fontSize: 12, fontFamily: "Inter", fontWeight: "Bold", fontColor: "#0f172a", textAlign: "CENTER", width: 140 });
  await callFigma("modify", { id: "27:73", content: "[Inference API]", fontSize: 11, fontFamily: "Inter", fontWeight: "Medium", fontColor: "#475569", textAlign: "CENTER", width: 140 });
  console.log("7. Đã căn chỉnh 4 Pill Badges trong Business Logic Layer với lề thoáng, không cắt chữ");

  // 10. Update Inter-layer Flow Pills
  // Doctor -> Presentation (y=216 to 344, center y = 276)
  // Flow 1 (Doctor -> SpeechInterface): center x = 644 -> x = 644 - 110 = 534
  await callFigma("modify", { id: "4:325", x: 534, y: 260, width: 220, height: 44, fill: "#ffffff", stroke: "#94a3b8", strokeWeight: 1, cornerRadius: 6 });
  // Flow 1 (Doctor -> WebUIController): center x = 1460 -> x = 1460 - 110 = 1350
  await callFigma("modify", { id: "4:328", x: 1350, y: 260, width: 220, height: 44, fill: "#ffffff", stroke: "#94a3b8", strokeWeight: 1, cornerRadius: 6 });

  // Presentation -> Business Logic (y=544 to 696, center y = 620)
  // Flow 2 (SpeechInterface -> STTWorker): x = 236 - 110 = 126
  await callFigma("modify", { id: "3:95", x: 126, y: 598, width: 220, height: 44, fill: "#ffffff", stroke: "#94a3b8", strokeWeight: 1, cornerRadius: 6 });
  // Flow 4 (WebUIController -> RecordParser): x = 644 - 110 = 534
  await callFigma("modify", { id: "3:98", x: 534, y: 598, width: 220, height: 44, fill: "#ffffff", stroke: "#94a3b8", strokeWeight: 1, cornerRadius: 6 });
  // Flow 8 (WebUIController -> QueryOrchestrator): x = 1460 - 110 = 1350
  await callFigma("modify", { id: "3:101", x: 1350, y: 598, width: 220, height: 44, fill: "#ffffff", stroke: "#94a3b8", strokeWeight: 1, cornerRadius: 6 });

  // Business Logic -> Persistence Layer (y=896 to 1048, center y = 972)
  // Flow 6 (RecordParser -> RelationalDB): x = 644 - 110 = 534
  await callFigma("modify", { id: "3:104", x: 534, y: 950, width: 220, height: 44, fill: "#ffffff", stroke: "#94a3b8", strokeWeight: 1, cornerRadius: 6 });
  // Flow 7 (PIIRedactor -> RelationalDB) [FIX 4]: x = 944 - 110 = 834
  await callFigma("modify", { id: "3:110", x: 834, y: 950, width: 220, height: 44, fill: "#ffffff", stroke: "#94a3b8", strokeWeight: 1, cornerRadius: 6 });
  // Flow 10 (QueryOrchestrator -> VectorDB): x = 1460 - 110 = 1350
  await callFigma("modify", { id: "3:107", x: 1350, y: 950, width: 220, height: 44, fill: "#ffffff", stroke: "#94a3b8", strokeWeight: 1, cornerRadius: 6 });

  // Persistence -> Database Layer (y=1248 to 1400, center y = 1324)
  // Flow 7 (RelationalDB -> PostgreSQL 16): x = 644 - 110 = 534
  await callFigma("modify", { id: "3:113", x: 534, y: 1302, width: 220, height: 44, fill: "#ffffff", stroke: "#94a3b8", strokeWeight: 1, cornerRadius: 6 });
  // Flow 11 (VectorDB -> Qdrant 1.9): x = 1460 - 120 = 1340
  await callFigma("modify", { id: "3:116", x: 1340, y: 1302, width: 240, height: 44, fill: "#ffffff", stroke: "#94a3b8", strokeWeight: 1, cornerRadius: 6 });
  console.log("8. Đã căn chỉnh mọi Inter-layer Flow Pills trên trục thẳng đứng đối xứng");

  // 11. Move Legend to y=1680, height=384 (clean multiple of 8, no excess gap)
  await callFigma("modify", {
    id: "3:125",
    x: 80,
    y: 1680,
    width: 1944,
    height: 384
  });
  console.log("9. Đã định vị Legend tại y=1680, height=384");

  console.log("=== HOÀN TẤT CHỈNH SỬA CẤU TRÚC FRAME A ===");
}

main().catch(console.error);
