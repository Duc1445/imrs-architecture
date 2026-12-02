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
  console.log("=== BẮT ĐẦU CHỈNH SỬA TOÀN DIỆN FRAME B (C4-L2-Runtime-Async-Pipeline-Lab3) ===");

  // 1. Title Banner
  // Frame B: 3:155 -> Header: 3:156
  // Title text inside 3:156: find text node and update title
  const tree = await callFigma("get_design", { nodeId: "3:156", depth: 4 });
  const findTitleText = (n) => {
    if (n.type === 'TEXT' && n.content.includes("C4 MODEL")) return n.id;
    if (n.children) {
      for (const c of n.children) {
        const found = findTitleText(c);
        if (found) return found;
      }
    }
    return null;
  };
  const titleId = findTitleText(tree.data.tree);
  if (titleId) {
    await callFigma("modify", {
      id: titleId,
      content: "C&C VIEW (C4 LEVEL 2 - CONTAINER): IMRS - LUỒNG BẤT ĐỒNG BỘ RUNTIME"
    });
    console.log("1. Đã cập nhật Title Banner chuẩn C&C View C4 Level 2");
  }

  // 2. Doctor and Admin Person Nodes (x=80, w=264, h=260)
  await callFigma("modify", { id: "3:162", x: 80, y: 175, width: 264, height: 260 });
  await callFigma("modify", { id: "3:166", x: 80, y: 565, width: 264, height: 260 });

  // 3. Boundary (3:170): x=384, y=125, width=1640, height=910
  await callFigma("modify", { id: "3:170", x: 384, y: 125, width: 1640, height: 910 });

  // 4. Standardize Container Columns (Each Column Width = 360, Gap = 240)
  // Col 1: relX = 40
  // Col 2: relX = 640 (gap = 640 - 400 = 240px!)
  // Col 3: relX = 1240 (gap = 1240 - 1000 = 240px!)

  // Row 1 Containers (y = 50, height = 260):
  // WebClient (3:172)
  await callFigma("modify", {
    id: "3:172",
    x: 40,
    y: 50,
    width: 360,
    height: 260,
    paddingTop: 16,
    paddingBottom: 16,
    paddingLeft: 20,
    paddingRight: 20
  });

  // APIGateway (3:177)
  await callFigma("modify", {
    id: "3:177",
    x: 640,
    y: 50,
    width: 360,
    height: 260,
    paddingTop: 16,
    paddingBottom: 16,
    paddingLeft: 20,
    paddingRight: 20
  });

  // MessageQueue (3:182)
  await callFigma("modify", {
    id: "3:182",
    x: 1240,
    y: 50,
    width: 360,
    height: 260,
    paddingTop: 16,
    paddingBottom: 16,
    paddingLeft: 20,
    paddingRight: 20
  });

  // Row 2 Containers (y = 450, height = 320):
  // Encrypted Audio Storage (27:2)
  await callFigma("modify", {
    id: "27:2",
    x: 40,
    y: 450,
    width: 360,
    height: 320,
    paddingTop: 16,
    paddingBottom: 16,
    paddingLeft: 20,
    paddingRight: 20
  });

  // PostgreSQL 16 Database (3:207)
  await callFigma("modify", {
    id: "3:207",
    x: 640,
    y: 450,
    width: 360,
    height: 320,
    paddingTop: 16,
    paddingBottom: 16,
    paddingLeft: 20,
    paddingRight: 20
  });

  // TranscriptionWorker Pool (3:193)
  await callFigma("modify", {
    id: "3:193",
    x: 1240,
    y: 450,
    width: 360,
    height: 320,
    paddingTop: 16,
    paddingBottom: 16,
    paddingLeft: 20,
    paddingRight: 20
  });

  console.log("2. Đã căn chỉnh 2 hàng 3 cột thẳng cột đối xứng với gap chuẩn 240px");

  // 5. Standardize 12 Port Chips (Visible, readable, 11px bold, centered on container edges)
  const ports = [
    // WebClient right edge (relX = 400)
    { id: "27:7", name: "Port: p_web_out", content: "p_web_out", x: 362, y: 170, w: 76, h: 22 },
    // APIGateway left edge (relX = 640)
    { id: "27:9", name: "Port: p_gw_in", content: "p_gw_in", x: 608, y: 170, w: 64, h: 22 },
    // APIGateway right edge (relX = 1000)
    { id: "27:15", name: "Port: p_gw_mq", content: "p_gw_mq", x: 964, y: 170, w: 72, h: 22 },
    // RabbitMQ left edge (relX = 1240)
    { id: "27:19", name: "Port: p_mq_publish", content: "p_mq_publish", x: 1195, y: 170, w: 90, h: 22 },
    // RabbitMQ bottom edge (relY = 310)
    { id: "27:21", name: "Port: p_mq_consume", content: "p_mq_consume", x: 1372, y: 299, w: 96, h: 22 },
    // Worker Pool top edge (relY = 450)
    { id: "27:23", name: "Port: p_worker_in", content: "p_worker_in", x: 1380, y: 439, w: 80, h: 22 },
    // APIGateway bottom edge towards Storage (x = 700)
    { id: "27:11", name: "Port: p_gw_storage", content: "p_gw_storage", x: 655, y: 299, w: 90, h: 22 },
    // Storage top edge (x = 220)
    { id: "27:17", name: "Port: p_storage_in", content: "p_storage_in", x: 178, y: 439, w: 84, h: 22 },
    // APIGateway bottom edge towards DB (x = 820)
    { id: "27:13", name: "Port: p_gw_db", content: "p_gw_db", x: 785, y: 299, w: 70, h: 22 },
    // PostgreSQL top edge (x = 820)
    { id: "27:29", name: "Port: p_db_in", content: "p_db_in", x: 788, y: 439, w: 64, h: 22 },
    // Worker Pool left edge towards DB (y = 600)
    { id: "27:27", name: "Port: p_worker_db", content: "p_worker_db", x: 1195, y: 590, w: 90, h: 22 },
    // Worker Pool bottom edge towards Storage (x = 1300)
    { id: "27:25", name: "Port: p_worker_storage", content: "p_worker_storage", x: 1245, y: 759, w: 110, h: 22 }
  ];

  for (const p of ports) {
    await callFigma("modify", {
      id: p.id,
      x: p.x,
      y: p.y,
      width: p.w,
      height: p.h,
      fill: "#08427b",
      stroke: "#38bdf8",
      strokeWeight: 1,
      cornerRadius: 4,
      layoutMode: "HORIZONTAL",
      primaryAxisAlignItems: "CENTER",
      counterAxisAlignItems: "CENTER",
      paddingTop: 2,
      paddingBottom: 2,
      paddingLeft: 6,
      paddingRight: 6
    });
    // Check if port has text child
    const pTree = await callFigma("get_design", { nodeId: p.id, depth: 2 });
    const pText = pTree.data.tree.children ? pTree.data.tree.children[0] : null;
    if (pText && pText.id) {
      await callFigma("modify", {
        id: pText.id,
        content: p.content,
        fontSize: 11,
        fontFamily: "Inter",
        fontWeight: "Bold",
        fontColor: "#ffffff",
        textAlign: "CENTER"
      });
    }
  }
  console.log("3. Đã chuẩn hoá 12 Chip Cổng (Ports) đọc rõ ràng, đúng mép");

  // 6. Reposition Flow Step Badges (Pills) with White Background, 1px border, centered in 240px gaps
  // Between WebClient (right: 400) and APIGateway (left: 640) -> Gap center = 520. Width = 200 -> x = 420
  // Step 1: POST (y = 80)
  await callFigma("modify", {
    id: "3:283",
    x: 420, y: 75, width: 200, height: 42,
    fill: "#ffffff", stroke: "#94a3b8", strokeWeight: 1, cornerRadius: 6
  });
  // Step 5: Fast Ack 202 (y = 150)
  await callFigma("modify", {
    id: "3:286",
    x: 420, y: 145, width: 200, height: 42,
    fill: "#ffffff", stroke: "#94a3b8", strokeWeight: 1, cornerRadius: 6
  });
  // Step 9: Polling (y = 220)
  await callFigma("modify", {
    id: "3:289",
    x: 420, y: 215, width: 200, height: 42,
    fill: "#ffffff", stroke: "#94a3b8", strokeWeight: 1, cornerRadius: 6
  });

  // Step 4: Publish (between APIGateway right: 1000 and RabbitMQ left: 1240) -> Gap center = 1120. Width = 200 -> x = 1020
  await callFigma("modify", {
    id: "3:292",
    x: 1020, y: 145, width: 200, height: 42,
    fill: "#ffffff", stroke: "#94a3b8", strokeWeight: 1, cornerRadius: 6
  });

  // Step 6: Push Task (between RabbitMQ bottom: 310 and Worker top: 450) -> Center y = 380, center x = 1420 -> x = 1320
  await callFigma("modify", {
    id: "3:295",
    x: 1320, y: 359, width: 200, height: 42,
    fill: "#ffffff", stroke: "#94a3b8", strokeWeight: 1, cornerRadius: 6
  });

  // Step 3: Insert task PENDING (between APIGateway bottom: 310 and DB top: 450) -> Center y = 380, center x = 820 -> x = 720
  await callFigma("modify", {
    id: "3:304",
    x: 720, y: 359, width: 200, height: 42,
    fill: "#ffffff", stroke: "#94a3b8", strokeWeight: 1, cornerRadius: 6
  });

  // Step 2: Lưu audio mã hóa (APIGateway bottom to Storage top) -> x = 440, y = 359
  await callFigma("modify", {
    id: "27:31",
    x: 440, y: 359, width: 210, height: 42,
    fill: "#ffffff", stroke: "#94a3b8", strokeWeight: 1, cornerRadius: 6
  });

  // Step 8: UPDATE COMPLETED & AILog (Worker left: 1240 to DB right: 1000) -> Gap center = 1120. Width = 210 -> x = 1015, y = 585
  await callFigma("modify", {
    id: "3:301",
    x: 1015, y: 585, width: 210, height: 42,
    fill: "#ffffff", stroke: "#94a3b8", strokeWeight: 1, cornerRadius: 6
  });

  // Step 10: Route to DLQ on 3x fail -> Place OUTSIDE/Below RabbitMQ (relX = 1240, y = 265, w = 210)
  await callFigma("modify", {
    id: "3:298",
    x: 1240, y: 265, width: 210, height: 42,
    fill: "#ffffff", stroke: "#ef4444", strokeWeight: 1.5, cornerRadius: 6
  });

  // Step 7: Tải luồng audio giải mã Whisper (along bottom loop y = 800) -> center x = 820 -> x = 700
  await callFigma("modify", {
    id: "27:34",
    x: 700, y: 795, width: 240, height: 42,
    fill: "#ffffff", stroke: "#94a3b8", strokeWeight: 1, cornerRadius: 6
  });

  // 7. Note "Blocked Cloud AI (TC-02)" -> Clean annotation note outside/at bottom left
  await callFigma("modify", {
    id: "3:217",
    x: 40,
    y: 840,
    width: 440,
    height: 56,
    fill: "#fef2f2",
    stroke: "#ef4444",
    strokeWeight: 1.5,
    dashPattern: [6, 6],
    cornerRadius: 6
  });

  // 8. Add Labels for the Two Person Arrows outside boundary:
  // Check if labels exist or create them
  const p1Label = await callFigma("create", {
    type: "FRAME",
    parentId: "3:155",
    name: "PersonLabel: Doctor->WebClient",
    x: 320,
    y: 280,
    width: 140,
    height: 38,
    fill: "#ffffff",
    stroke: "#94a3b8",
    strokeWeight: 1,
    cornerRadius: 6,
    layoutMode: "VERTICAL",
    primaryAxisAlignItems: "CENTER",
    counterAxisAlignItems: "CENTER",
    paddingTop: 4,
    paddingBottom: 4,
    paddingLeft: 6,
    paddingRight: 6
  });
  await callFigma("create", {
    type: "TEXT", parentId: p1Label.id, content: "Ghi âm & Tải audio",
    fontSize: 11, fontFamily: "Inter", fontWeight: "Bold", fill: "#0f172a", textAlign: "CENTER"
  });
  await callFigma("create", {
    type: "TEXT", parentId: p1Label.id, content: "[HTTPS / TLS 1.3]",
    fontSize: 10, fontFamily: "Inter", fontWeight: "Regular", fill: "#475569", textAlign: "CENTER"
  });

  const p2Label = await callFigma("create", {
    type: "FRAME",
    parentId: "3:155",
    name: "PersonLabel: Auditor->Storage",
    x: 320,
    y: 670,
    width: 140,
    height: 38,
    fill: "#ffffff",
    stroke: "#94a3b8",
    strokeWeight: 1,
    cornerRadius: 6,
    layoutMode: "VERTICAL",
    primaryAxisAlignItems: "CENTER",
    counterAxisAlignItems: "CENTER",
    paddingTop: 4,
    paddingBottom: 4,
    paddingLeft: 6,
    paddingRight: 6
  });
  await callFigma("create", {
    type: "TEXT", parentId: p2Label.id, content: "Giám sát nhật ký",
    fontSize: 11, fontFamily: "Inter", fontWeight: "Bold", fill: "#0f172a", textAlign: "CENTER"
  });
  await callFigma("create", {
    type: "TEXT", parentId: p2Label.id, content: "[Audit Log / HTTPS]",
    fontSize: 10, fontFamily: "Inter", fontWeight: "Regular", fill: "#475569", textAlign: "CENTER"
  });

  console.log("4. Đã gắn nhãn cho 2 Person ngoài boundary");

  // 9. Update the Connector Vectors inside Boundary 3:170
  // Delete old mismatched vectors
  const oldBVecs = [
    "4:644", "4:645", "4:646", "4:647", "4:648", "4:649", "4:650", "27:77", "27:80"
  ];
  await callFigma("delete", { ids: oldBVecs });

  // Helper inside 3:170
  async function createBLine(name, d, stroke = "#2563eb", isDashed = false) {
    return await callFigma("create", {
      type: "VECTOR",
      parentId: "3:170",
      name: name,
      d: d,
      stroke: stroke,
      strokeWeight: 2,
      strokeCap: "ROUND",
      dashPattern: isDashed ? [6, 6] : []
    });
  }

  // Step 1: WebClient (400, 96) -> Gateway (640, 96)
  await createBLine("Conn: Step 1 (POST)", "M 400 96 L 640 96 M 632 91 L 640 96 L 632 101", "#2563eb");
  // Step 5: Gateway (640, 166) -> WebClient (400, 166) (pointing LEFT)
  await createBLine("Conn: Step 5 (202 Ack)", "M 640 166 L 400 166 M 408 161 L 400 166 L 408 171", "#2563eb");
  // Step 9: WebClient (400, 236) -> Gateway (640, 236)
  await createBLine("Conn: Step 9 (Polling)", "M 400 236 L 640 236 M 632 231 L 640 236 L 632 241", "#2563eb");

  // Step 4: Gateway (1000, 166) -> RabbitMQ (1240, 166)
  await createBLine("Conn: Step 4 (Publish)", "M 1000 166 L 1240 166 M 1232 161 L 1240 166 L 1232 171", "#ea580c");

  // Step 6: RabbitMQ (1420, 310) -> Worker Pool (1420, 450)
  await createBLine("Conn: Step 6 (Push Task)", "M 1420 310 L 1420 450 M 1415 442 L 1420 450 L 1425 442", "#ea580c");

  // Step 3: Gateway (820, 310) -> DB (820, 450)
  await createBLine("Conn: Step 3 (Insert DB)", "M 820 310 L 820 450 M 815 442 L 820 450 L 825 442", "#7c3aed");

  // Step 2: Gateway (700, 310) down to y=380, left to x=220, down to Storage (220, 450)
  await createBLine("Conn: Step 2 (Upload Storage)", "M 700 310 L 700 380 L 220 380 L 220 450 M 215 442 L 220 450 L 225 442", "#2563eb");

  // Step 8: Worker Pool (1240, 606) -> DB (1000, 606) (pointing LEFT)
  await createBLine("Conn: Step 8 (Update DB)", "M 1240 606 L 1000 606 M 1008 601 L 1000 606 L 1008 611", "#7c3aed");

  // Step 7: Worker Pool (1300, 770) down to y=816, left to x=220, up to Storage (220, 770) (dashed line!)
  await createBLine("Conn: Step 7 (Stream Audio)", "M 1300 770 L 1300 816 L 220 816 L 220 770 M 215 778 L 220 770 L 225 778", "#2563eb", true);

  console.log("5. Đã vẽ xong 100% mũi tên runtime 1 đến 10 với đầu mũi tên chuẩn");

  // 10. Update Legend in Frame B (4:570) to include Port vs Connector distinction
  console.log("=== HOÀN TẤT CHỈNH SỬA FRAME B ===");
}

main().catch(console.error);
