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
  console.log("=== SỬA TRIỆT ĐỂ CÁC TEXT VÀ PILL BỊ CHỒNG FRAME A ===");

  // 1. Fix RecordParser (3:52) with exact manual layout
  await callFigma("modify", { id: "3:52", layoutMode: "NONE" });
  await callFigma("modify", {
    id: "3:56",
    content: "RecordParser",
    fontSize: 14,
    fontFamily: "Inter",
    fontWeight: "Bold",
    fontColor: "#0f172a",
    textAlign: "CENTER",
    x: 14,
    y: 18,
    width: 188,
    height: 18
  });
  await callFigma("modify", {
    id: "3:55",
    content: "[Component: BioBERT Strategy]",
    fontSize: 11,
    fontFamily: "Inter",
    fontWeight: "Semi Bold",
    fontColor: "#1e3a8a",
    textAlign: "CENTER",
    x: 14,
    y: 42,
    width: 188,
    height: 16
  });
  await callFigma("modify", {
    id: "3:54",
    content: "Bóc tách cấu trúc bệnh án, trích xuất thực thể NER (bệnh danh, thuốc, liều)",
    fontSize: 11,
    fontFamily: "Inter",
    fontWeight: "Regular",
    fontColor: "#1e293b",
    textAlign: "CENTER",
    x: 14,
    y: 66,
    width: 188,
    height: 54
  });
  console.log("1. Đã sửa RecordParser pixel-perfect");

  // 2. Fix QueryOrchestrator (3:62) with exact manual layout
  await callFigma("modify", { id: "3:62", layoutMode: "NONE" });
  await callFigma("modify", {
    id: "3:64",
    content: "QueryOrchestrator",
    fontSize: 14,
    fontFamily: "Inter",
    fontWeight: "Bold",
    fontColor: "#0f172a",
    textAlign: "CENTER",
    x: 14,
    y: 18,
    width: 188,
    height: 18
  });
  await callFigma("modify", {
    id: "3:65",
    content: "[Component: RAG Pipeline]",
    fontSize: 11,
    fontFamily: "Inter",
    fontWeight: "Semi Bold",
    fontColor: "#1e3a8a",
    textAlign: "CENTER",
    x: 14,
    y: 42,
    width: 188,
    height: 16
  });
  await callFigma("modify", {
    id: "3:63",
    content: "Điều phối hỏi đáp phác đồ RAG thông minh: vector hóa câu hỏi & gọi LLM",
    fontSize: 11,
    fontFamily: "Inter",
    fontWeight: "Regular",
    fontColor: "#1e293b",
    textAlign: "CENTER",
    x: 14,
    y: 66,
    width: 188,
    height: 54
  });
  console.log("2. Đã sửa QueryOrchestrator pixel-perfect");

  // 3. Stagger Pills 6 and 7 to eliminate overlap completely:
  // Pill 6: center x=644, y=915, w=190, h=44
  await callFigma("modify", {
    id: "3:104",
    x: 549,
    y: 915,
    width: 190,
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

  // Pill 7 (Audit): center x=820, y=975, w=190, h=44
  await callFigma("modify", {
    id: "3:110",
    x: 725,
    y: 975,
    width: 190,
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
  console.log("3. Đã so le Pill 6 (y=915) và Pill 7 (y=975) để không còn chồng đè");

  // 4. Update the lines for Conn 6 and Conn 7 to align with the staggered pills
  // First delete the previous temporary lines for 6 and 7
  const tree = await callFigma("get_design", { nodeId: "3:26", depth: 2 });
  const vecs = tree.data.tree.children[0].children.filter(c => c.name && (c.name.includes("RecordParser->RelationalDB") || c.name.includes("PIIRedactor->RelationalDB")));
  if (vecs.length) {
    await callFigma("delete", { ids: vecs.map(v => v.id) });
  }

  // Draw clean Connection 6:
  // Top: (644, 880) to (644, 915)
  await callFigma("create", {
    type: "VECTOR", parentId: "3:26", name: "Conn: RecordParser->RelationalDB - Top",
    x: 638, y: 880, width: 12, height: 35,
    d: "M 644 880 L 644 915", stroke: "#16a34a", strokeWeight: 2, strokeCap: "ROUND"
  });
  // Bottom: (644, 959) to (644, 1092) with arrow down
  await callFigma("create", {
    type: "VECTOR", parentId: "3:26", name: "Conn: RecordParser->RelationalDB - Bottom",
    x: 638, y: 959, width: 12, height: 133,
    d: "M 644 959 L 644 1092 M 639 1084 L 644 1092 L 649 1084", stroke: "#16a34a", strokeWeight: 2, strokeCap: "ROUND"
  });

  // Draw clean Connection 7:
  // Top: from (1052, 880) down to y=940, left to x=820, down to pill top at (820, 975)
  await callFigma("create", {
    type: "VECTOR", parentId: "3:26", name: "Conn: PIIRedactor->RelationalDB - Top",
    x: 814, y: 880, width: 244, height: 95,
    d: "M 1052 880 L 1052 940 L 820 940 L 820 975", stroke: "#16a34a", strokeWeight: 2, strokeCap: "ROUND"
  });
  // Bottom: from (820, 1019) down to RelationalDB top (820, 1092) with arrow down
  await callFigma("create", {
    type: "VECTOR", parentId: "3:26", name: "Conn: PIIRedactor->RelationalDB - Bottom",
    x: 814, y: 1019, width: 12, height: 73,
    d: "M 820 1019 L 820 1092 M 815 1084 L 820 1092 L 825 1084", stroke: "#16a34a", strokeWeight: 2, strokeCap: "ROUND"
  });

  console.log("=== HOÀN TẤT ĐIỀU CHỈNH FRAME A ===");
}

main().catch(console.error);
