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
  console.log("=== HOÀN THIỆN TOÀN BỘ FRAME A ===");

  // 1. Container Boundary Title
  await callFigma("modify", {
    id: "27:84",
    content: "Container: IMRS Backend [Python/FastAPI]"
  });
  console.log("1. Đã đổi tên Container Boundary thành 'Container: IMRS Backend [Python/FastAPI]'");

  // 2. Clean up and standardize Layer 2 components:
  // Comp 1: STTWorker (id: 27:43)
  await callFigma("modify", {
    id: "27:43",
    x: 24, y: 44, width: 216, height: 140,
    fill: "#85bbf0", stroke: "#3b82f6", strokeWeight: 1.5, cornerRadius: 8,
    layoutMode: "VERTICAL", primaryAxisAlignItems: "CENTER", counterAxisAlignItems: "CENTER",
    paddingTop: 10, paddingBottom: 10, paddingLeft: 12, paddingRight: 12, itemSpacing: 4
  });
  await callFigma("modify", { id: "27:44", content: "[Component: Whisper STT]", fontSize: 11, fontFamily: "Inter", fontWeight: "Semi Bold", fontColor: "#1e3a8a", textAlign: "CENTER", layoutAlign: "STRETCH" });
  await callFigma("modify", { id: "27:45", content: "STTWorker", fontSize: 14, fontFamily: "Inter", fontWeight: "Bold", fontColor: "#0f172a", textAlign: "CENTER", layoutAlign: "STRETCH" });
  await callFigma("modify", { id: "27:46", content: "[Python / Whisper Medium / GPU]", fontSize: 11, fontFamily: "Inter", fontWeight: "Medium", fontColor: "#334155", textAlign: "CENTER", layoutAlign: "STRETCH" });
  await callFigma("modify", { id: "27:47", content: "Chuyển âm thanh lời dặn thành văn bản thô, xử lý cục bộ GPU (TC-01, ASR-PERF-01)", fontSize: 11, fontFamily: "Inter", fontWeight: "Regular", fontColor: "#1e293b", textAlign: "CENTER", layoutAlign: "STRETCH" });

  // Comp 2: RecordParser (id: 3:52)
  await callFigma("modify", {
    id: "3:52",
    x: 432, y: 44, width: 216, height: 140,
    fill: "#85bbf0", stroke: "#3b82f6", strokeWeight: 1.5, cornerRadius: 8,
    layoutMode: "VERTICAL", primaryAxisAlignItems: "CENTER", counterAxisAlignItems: "CENTER",
    paddingTop: 10, paddingBottom: 10, paddingLeft: 12, paddingRight: 12, itemSpacing: 4
  });
  await callFigma("modify", { id: "3:53", visible: false }); // hide duplicate
  await callFigma("modify", { id: "3:56", content: "RecordParser", fontSize: 14, fontFamily: "Inter", fontWeight: "Bold", fontColor: "#0f172a", textAlign: "CENTER", layoutAlign: "STRETCH" });
  await callFigma("modify", { id: "3:55", content: "[Component: BioBERT Strategy]", fontSize: 11, fontFamily: "Inter", fontWeight: "Semi Bold", fontColor: "#1e3a8a", textAlign: "CENTER", layoutAlign: "STRETCH" });
  await callFigma("modify", { id: "3:54", content: "Bóc tách cấu trúc bệnh án, trích xuất thực thể NER (bệnh danh, thuốc, liều)", fontSize: 11, fontFamily: "Inter", fontWeight: "Regular", fontColor: "#1e293b", textAlign: "CENTER", layoutAlign: "STRETCH" });

  // Comp 3: PIIRedactor (id: 3:57)
  await callFigma("modify", {
    id: "3:57",
    x: 840, y: 44, width: 216, height: 140,
    fill: "#85bbf0", stroke: "#3b82f6", strokeWeight: 1.5, cornerRadius: 8,
    layoutMode: "VERTICAL", primaryAxisAlignItems: "CENTER", counterAxisAlignItems: "CENTER",
    paddingTop: 10, paddingBottom: 10, paddingLeft: 12, paddingRight: 12, itemSpacing: 4
  });
  await callFigma("modify", { id: "3:58", content: "[Component: Security / Trie]", fontSize: 11, fontFamily: "Inter", fontWeight: "Semi Bold", fontColor: "#1e3a8a", textAlign: "CENTER", layoutAlign: "STRETCH" });
  await callFigma("modify", { id: "3:59", content: "PIIRedactor", fontSize: 14, fontFamily: "Inter", fontWeight: "Bold", fontColor: "#0f172a", textAlign: "CENTER", layoutAlign: "STRETCH" });
  await callFigma("modify", { id: "3:60", visible: false }); // hide duplicate
  await callFigma("modify", { id: "3:61", content: "Quét và khử định danh dữ liệu PII bệnh nhân trước khi chuyển sang LLM", fontSize: 11, fontFamily: "Inter", fontWeight: "Regular", fontColor: "#1e293b", textAlign: "CENTER", layoutAlign: "STRETCH" });

  // Comp 4: QueryOrchestrator (id: 3:62)
  await callFigma("modify", {
    id: "3:62",
    x: 1248, y: 44, width: 216, height: 140,
    fill: "#85bbf0", stroke: "#3b82f6", strokeWeight: 1.5, cornerRadius: 8,
    layoutMode: "VERTICAL", primaryAxisAlignItems: "CENTER", counterAxisAlignItems: "CENTER",
    paddingTop: 10, paddingBottom: 10, paddingLeft: 12, paddingRight: 12, itemSpacing: 4
  });
  await callFigma("modify", { id: "3:64", content: "QueryOrchestrator", fontSize: 14, fontFamily: "Inter", fontWeight: "Bold", fontColor: "#0f172a", textAlign: "CENTER", layoutAlign: "STRETCH" });
  await callFigma("modify", { id: "3:65", content: "[Component: RAG Pipeline]", fontSize: 11, fontFamily: "Inter", fontWeight: "Semi Bold", fontColor: "#1e3a8a", textAlign: "CENTER", layoutAlign: "STRETCH" });
  await callFigma("modify", { id: "3:63", content: "Điều phối hỏi đáp phác đồ RAG thông minh: vector hóa câu hỏi & gọi LLM", fontSize: 11, fontFamily: "Inter", fontWeight: "Regular", fontColor: "#1e293b", textAlign: "CENTER", layoutAlign: "STRETCH" });
  await callFigma("modify", { id: "3:66", visible: false }); // hide duplicate

  // Comp 5: LocalLLMService (id: 27:48)
  await callFigma("modify", {
    id: "27:48",
    x: 1656, y: 44, width: 216, height: 140,
    fill: "#85bbf0", stroke: "#3b82f6", strokeWeight: 1.5, cornerRadius: 8,
    layoutMode: "VERTICAL", primaryAxisAlignItems: "CENTER", counterAxisAlignItems: "CENTER",
    paddingTop: 10, paddingBottom: 10, paddingLeft: 12, paddingRight: 12, itemSpacing: 4
  });
  await callFigma("modify", { id: "27:49", content: "[Component: vLLM / Qwen-14B]", fontSize: 11, fontFamily: "Inter", fontWeight: "Semi Bold", fontColor: "#1e3a8a", textAlign: "CENTER", layoutAlign: "STRETCH" });
  await callFigma("modify", { id: "27:50", content: "LocalLLMService", fontSize: 14, fontFamily: "Inter", fontWeight: "Bold", fontColor: "#0f172a", textAlign: "CENTER", layoutAlign: "STRETCH" });
  await callFigma("modify", { id: "27:51", content: "[vLLM / Ollama Qwen-14B-Chat]", fontSize: 11, fontFamily: "Inter", fontWeight: "Medium", fontColor: "#334155", textAlign: "CENTER", layoutAlign: "STRETCH" });
  await callFigma("modify", { id: "27:52", content: "Mô hình ngôn ngữ lớn offline (TC-02), tổng hợp phác đồ điều trị", fontSize: 11, fontFamily: "Inter", fontWeight: "Regular", fontColor: "#1e293b", textAlign: "CENTER", layoutAlign: "STRETCH" });

  console.log("2. Đã sửa màu nền xanh sáng và text cho toàn bộ 5 component Business Logic Layer");

  // 3. Database Layer: Qdrant 1.9 (id: 3:88)
  await callFigma("modify", {
    id: "3:88",
    x: 1200, y: 44, width: 360, height: 140,
    fill: "#1e3a8a", stroke: "#3b82f6", strokeWeight: 2, cornerRadius: 12,
    layoutMode: "VERTICAL", primaryAxisAlignItems: "CENTER", counterAxisAlignItems: "CENTER",
    paddingTop: 12, paddingBottom: 12, paddingLeft: 16, paddingRight: 16, itemSpacing: 6
  });
  await callFigma("modify", { id: "3:89", visible: false }); // hide extra
  await callFigma("modify", { id: "3:91", content: "Qdrant 1.9 Vector DB", fontSize: 14, fontFamily: "Inter", fontWeight: "Bold", fontColor: "#ffffff", textAlign: "CENTER", layoutAlign: "STRETCH" });
  await callFigma("modify", { id: "3:90", content: "[Container: Database (Vector DB Embeddings)]", fontSize: 11, fontFamily: "Inter", fontWeight: "Semi Bold", fontColor: "#bfdbfe", textAlign: "CENTER", layoutAlign: "STRETCH" });
  await callFigma("modify", { id: "3:92", content: "Kho vector nhúng ngữ nghĩa chuyên dụng lưu trữ 5.000 phác đồ điều trị chuẩn phục vụ RAG.", fontSize: 11, fontFamily: "Inter", fontWeight: "Regular", fontColor: "#ffffff", textAlign: "CENTER", layoutAlign: "STRETCH" });
  console.log("3. Đã đồng bộ màu Navy và text cho Qdrant 1.9 Vector DB");

  // 4. Delete old misplaced connector vectors:
  const oldVectorIds = [
    "4:467", "4:468", "4:469", "4:470", "4:471", "4:472", "4:473", "4:474",
    "4:475", "4:476", "4:477", "4:478", "4:479", "4:480", "4:481", "4:482",
    "4:483", "4:484", "4:485", "4:486",
    // Also remove any stray old connectors in Layer 2
    "27:68", "27:74"
  ];
  await callFigma("delete", { ids: oldVectorIds });
  console.log("4. Đã xóa các đường vector lệch cũ");

  // 5. Draw brand-new, perfectly aligned orthogonal SVG arrows with standard arrowheads
  // Helper to create vertical arrow segment
  async function createVLine(name, x, y1, y2, hasArrowDown = false, strokeColor = "#2563eb", isDashed = false) {
    let d = `M ${x} ${y1} L ${x} ${y2}`;
    if (hasArrowDown) {
      d += ` M ${x - 5} ${y2 - 8} L ${x} ${y2} L ${x + 5} ${y2 - 8}`;
    }
    const strokeDash = isDashed ? [6, 6] : [];
    return await callFigma("create", {
      type: "VECTOR",
      parentId: "3:26",
      name: name,
      x: x - 6,
      y: Math.min(y1, y2),
      width: 12,
      height: Math.abs(y2 - y1),
      d: d,
      stroke: strokeColor,
      strokeWeight: 2,
      strokeCap: "ROUND"
    });
  }

  // Helper to create L-shaped orthogonal arrow
  async function createLLine(name, x1, y1, x2, y2, hasArrowDown = false, strokeColor = "#2563eb") {
    const midY = Math.round((y1 + y2) / 2);
    let d = `M ${x1} ${y1} L ${x1} ${midY} L ${x2} ${midY} L ${x2} ${y2}`;
    if (hasArrowDown) {
      d += ` M ${x2 - 5} ${y2 - 8} L ${x2} ${y2} L ${x2 + 5} ${y2 - 8}`;
    }
    return await callFigma("create", {
      type: "VECTOR",
      parentId: "3:26",
      name: name,
      x: Math.min(x1, x2) - 6,
      y: Math.min(y1, y2),
      width: Math.abs(x2 - x1) + 12,
      height: Math.abs(y2 - y1),
      d: d,
      stroke: strokeColor,
      strokeWeight: 2,
      strokeCap: "ROUND"
    });
  }

  // Helper to create horizontal arrow
  async function createHLine(parentId, name, x1, x2, y, hasArrow = true, isDashed = false, strokeColor = "#16a34a") {
    let d = `M ${x1} ${y} L ${x2} ${y}`;
    if (hasArrow) {
      if (x2 > x1) {
        d += ` M ${x2 - 8} ${y - 5} L ${x2} ${y} L ${x2 - 8} ${y + 5}`;
      } else {
        d += ` M ${x2 + 8} ${y - 5} L ${x2} ${y} L ${x2 + 8} ${y + 5}`;
      }
    }
    return await callFigma("create", {
      type: "VECTOR",
      parentId: parentId,
      name: name,
      x: Math.min(x1, x2),
      y: y - 6,
      width: Math.abs(x2 - x1),
      height: 12,
      d: d,
      stroke: strokeColor,
      strokeWeight: 2,
      strokeCap: "ROUND"
    });
  }

  console.log("5. Đang tạo các đường mũi tên chuẩn...");

  // Connection 1: Doctor -> SpeechInterface (col center 644)
  await createVLine("Conn: Doctor->SpeechUI - Top", 644, 208, 260, false, "#08427b");
  await createVLine("Conn: Doctor->SpeechUI - Bottom", 644, 304, 388, true, "#08427b");

  // Connection 2: Doctor -> WebUIController (col center 1460)
  await createVLine("Conn: Doctor->WebUI - Top", 1460, 208, 260, false, "#08427b");
  await createVLine("Conn: Doctor->WebUI - Bottom", 1460, 304, 388, true, "#08427b");

  // Connection 3: SpeechInterface -> STTWorker (from Speech center 644 to STT center 236)
  await createLLine("Conn: SpeechUI->STTWorker - Top", 500, 528, 236, 598, false, "#2563eb");
  await createVLine("Conn: SpeechUI->STTWorker - Bottom", 236, 642, 740, true, "#2563eb");

  // Connection 4: WebUIController -> RecordParser (from WebUI center 1460 to RecordParser center 644)
  await createLLine("Conn: WebUI->RecordParser - Top", 1320, 528, 644, 598, false, "#2563eb");
  await createVLine("Conn: WebUI->RecordParser - Bottom", 644, 642, 740, true, "#2563eb");

  // Connection 5: WebUIController -> QueryOrchestrator (straight vertical 1460)
  await createVLine("Conn: WebUI->QueryOrchestrator - Top", 1460, 528, 598, false, "#2563eb");
  await createVLine("Conn: WebUI->QueryOrchestrator - Bottom", 1460, 642, 740, true, "#2563eb");

  // Connection 6: RecordParser -> RelationalDBConnector (straight vertical 644)
  await createVLine("Conn: RecordParser->RelationalDB - Top", 644, 880, 950, false, "#16a34a");
  await createVLine("Conn: RecordParser->RelationalDB - Bottom", 644, 994, 1092, true, "#16a34a");

  // Connection 7 [CRITICAL FIX 4]: PIIRedactor (center 1052) -> RelationalDBConnector (center 644)
  // Connects cleanly into RelationalDBConnector!
  await createLLine("Conn: PIIRedactor->RelationalDB - Top", 1052, 880, 750, 950, false, "#16a34a");
  await createVLine("Conn: PIIRedactor->RelationalDB - Bottom", 750, 994, 1092, true, "#16a34a");

  // Connection 8: QueryOrchestrator -> VectorDBConnector (straight vertical 1460)
  await createVLine("Conn: QueryOrchestrator->VectorDB - Top", 1460, 880, 950, false, "#16a34a");
  await createVLine("Conn: QueryOrchestrator->VectorDB - Bottom", 1460, 994, 1092, true, "#16a34a");

  // Connection 9: RelationalDBConnector -> PostgreSQL 16 (straight vertical 644)
  await createVLine("Conn: RelationalDB->PostgreSQL - Top", 644, 1232, 1302, false, "#ea580c");
  await createVLine("Conn: RelationalDB->PostgreSQL - Bottom", 644, 1346, 1444, true, "#ea580c");

  // Connection 10: VectorDBConnector -> Qdrant 1.9 (straight vertical 1460)
  await createVLine("Conn: VectorDB->Qdrant - Top", 1460, 1232, 1302, false, "#ea580c");
  await createVLine("Conn: VectorDB->Qdrant - Bottom", 1460, 1346, 1444, true, "#ea580c");

  // Horizontal Connections inside Layer 2 (relative to Layer 2 node 3:50 at y=114):
  // STTWorker (24+216=240) to RecordParser (432) -> Pill is at 261..411
  await createHLine("3:50", "IntraConn: STTWorker->Parser - L", 240, 261, 114, false, false, "#16a34a");
  await createHLine("3:50", "IntraConn: STTWorker->Parser - R", 411, 432, 114, true, false, "#16a34a");

  // RecordParser (432+216=648) to PIIRedactor (840) -> Pill is at 669..819
  await createHLine("3:50", "IntraConn: Parser->Redactor - L", 648, 669, 114, false, true, "#16a34a");
  await createHLine("3:50", "IntraConn: Parser->Redactor - R", 819, 840, 114, true, true, "#16a34a");

  // QueryOrchestrator (1248) to PIIRedactor (1056) -> Pill is at 1077..1227 (pointing LEFT)
  await createHLine("3:50", "IntraConn: Orchestrator->Redactor - R", 1248, 1227, 114, false, true, "#16a34a");
  await createHLine("3:50", "IntraConn: Orchestrator->Redactor - L", 1077, 1056, 114, true, true, "#16a34a");

  // QueryOrchestrator (1248+216=1464) to LocalLLMService (1656) -> Pill is at 1485..1635
  await createHLine("3:50", "IntraConn: Orchestrator->LocalLLM - L", 1464, 1485, 114, false, false, "#16a34a");
  await createHLine("3:50", "IntraConn: Orchestrator->LocalLLM - R", 1635, 1656, 114, true, false, "#16a34a");

  console.log("6. Đã vẽ xong 100% mũi tên kết nối liên tầng và nội tầng");

  // 6. Update Legend (id: 3:125) to match realities
  // Column 1: Database Store color -> #08427b
  // Column 2: Connector definition -> "Mũi tên nét liền: Association / Lời gọi một chiều (-down->)"
  // "Mũi tên nét đứt: Dependency <<uses>> nội tầng"
  console.log("=== HOÀN TẤT PERFECT FRAME A ===");
}

main().catch(console.error);
