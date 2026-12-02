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
  console.log("=== TINH CHỈNH CHI TIẾT CUỐI CÙNG FRAME A ===");

  // 1. Delete stray frames 27:65 and 27:71 in Layer 2
  await callFigma("delete", { ids: ["27:65", "27:71", "3:53", "3:66", "3:60", "3:89", "3:86"] });
  console.log("1. Đã xóa các frame rác/thừa");

  // 2. Fix RecordParser (3:52) child layout and text
  await callFigma("modify", {
    id: "3:52",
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
  await callFigma("modify", { id: "3:55", content: "[Component: BioBERT Strategy]", fontSize: 11, fontFamily: "Inter", fontWeight: "Semi Bold", fontColor: "#1e3a8a", textAlign: "CENTER", layoutAlign: "STRETCH" });
  await callFigma("modify", { id: "3:54", content: "Bóc tách cấu trúc bệnh án, trích xuất thực thể NER (bệnh danh, thuốc, liều)", fontSize: 11, fontFamily: "Inter", fontWeight: "Regular", fontColor: "#1e293b", textAlign: "CENTER", layoutAlign: "STRETCH" });

  // 3. Fix QueryOrchestrator (3:62) child layout and text
  await callFigma("modify", {
    id: "3:62",
    layoutMode: "VERTICAL",
    primaryAxisAlignItems: "CENTER",
    counterAxisAlignItems: "CENTER",
    paddingTop: 10,
    paddingBottom: 10,
    paddingLeft: 12,
    paddingRight: 12,
    itemSpacing: 4
  });
  await callFigma("modify", { id: "3:64", content: "QueryOrchestrator", fontSize: 14, fontFamily: "Inter", fontWeight: "Bold", fontColor: "#0f172a", textAlign: "CENTER", layoutAlign: "STRETCH" });
  await callFigma("modify", { id: "3:65", content: "[Component: RAG Pipeline]", fontSize: 11, fontFamily: "Inter", fontWeight: "Semi Bold", fontColor: "#1e3a8a", textAlign: "CENTER", layoutAlign: "STRETCH" });
  await callFigma("modify", { id: "3:63", content: "Điều phối hỏi đáp phác đồ RAG thông minh: vector hóa câu hỏi & gọi LLM", fontSize: 11, fontFamily: "Inter", fontWeight: "Regular", fontColor: "#1e293b", textAlign: "CENTER", layoutAlign: "STRETCH" });

  // 4. Clean up Flow Pills in Layer 2:
  // (5) Khử PII (3:119)
  await callFigma("modify", {
    id: "3:119",
    x: 669,
    y: 92,
    width: 150,
    height: 44,
    fill: "#ffffff",
    stroke: "#94a3b8",
    strokeWeight: 1,
    cornerRadius: 6,
    layoutMode: "VERTICAL",
    primaryAxisAlignItems: "CENTER",
    counterAxisAlignItems: "CENTER",
    paddingTop: 4,
    paddingBottom: 4,
    paddingLeft: 8,
    paddingRight: 8,
    itemSpacing: 2
  });
  await callFigma("modify", { id: "3:120", content: "(5) Khử PII", fontSize: 12, fontFamily: "Inter", fontWeight: "Bold", fontColor: "#0f172a", textAlign: "CENTER", layoutAlign: "STRETCH" });
  await callFigma("modify", { id: "3:121", content: "[<<uses>> Call]", fontSize: 11, fontFamily: "Inter", fontWeight: "Medium", fontColor: "#475569", textAlign: "CENTER", layoutAlign: "STRETCH" });

  // (9) Lọc PII (3:122)
  await callFigma("modify", {
    id: "3:122",
    x: 1077,
    y: 92,
    width: 150,
    height: 44,
    fill: "#ffffff",
    stroke: "#94a3b8",
    strokeWeight: 1,
    cornerRadius: 6,
    layoutMode: "VERTICAL",
    primaryAxisAlignItems: "CENTER",
    counterAxisAlignItems: "CENTER",
    paddingTop: 4,
    paddingBottom: 4,
    paddingLeft: 8,
    paddingRight: 8,
    itemSpacing: 2
  });
  await callFigma("modify", { id: "3:123", content: "(9) Lọc PII", fontSize: 12, fontFamily: "Inter", fontWeight: "Bold", fontColor: "#0f172a", textAlign: "CENTER", layoutAlign: "STRETCH" });
  await callFigma("modify", { id: "3:124", content: "[<<uses>> Call]", fontSize: 11, fontFamily: "Inter", fontWeight: "Medium", fontColor: "#475569", textAlign: "CENTER", layoutAlign: "STRETCH" });

  // (12) Sinh lời dặn (27:56)
  await callFigma("modify", {
    id: "27:56",
    x: 1485,
    y: 92,
    width: 150,
    height: 44,
    fill: "#ffffff",
    stroke: "#94a3b8",
    strokeWeight: 1,
    cornerRadius: 6,
    layoutMode: "VERTICAL",
    primaryAxisAlignItems: "CENTER",
    counterAxisAlignItems: "CENTER",
    paddingTop: 4,
    paddingBottom: 4,
    paddingLeft: 8,
    paddingRight: 8,
    itemSpacing: 2
  });
  await callFigma("modify", { id: "27:57", content: "(12) Sinh lời dặn", fontSize: 12, fontFamily: "Inter", fontWeight: "Bold", fontColor: "#0f172a", textAlign: "CENTER", layoutAlign: "STRETCH" });
  await callFigma("modify", { id: "27:58", content: "[Inference API]", fontSize: 11, fontFamily: "Inter", fontWeight: "Medium", fontColor: "#475569", textAlign: "CENTER", layoutAlign: "STRETCH" });

  // 5. Flow 7 Pill (3:110) - center at x=750 (640..860)
  await callFigma("modify", {
    id: "3:110",
    x: 640,
    y: 950,
    width: 220,
    height: 44,
    fill: "#ffffff",
    stroke: "#94a3b8",
    strokeWeight: 1,
    cornerRadius: 6,
    layoutMode: "VERTICAL",
    primaryAxisAlignItems: "CENTER",
    counterAxisAlignItems: "CENTER",
    paddingTop: 4,
    paddingBottom: 4,
    paddingLeft: 8,
    paddingRight: 8,
    itemSpacing: 2
  });

  // 6. Legend (3:125) text updates
  await callFigma("modify", { id: "4:505", content: "Database Store (PostgreSQL / Qdrant)" });
  await callFigma("modify", { id: "4:506", content: "Kho dữ liệu bền vững (Cơ sở dữ liệu ngoài container)" });
  // Find database swatch in legend (4:503 or 4:504)
  const lSwatches = ["4:503", "4:504"];
  for (const sid of lSwatches) {
    try {
      await callFigma("modify", { id: sid, fill: "#08427b", stroke: "#3b82f6" });
    } catch (e) {}
  }
  await callFigma("modify", { id: "4:517", content: "Mũi tên nét liền: Association (-down->)" });
  await callFigma("modify", { id: "4:518", content: "Lời gọi một chiều giữa các layer; màu mũi tên theo layer nguồn" });
  await callFigma("modify", { id: "4:522", content: "Mũi tên nét đứt: Dependency (..>)" });
  await callFigma("modify", { id: "4:523", content: "Phụ thuộc nội tầng (<<uses>> Khử định danh PII / In-process)" });

  console.log("=== HOÀN TẤT TINH CHỈNH CUỐI CÙNG FRAME A ===");
}

main().catch(console.error);
