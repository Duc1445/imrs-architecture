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

async function createArrowWithLabel(parentId, name, x, y, width, height, d, stroke, labelText, subText, labelX, labelY, labelW, labelH = 34, isDashed = false) {
  // 1. Create Vector Arrow
  const vecParams = {
    type: 'VECTOR',
    parentId,
    name: `Arrow: ${name}`,
    x, y, width, height,
    d,
    stroke,
    strokeWeight: 2.5,
    strokeCap: 'ROUND'
  };
  if (isDashed) {
    vecParams.dashPattern = [6, 4];
  }
  const vecRes = await callFigma('create', vecParams);
  if (!vecRes.success && vecRes.error) {
    console.error(`Failed to create arrow ${name}:`, vecRes.error);
  }

  // 2. Create Label Pill Frame
  const pillRes = await callFigma('create', {
    type: 'FRAME',
    parentId,
    name: `Label: ${name}`,
    x: labelX,
    y: labelY,
    width: labelW,
    height: labelH,
    fill: '#ffffff',
    stroke: '#cbd5e1',
    strokeWeight: 1,
    cornerRadius: 5,
    layoutMode: 'VERTICAL',
    primaryAxisAlignItems: 'CENTER',
    counterAxisAlignItems: 'CENTER',
    paddingTop: 3,
    paddingBottom: 3,
    paddingLeft: 6,
    paddingRight: 6
  });

  const pillId = pillRes.data ? pillRes.data.id : pillRes.id;
  if (pillId) {
    await callFigma('create', {
      type: 'TEXT',
      parentId: pillId,
      content: labelText,
      fontSize: 10.5,
      fontFamily: 'Inter',
      fontWeight: 'Bold',
      fill: '#0f172a',
      textAlign: 'CENTER'
    });
    if (subText) {
      await callFigma('create', {
        type: 'TEXT',
        parentId: pillId,
        content: subText,
        fontSize: 9.5,
        fontFamily: 'Inter',
        fontWeight: 'Regular',
        fill: stroke,
        textAlign: 'CENTER'
      });
    }
  }
}

async function main() {
  console.log("=== BẮT ĐẦU VẼ MŨI TÊN KẾT NỐI VÀ CHUẨN HÓA KHUNG LAB 5 VÀ LAB 6 ===");

  // ==========================================
  // PHẦN 1: LAB 5 (Node: 60:522)
  // ==========================================
  console.log("--> 1. Cập nhật mũi tên và Legend cho Lab 5...");

  // Reposition Legend in Lab 5 at the bottom center: x=410, y=1240, w=1350, h=220
  await callFigma('modify', {
    id: '60:667',
    x: 410,
    y: 1240,
    width: 1350,
    height: 180
  });

  // Arrow 1: MKE (370, 335) -> API Controller (445, 335)
  await createArrowWithLabel(
    '60:522', 'MKE -> Controller',
    370, 330, 75, 12,
    'M 0 6 L 75 6 M 67 1 L 75 6 L 67 11',
    '#2563eb',
    'Gửi prompt RAG lâm sàng', '[HTTP / REST]',
    330, 280, 155, 34
  );

  // Arrow 2: CAAN (370, 635) -> API Controller (445, 380)
  await createArrowWithLabel(
    '60:522', 'CAAN -> Controller',
    370, 374, 75, 267,
    'M 0 261 L 40 261 L 40 6 L 75 6 M 67 1 L 75 6 L 67 11',
    '#2563eb',
    'Gửi tác vụ suy luận đa bước', '[HTTP / REST]',
    290, 500, 165, 34
  );

  // Arrow 3: Controller (625, 410) -> RateLimiter (625, 550)
  await createArrowWithLabel(
    '60:522', 'Controller -> RateLimiter',
    619, 410, 12, 140,
    'M 6 0 L 6 140 M 1 132 L 6 140 L 11 132',
    '#2563eb',
    'Kiểm tra quota 50 req/phút', '[In-Process]',
    640, 465, 160, 34
  );

  // Arrow 4: RateLimiter (805, 605) -> Batcher (870, 605)
  await createArrowWithLabel(
    '60:522', 'RateLimiter -> Batcher',
    805, 600, 65, 12,
    'M 0 6 L 65 6 M 57 1 L 65 6 L 57 11',
    '#2563eb',
    'Xếp hàng Bounded Queue', '[asyncio.Queue]',
    760, 555, 155, 34
  );

  // Arrow 5: Batcher (1270, 600) -> CircuitBreaker (1340, 600)
  await createArrowWithLabel(
    '60:522', 'Batcher -> CircuitBreaker',
    1270, 594, 70, 12,
    'M 0 6 L 70 6 M 62 1 L 70 6 L 62 11',
    '#2563eb',
    'Gom m-batch (B=4 | T=50ms)', '[In-Process]',
    1220, 545, 165, 34
  );

  // Arrow 6: CircuitBreaker (1532, 735) -> GPU Client (1532, 785)
  await createArrowWithLabel(
    '60:522', 'CircuitBreaker -> GPU Client',
    1526, 735, 12, 50,
    'M 6 0 L 6 50 M 1 42 L 6 50 L 11 42',
    '#16a34a',
    'Điều phối GPU (CLOSED)', '[In-Process]',
    1545, 742, 160, 34
  );

  // Arrow 7: CircuitBreaker (1532, 465) -> CPU Failover Worker (1532, 270)
  await createArrowWithLabel(
    '60:522', 'CircuitBreaker -> CPU Worker',
    1526, 270, 12, 195,
    'M 6 195 L 6 0 M 1 8 L 6 0 L 11 8',
    '#dc2626',
    'Failover sang CPU (OPEN)', '[Threadpool / PyTorch]',
    1545, 350, 165, 34
  );

  // Arrow 8: GPU Client (1725, 872) -> RTX 4090 (1820, 872)
  await createArrowWithLabel(
    '60:522', 'GPU Client -> RTX 4090 GPU',
    1725, 866, 95, 12,
    'M 0 6 L 95 6 M 87 1 L 95 6 L 87 11',
    '#ea580c',
    'Tính ma trận fp16', '[PCIe 4.0 / CUDA IPC]',
    1705, 820, 140, 34
  );

  // Arrow 9: CPU Worker (1340, 180) -> Controller (805, 250) (Degraded response)
  await createArrowWithLabel(
    '60:522', 'CPU Worker -> Controller',
    800, 174, 540, 82,
    'M 540 6 L 6 6 L 6 82 M 1 74 L 6 82 L 11 74',
    '#dc2626',
    'Trả kết quả dự phòng (degraded=true)', '[In-Process]',
    960, 145, 220, 34,
    true
  );

  // Arrow 10: Metrics Exporter (805, 910) -> Prometheus (1820, 320)
  await createArrowWithLabel(
    '60:522', 'Metrics -> Prometheus',
    805, 314, 1015, 602,
    'M 0 596 L 975 596 L 975 6 L 1015 6 M 1007 1 L 1015 6 L 1007 11',
    '#64748b',
    'Scrapes metrics TTFT & P95', '[HTTP GET /metrics]',
    1680, 330, 165, 34,
    true
  );

  console.log("--> Hoàn thành vẽ 10 mũi tên và cập nhật Legend cho Lab 5!");

  // ==========================================
  // PHẦN 2: LAB 6 (Node: 60:1605)
  // ==========================================
  console.log("--> 2. Cập nhật mũi tên và Legend cho Lab 6...");

  // Reposition Legend in Lab 6 at bottom center: x=420, y=1100, w=1360, h=220
  await callFigma('modify', {
    id: '60:1719',
    x: 420,
    y: 1100,
    width: 1360,
    height: 180
  });

  // Arrow 1: Physician (215, 420) -> Portal (215, 520)
  await createArrowWithLabel(
    '60:1605', 'Physician -> Portal',
    209, 420, 12, 100,
    'M 6 0 L 6 100 M 1 92 L 6 100 L 11 92',
    '#08427b',
    'Yêu cầu lập phác đồ', '[Web Browser / HTTPS]',
    230, 455, 155, 34
  );

  // Arrow 2: Portal (380, 630) -> Task Router (445, 292)
  await createArrowWithLabel(
    '60:1605', 'Portal -> Task Router',
    380, 286, 65, 350,
    'M 0 344 L 30 344 L 30 6 L 65 6 M 57 1 L 65 6 L 57 11',
    '#2563eb',
    'Gửi ca bệnh & triệu chứng', '[REST / JSON]',
    330, 440, 165, 34
  );

  // Arrow 3: Task Router (865, 292) -> Execution Governor (890, 292)
  await createArrowWithLabel(
    '60:1605', 'Task Router -> Governor',
    865, 286, 25, 12,
    'M 0 6 L 25 6 M 17 1 L 25 6 L 17 11',
    '#dc2626',
    'Giám sát vòng lặp (<=5)', '[In-Process]',
    780, 245, 160, 34
  );

  // Arrow 4: Governor (1310, 292) -> L1 Regex (1335, 292)
  await createArrowWithLabel(
    '60:1605', 'Governor -> L1 Regex',
    1310, 286, 25, 12,
    'M 0 6 L 25 6 M 17 1 L 25 6 L 17 11',
    '#2563eb',
    'Xóa mờ PII (<=5ms)', '[In-Process]',
    1240, 245, 150, 34
  );

  // Arrow 5: L1 Regex (1545, 380) -> L2 Trie Filter (655, 440)
  await createArrowWithLabel(
    '60:1605', 'L1 Regex -> L2 Trie Filter',
    649, 380, 902, 60,
    'M 896 0 L 896 30 L 6 30 L 6 60 M 1 52 L 6 60 L 11 52',
    '#2563eb',
    'Lọc từ điển 1.200 thuật ngữ độc hại', '[Memory Trie]',
    980, 395, 210, 34
  );

  // Arrow 6: L2 Trie Filter (865, 527) -> Sub-Agents (890, 527)
  await createArrowWithLabel(
    '60:1605', 'L2 Trie -> Sub-Agents',
    865, 521, 25, 12,
    'M 0 6 L 25 6 M 17 1 L 25 6 L 17 11',
    '#2563eb',
    'Điều phối tác vụ an toàn', '[In-Process]',
    795, 480, 160, 34
  );

  // Arrow 7: Sub-Agents (1310, 527) -> L3 Cross-Validator (1335, 527)
  await createArrowWithLabel(
    '60:1605', 'Sub-Agents -> L3 Validator',
    1310, 521, 25, 12,
    'M 0 6 L 25 6 M 17 1 L 25 6 L 17 11',
    '#2563eb',
    'Kiểm định phác đồ y khoa', '[Clinical Rules]',
    1240, 480, 160, 34
  );

  // Arrow 8: L3 Validator (1545, 615) -> L4 WORM Gate (1310, 762)
  await createArrowWithLabel(
    '60:1605', 'L3 Validator -> L4 WORM Gate',
    1310, 615, 241, 153,
    'M 235 0 L 235 147 L 0 147 M 8 142 L 0 147 L 8 152',
    '#2563eb',
    'Chuyển phác đồ đã kiểm định', '[In-Process]',
    1370, 725, 175, 34
  );

  // Arrow 9: Sub-Agents -> LLM Serving Gateway (1810, 217)
  await createArrowWithLabel(
    '60:1605', 'Sub-Agents -> LLM Gateway',
    1310, 211, 500, 275,
    'M 0 269 L 470 269 L 470 6 L 500 6 M 492 1 L 500 6 L 492 11',
    '#2563eb',
    'Gọi suy luận LLM', '[HTTP / REST]',
    1660, 175, 160, 34
  );

  // Arrow 10: Sub-Agents -> Isolated Docker Tool Sandbox (1810, 417)
  await createArrowWithLabel(
    '60:1605', 'Sub-Agents -> Docker Sandbox',
    1310, 411, 500, 122,
    'M 0 116 L 460 116 L 460 6 L 500 6 M 492 1 L 500 6 L 492 11',
    '#2563eb',
    'Thực thi tool cô lập', '[--net=none / CLI]',
    1650, 370, 165, 34
  );

  // Arrow 11: L4 WORM Gate -> Hospital EHR Database (1810, 617)
  await createArrowWithLabel(
    '60:1605', 'L4 Gate -> Hospital EHR DB',
    1310, 611, 500, 115,
    'M 0 109 L 450 109 L 450 6 L 500 6 M 492 1 L 500 6 L 492 11',
    '#1168bd',
    'Lưu bệnh án đã duyệt', '[SQL / JDBC]',
    1650, 570, 160, 34
  );

  // Arrow 12: L4 WORM Gate -> WORM Audit Storage (1810, 817)
  await createArrowWithLabel(
    '60:1605', 'L4 Gate -> WORM Storage',
    1310, 756, 500, 67,
    'M 0 6 L 450 6 L 450 61 L 500 61 M 492 56 L 500 61 L 492 66',
    '#16a34a',
    'Ghi log bất biến', '[S3 WORM API]',
    1650, 770, 160, 34
  );

  // Arrow 13: L4 Gate -> Doctor Portal / Physician (HITL confirmation)
  await createArrowWithLabel(
    '60:1605', 'L4 Gate -> Doctor HITL',
    209, 734, 687, 52,
    'M 681 28 L 191 28 L 6 28 L 6 0 M 1 8 L 6 0 L 11 8',
    '#ea580c',
    'Chặn luồng chờ bác sĩ ký duyệt', '[Webhook / Push]',
    420, 775, 210, 34,
    true
  );

  console.log("--> Hoàn thành vẽ 13 mũi tên và cập nhật Legend cho Lab 6!");

  // ==========================================
  // PHẦN 3: LAB 4 (Node: 60:1047)
  // ==========================================
  console.log("--> 3. Cập nhật Legend cho Lab 4...");
  // Reposition Legend in Lab 4 at bottom center: x=420, y=880, w=1360, h=180
  await callFigma('modify', {
    id: '60:1120',
    x: 420,
    y: 880,
    width: 1360,
    height: 180
  });
  console.log("--> Hoàn thành cập nhật Legend cho Lab 4!");

  console.log("=== HOÀN TẤT TẤT CẢ CÁC BƯỚC ===");
}

main().catch(console.error);
