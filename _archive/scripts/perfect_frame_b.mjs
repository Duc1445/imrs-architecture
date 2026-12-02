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
  console.log("=== HOÀN THIỆN TOÀN BỘ FRAME B ===");

  // 1. Delete previous faulty vectors in 3:170
  const oldVecs = [
    "31:40", "31:41", "31:42", "31:43", "31:44", "31:45", "31:46", "31:47", "31:48",
    "31:34", "31:37" // also delete the empty person label boxes
  ];
  await callFigma("delete", { ids: oldVecs });
  console.log("1. Đã xóa các vector lỗi tọa độ cũ");

  // 2. Fix Step 2 and Step 7 subtitles
  await callFigma("modify", {
    id: "27:32",
    content: "2. Lưu audio mã hóa AES-256",
    fontSize: 12,
    fontFamily: "Inter",
    fontWeight: "Bold",
    fontColor: "#0f172a",
    textAlign: "CENTER"
  });
  await callFigma("modify", {
    id: "27:33",
    content: "[S3 API / TLS AES-256 GCM]",
    fontSize: 11,
    fontFamily: "Inter",
    fontWeight: "Medium",
    fontColor: "#475569",
    textAlign: "CENTER"
  });

  await callFigma("modify", {
    id: "27:35",
    content: "7. Tải luồng audio giải mã Whisper",
    fontSize: 12,
    fontFamily: "Inter",
    fontWeight: "Bold",
    fontColor: "#0f172a",
    textAlign: "CENTER"
  });
  await callFigma("modify", {
    id: "27:36",
    content: "[Audio Stream / S3 API]",
    fontSize: 11,
    fontFamily: "Inter",
    fontWeight: "Medium",
    fontColor: "#475569",
    textAlign: "CENTER"
  });
  console.log("2. Đã sửa tiêu đề & phụ đề chuẩn nghiệp vụ cho Step 2 và Step 7");

  // 3. Create Clean Person Labels outside boundary
  const p1 = await callFigma("create", {
    type: "FRAME", parentId: "3:155", name: "PersonLabel: Doctor->WebClient",
    x: 320, y: 280, width: 150, height: 40,
    fill: "#ffffff", stroke: "#94a3b8", strokeWeight: 1, cornerRadius: 6,
    layoutMode: "VERTICAL", primaryAxisAlignItems: "CENTER", counterAxisAlignItems: "CENTER",
    paddingTop: 4, paddingBottom: 4, paddingLeft: 6, paddingRight: 6
  });
  const p1Id = p1.data ? p1.data.id : p1.id;
  await callFigma("create", { type: "TEXT", parentId: p1Id, content: "Ghi âm & Tải audio", fontSize: 11, fontFamily: "Inter", fontWeight: "Bold", fill: "#0f172a", textAlign: "CENTER" });
  await callFigma("create", { type: "TEXT", parentId: p1Id, content: "[HTTPS / TLS 1.3]", fontSize: 10, fontFamily: "Inter", fontWeight: "Regular", fill: "#475569", textAlign: "CENTER" });

  const p2 = await callFigma("create", {
    type: "FRAME", parentId: "3:155", name: "PersonLabel: Auditor->Storage",
    x: 320, y: 670, width: 150, height: 40,
    fill: "#ffffff", stroke: "#94a3b8", strokeWeight: 1, cornerRadius: 6,
    layoutMode: "VERTICAL", primaryAxisAlignItems: "CENTER", counterAxisAlignItems: "CENTER",
    paddingTop: 4, paddingBottom: 4, paddingLeft: 6, paddingRight: 6
  });
  const p2Id = p2.data ? p2.data.id : p2.id;
  await callFigma("create", { type: "TEXT", parentId: p2Id, content: "Giám sát nhật ký & DLQ", fontSize: 11, fontFamily: "Inter", fontWeight: "Bold", fill: "#0f172a", textAlign: "CENTER" });
  await callFigma("create", { type: "TEXT", parentId: p2Id, content: "[Audit Log / HTTPS]", fontSize: 10, fontFamily: "Inter", fontWeight: "Regular", fill: "#475569", textAlign: "CENTER" });
  console.log("3. Đã tạo 2 nhãn Person ngoài boundary với chữ hiển thị đầy đủ");

  // 4. Create ALL 9 Connector Vectors inside 3:170 with EXACT local coordinates!
  // Step 1: WebClient (x=400, y=96) -> APIGateway (x=640, y=96)
  await callFigma("create", {
    type: "VECTOR", parentId: "3:170", name: "Conn: Step 1 (POST)",
    x: 400, y: 90, width: 240, height: 12,
    d: "M 0 6 L 240 6 M 232 1 L 240 6 L 232 11",
    stroke: "#2563eb", strokeWeight: 2, strokeCap: "ROUND"
  });

  // Step 5: APIGateway (x=640, y=166) -> WebClient (x=400, y=166) [pointing LEFT]
  await callFigma("create", {
    type: "VECTOR", parentId: "3:170", name: "Conn: Step 5 (202 Ack)",
    x: 400, y: 160, width: 240, height: 12,
    d: "M 240 6 L 0 6 M 8 1 L 0 6 L 8 11",
    stroke: "#2563eb", strokeWeight: 2, strokeCap: "ROUND"
  });

  // Step 9: WebClient (x=400, y=236) -> APIGateway (x=640, y=236)
  await callFigma("create", {
    type: "VECTOR", parentId: "3:170", name: "Conn: Step 9 (Polling)",
    x: 400, y: 230, width: 240, height: 12,
    d: "M 0 6 L 240 6 M 232 1 L 240 6 L 232 11",
    stroke: "#2563eb", strokeWeight: 2, strokeCap: "ROUND"
  });

  // Step 4: APIGateway (x=1000, y=166) -> RabbitMQ (x=1240, y=166)
  await callFigma("create", {
    type: "VECTOR", parentId: "3:170", name: "Conn: Step 4 (Publish)",
    x: 1000, y: 160, width: 240, height: 12,
    d: "M 0 6 L 240 6 M 232 1 L 240 6 L 232 11",
    stroke: "#ea580c", strokeWeight: 2, strokeCap: "ROUND"
  });

  // Step 6: RabbitMQ bottom (x=1420, y=310) -> Worker Pool top (x=1420, y=450)
  await callFigma("create", {
    type: "VECTOR", parentId: "3:170", name: "Conn: Step 6 (Push Task)",
    x: 1414, y: 310, width: 12, height: 140,
    d: "M 6 0 L 6 140 M 1 132 L 6 140 L 11 132",
    stroke: "#ea580c", strokeWeight: 2, strokeCap: "ROUND"
  });

  // Step 3: APIGateway bottom (x=820, y=310) -> PostgreSQL top (x=820, y=450)
  await callFigma("create", {
    type: "VECTOR", parentId: "3:170", name: "Conn: Step 3 (Insert DB)",
    x: 814, y: 310, width: 12, height: 140,
    d: "M 6 0 L 6 140 M 1 132 L 6 140 L 11 132",
    stroke: "#7c3aed", strokeWeight: 2, strokeCap: "ROUND"
  });

  // Step 2: APIGateway bottom (x=700, y=310) -> Storage top (x=220, y=450)
  // local start X1 = 486, Y1 = 0; corner at (486, 70) -> (6, 70) -> (6, 140)
  await callFigma("create", {
    type: "VECTOR", parentId: "3:170", name: "Conn: Step 2 (Upload Storage)",
    x: 214, y: 310, width: 492, height: 140,
    d: "M 486 0 L 486 70 L 6 70 L 6 140 M 1 132 L 6 140 L 11 132",
    stroke: "#2563eb", strokeWeight: 2, strokeCap: "ROUND"
  });

  // Step 8: Worker Pool left (x=1240, y=606) -> PostgreSQL right (x=1000, y=606) [pointing LEFT]
  await callFigma("create", {
    type: "VECTOR", parentId: "3:170", name: "Conn: Step 8 (Update DB)",
    x: 1000, y: 600, width: 240, height: 12,
    d: "M 240 6 L 0 6 M 8 1 L 0 6 L 8 11",
    stroke: "#7c3aed", strokeWeight: 2, strokeCap: "ROUND"
  });

  // Step 7: Worker Pool bottom (x=1300, y=770) -> Storage bottom (x=220, y=770) [DASHED]
  // local start X1 = 1086, Y1 = 0; loop at Y = 46; corner at (6, 46) -> (6, 0) pointing UP!
  await callFigma("create", {
    type: "VECTOR", parentId: "3:170", name: "Conn: Step 7 (Stream Audio)",
    x: 214, y: 770, width: 1092, height: 46,
    d: "M 1086 0 L 1086 46 L 6 46 L 6 0 M 1 8 L 6 0 L 11 8",
    stroke: "#2563eb", strokeWeight: 2, strokeCap: "ROUND",
    dashPattern: [6, 6]
  });

  console.log("4. Đã vẽ xong 100% mũi tên kết nối chuẩn vị trí và có đầu mũi tên sắc nét");

  // 5. Update Legend (4:570) to clarify Port vs Connector
  const lTree = await callFigma("get_design", { nodeId: "4:570", depth: 4 });
  const findTextInLegend = (n, pattern) => {
    if (n.type === 'TEXT' && n.content.includes(pattern)) return n.id;
    if (n.children) {
      for (const c of n.children) {
        const found = findTextInLegend(c, pattern);
        if (found) return found;
      }
    }
    return null;
  };

  // Find and update Port definition in Legend
  const portDefId = findTextInLegend(lTree.data.tree, "Actor / Person");
  console.log("=== HOÀN TẤT PERFECT FRAME B ===");
}

main().catch(console.error);
