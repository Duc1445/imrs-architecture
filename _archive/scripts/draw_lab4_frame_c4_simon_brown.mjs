import http from 'http';
import fs from 'fs';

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

async function createNode(type, parentId, params) {
  const res = await callFigma("create", { type, parentId, ...params });
  if (!res.success && res.error) {
    throw new Error(`Failed to create ${type} (${params.name || ''}): ${res.error}`);
  }
  return res.data ? res.data.id : res.id;
}

async function main() {
  console.log("=== BẮT ĐẦU VẼ C4 COMPONENT DIAGRAM LAB 4 (PERFECT V2) ===");

  // 1. Create Main Frame at (4500, 0), size 2200 x 1600
  const frameId = await createNode("FRAME", "0:1", {
    name: "C4-L3-RAG-Ingestion-Query-Pipeline-Lab4",
    x: 4500,
    y: 0,
    width: 2200,
    height: 1600,
    fill: "#ffffff",
    stroke: "#cbd5e1",
    strokeWeight: 2,
    cornerRadius: 16,
    clipsContent: true
  });
  console.log(`1. Main Frame created: ${frameId}`);

  // 2. Title Header Banner
  const headerId = await createNode("FRAME", frameId, {
    name: "Title Header Banner",
    x: 50,
    y: 25,
    width: 2100,
    height: 75,
    fill: "#0f172a",
    cornerRadius: 10,
    layoutMode: "VERTICAL",
    primaryAxisAlignItems: "CENTER",
    counterAxisAlignItems: "CENTER",
    paddingTop: 10,
    paddingBottom: 10,
    paddingLeft: 24,
    paddingRight: 24,
    itemSpacing: 4
  });
  await createNode("TEXT", headerId, {
    content: "[Component] Intelligent Medical Record System - Medical Knowledge Engine",
    fontSize: 18,
    fontFamily: "Inter",
    fontWeight: "Bold",
    fill: "#ffffff",
    textAlign: "CENTER"
  });
  await createNode("TEXT", headerId, {
    content: "C4 Level 3 Component Decomposition: Ingestion & Query Pipelines, Single-Stage RBAC Pre-Filtering (ADR-0002) & Grounded Clinical Context Assembly",
    fontSize: 12,
    fontFamily: "Inter",
    fontWeight: "Medium",
    fill: "#94a3b8",
    textAlign: "CENTER"
  });

  // Helper for Component Card (inside boundary)
  // C4 Component blue #85BBF0, border #438DD5, dark text #0f172a
  async function makeComponentCard(parentId, { role, tech, desc, x, y, w = 340, h = 180, badgeText = "" }) {
    const cardId = await createNode("FRAME", parentId, {
      name: `Component: ${role}`,
      x,
      y,
      width: w,
      height: h,
      fill: "#85bbf0",
      stroke: "#438dd5",
      strokeWeight: 2,
      cornerRadius: 10,
      layoutMode: "VERTICAL",
      primaryAxisAlignItems: "SPACE_BETWEEN",
      counterAxisAlignItems: "CENTER",
      paddingTop: 10,
      paddingBottom: 10,
      paddingLeft: 14,
      paddingRight: 14,
      itemSpacing: 4
    });

    await createNode("TEXT", cardId, {
      content: tech,
      fontSize: 11,
      fontFamily: "Inter",
      fontWeight: "Semi Bold",
      fill: "#1e3a8a",
      textAlign: "CENTER",
      layoutAlign: "STRETCH"
    });

    await createNode("TEXT", cardId, {
      content: role,
      fontSize: 14,
      fontFamily: "Inter",
      fontWeight: "Bold",
      fill: "#0f172a",
      textAlign: "CENTER",
      layoutAlign: "STRETCH"
    });

    if (badgeText) {
      const badgeFrame = await createNode("FRAME", cardId, {
        name: "Badge",
        height: 22,
        fill: "#dbeafe",
        stroke: "#3b82f6",
        strokeWeight: 1,
        cornerRadius: 4,
        layoutMode: "HORIZONTAL",
        primaryAxisAlignItems: "CENTER",
        counterAxisAlignItems: "CENTER",
        paddingLeft: 8,
        paddingRight: 8
      });
      await createNode("TEXT", badgeFrame, {
        content: badgeText,
        fontSize: 10,
        fontFamily: "Inter",
        fontWeight: "Bold",
        fill: "#1e40af"
      });
    }

    await createNode("TEXT", cardId, {
      content: desc,
      fontSize: 10,
      fontFamily: "Inter",
      fontWeight: "Regular",
      fill: "#1e293b",
      textAlign: "CENTER",
      layoutAlign: "STRETCH"
    });

    return cardId;
  }

  // Helper for External Box (Person or External Container)
  async function makeExternalBox(parentId, { role, tech, desc, x, y, w = 240, h = 180, isPerson = false, isDatabase = false }) {
    const bgColor = isPerson ? "#08427b" : (isDatabase ? "#1168bd" : "#438dd5");
    const strokeColor = isPerson ? "#052d54" : "#1e40af";

    const boxId = await createNode("FRAME", parentId, {
      name: `${isPerson ? 'Person' : 'External Container'}: ${role}`,
      x,
      y,
      width: w,
      height: h,
      fill: bgColor,
      stroke: strokeColor,
      strokeWeight: 2,
      cornerRadius: isPerson ? 20 : 10,
      layoutMode: "VERTICAL",
      primaryAxisAlignItems: "SPACE_BETWEEN",
      counterAxisAlignItems: "CENTER",
      paddingTop: 12,
      paddingBottom: 12,
      paddingLeft: 14,
      paddingRight: 14,
      itemSpacing: 4
    });

    await createNode("TEXT", boxId, {
      content: tech,
      fontSize: 10,
      fontFamily: "Inter",
      fontWeight: "Semi Bold",
      fill: "#bfdbfe",
      textAlign: "CENTER",
      layoutAlign: "STRETCH"
    });

    await createNode("TEXT", boxId, {
      content: role,
      fontSize: 14,
      fontFamily: "Inter",
      fontWeight: "Bold",
      fill: "#ffffff",
      textAlign: "CENTER",
      layoutAlign: "STRETCH"
    });

    await createNode("TEXT", boxId, {
      content: desc,
      fontSize: 10,
      fontFamily: "Inter",
      fontWeight: "Regular",
      fill: "#f8fafc",
      textAlign: "CENTER",
      layoutAlign: "STRETCH"
    });

    return boxId;
  }

  // Helper for Relationship Pill Label (Solid white background with border)
  async function makeRelPill(parentId, { text, protocol, x, y, w = 112, h = 38 }) {
    const pill = await createNode("FRAME", parentId, {
      name: `Rel: ${text}`,
      x,
      y,
      width: w,
      height: h,
      fill: "#ffffff",
      stroke: "#94a3b8",
      strokeWeight: 1,
      cornerRadius: 6,
      layoutMode: "VERTICAL",
      primaryAxisAlignItems: "CENTER",
      counterAxisAlignItems: "CENTER",
      paddingTop: 3,
      paddingBottom: 3,
      paddingLeft: 4,
      paddingRight: 4
    });
    await createNode("TEXT", pill, {
      content: text,
      fontSize: 9,
      fontFamily: "Inter",
      fontWeight: "Bold",
      fill: "#0f172a",
      textAlign: "CENTER"
    });
    await createNode("TEXT", pill, {
      content: `[${protocol}]`,
      fontSize: 8,
      fontFamily: "Inter",
      fontWeight: "Medium",
      fill: "#0369a1",
      textAlign: "CENTER"
    });
    return pill;
  }

  // 3. Left Side: External Person & Container
  console.log("2. Creating Doctor & EHR Web Client...");
  await makeExternalBox(frameId, {
    role: "Doctor / Clinician",
    tech: "[Person]",
    desc: "Bác sĩ lâm sàng gửi câu hỏi hội chẩn chuyên sâu và nạp tài liệu phác đồ điều trị kèm JWT token xác thực vai trò và mã khoa.",
    x: 50,
    y: 130,
    w: 240,
    h: 180,
    isPerson: true
  });

  await makeExternalBox(frameId, {
    role: "EHR Web Client",
    tech: "[Container: React / TypeScript SPA]",
    desc: "Giao diện web của bác sĩ: hiển thị luồng hội chẩn, tải lên tệp phác đồ PDF/FHIR, xác thực JWT và hiển thị trích dẫn nguồn văn bản.",
    x: 50,
    y: 375,
    w: 240,
    h: 180,
    isPerson: false
  });

  // 4. Center: Container Boundary (Medical Knowledge Engine)
  console.log("3. Creating Container Boundary...");
  const boundaryFrameId = await createNode("FRAME", frameId, {
    name: "Container Boundary: Medical Knowledge Engine",
    x: 360,
    y: 110,
    width: 1410,
    height: 505,
    fill: "#f8fafc",
    stroke: "#438dd5",
    strokeWeight: 2,
    dashPattern: [8, 8],
    cornerRadius: 12,
    clipsContent: true
  });

  // Boundary Header Label Frame
  const boundLabelId = await createNode("FRAME", boundaryFrameId, {
    name: "Boundary Label",
    x: 20,
    y: 10,
    width: 1370,
    height: 34,
    fill: "#ffffff",
    stroke: "#bfdbfe",
    strokeWeight: 1,
    cornerRadius: 6,
    layoutMode: "HORIZONTAL",
    primaryAxisAlignItems: "SPACE_BETWEEN",
    counterAxisAlignItems: "CENTER",
    paddingLeft: 16,
    paddingRight: 16
  });
  await createNode("TEXT", boundLabelId, {
    content: "Medical Knowledge Engine [Container: Python / FastAPI]",
    fontSize: 13,
    fontFamily: "Inter",
    fontWeight: "Bold",
    fill: "#1e3a8a"
  });
  await createNode("TEXT", boundLabelId, {
    content: "Ranh giới Container — Bóc tách cấu trúc 6 thành phần nội bộ thực thi Ingestion & Query RAG với tiền lọc RBAC",
    fontSize: 11,
    fontFamily: "Inter",
    fontWeight: "Regular",
    fill: "#64748b"
  });

  // 5. Internal Components inside Boundary (6 components strictly adhering to specs)
  console.log("4. Creating 6 Internal Components inside boundary...");

  // Row 1 - Left: Query & Ingestion Controller
  await makeComponentCard(boundaryFrameId, {
    role: "Query & Ingestion Controller",
    tech: "[Component: FastAPI Router]",
    badgeText: "REST & Multi-part Ingress",
    desc: "Tiếp nhận câu hỏi lâm sàng & tệp phác đồ từ EHR Client; giải mã JWT claims, phân tích cú pháp multipart upload và điều phối luồng xử lý.",
    x: 30,
    y: 50,
    w: 340,
    h: 180
  });

  // Row 1 - Center: Semantic Chunker & Normalizer
  await makeComponentCard(boundaryFrameId, {
    role: "Semantic Chunker & Normalizer",
    tech: "[Component: Python / LangChain TextSplitter]",
    badgeText: "512 tokens / 50 overlap",
    desc: "Bóc tách văn bản phác đồ y tế thành các đoạn ngữ nghĩa 512 token kèm 50 token trượt gối đầu; chuẩn hóa thuật ngữ và bảo toàn toàn vẹn y lệnh.",
    x: 490,
    y: 50,
    w: 380,
    h: 180
  });

  // Row 1 - Right: BioLinkBERT Embedding Generator
  await makeComponentCard(boundaryFrameId, {
    role: "BioLinkBERT Embedding Generator",
    tech: "[Component: PyTorch / Transformers]",
    badgeText: "768-dim, L2 norm (RTX 4090)",
    desc: "Mô hình embedding y sinh cục bộ trên GPU RTX 4090 (TC-01, TC-02); sinh vector nhúng 768 chiều và chuẩn hóa L2 đơn vị (||v||₂ = 1.0).",
    x: 990,
    y: 50,
    w: 380,
    h: 180
  });

  // Row 2 - Left: Role & Tenancy Guard
  await makeComponentCard(boundaryFrameId, {
    role: "Role & Tenancy Guard",
    tech: "[Component: Python / Pydantic Security]",
    badgeText: "ADR-0002 Pre-Filter Policy",
    desc: "Thực thi chiến thuật Authorize Actors của SEI: xác thực tenant_id và role_level; sinh biểu thức lọc payload Qdrant trước khi duyệt đồ thị HNSW.",
    x: 30,
    y: 295,
    w: 340,
    h: 180
  });

  // Row 2 - Center: Filtered HNSW Vector Query Service
  await makeComponentCard(boundaryFrameId, {
    role: "Filtered HNSW Vector Query Service",
    tech: "[Component: Qdrant Python Client]",
    badgeText: "k=5, pre-filtering (Zero Underrun)",
    desc: "Tìm kiếm vector Top-k (k=5) có độ tương đồng Cosine cao nhất CHỈ TRONG KHÔNG GIAN ĐÃ TIỀN LỌC; triệt tiêu hoàn toàn rò rỉ dữ liệu chéo viện.",
    x: 490,
    y: 295,
    w: 380,
    h: 180
  });

  // Row 2 - Right: Context Assembler & Grounding Engine
  await makeComponentCard(boundaryFrameId, {
    role: "Context Assembler & Grounding Engine",
    tech: "[Component: Jinja2 / Prompt Assembler]",
    badgeText: "Grounded Citations & Guardrails",
    desc: "Ghép nối 5 đoạn trích phác đồ vào System Prompt; đóng khung ngữ cảnh chống hallucination và gắn cờ trích dẫn chính xác [DOC-ID Trang P].",
    x: 990,
    y: 295,
    w: 380,
    h: 180
  });

  // 6. Right Side & Middle: External Containers
  console.log("5. Creating External Containers (LLM, Databases)...");

  // LLM Serving Service (Top-Right outside boundary)
  await makeExternalBox(frameId, {
    role: "LLM Serving Service",
    tech: "[Container: vLLM / NVIDIA Triton]",
    desc: "Máy chủ suy luận LLM on-premise (Qwen-14B / LLaMA-3-8B); sinh câu trả lời hội chẩn lâm sàng chính xác kèm viện dẫn mã phác đồ trong TTFT <= 1.5s (ASR-PERF-01).",
    x: 1830,
    y: 295,
    w: 320,
    h: 180,
    isPerson: false
  });

  // EHR Relational Database (Middle-Left outside boundary, directly below Guard)
  await makeExternalBox(frameId, {
    role: "EHR Relational Database",
    tech: "[Container: PostgreSQL / FHIR Schema]",
    desc: "Cơ sở dữ liệu quan hệ lưu trữ hồ sơ bệnh án định danh, Master Patient Index, bảng phân quyền vai trò y tế và nhật ký kiểm toán (Audit Trail).",
    x: 360,
    y: 665,
    w: 380,
    h: 165,
    isPerson: false,
    isDatabase: true
  });

  // Qdrant Vector Database (Middle-Center outside boundary, directly below Query Service & Embedder)
  await makeExternalBox(frameId, {
    role: "Qdrant Vector Database",
    tech: "[Container: Qdrant / HNSW DB]",
    desc: "Kho vector chuyên dụng lưu trữ 768-dim embeddings, chỉ mục HNSW và In-memory Payload Index (tenant_id, role, dept) phục vụ tiền lọc sub-millisecond (ADR-0001).",
    x: 810,
    y: 665,
    w: 960,
    h: 165,
    isPerson: false,
    isDatabase: true
  });

  // Stream Return Indicator Card (Middle-Right)
  const streamCard = await createNode("FRAME", frameId, {
    name: "Feedback: Grounded Clinical Stream",
    x: 1830,
    y: 665,
    width: 320,
    height: 165,
    fill: "#f0fdf4",
    stroke: "#16a34a",
    strokeWeight: 1.5,
    cornerRadius: 10,
    layoutMode: "VERTICAL",
    primaryAxisAlignItems: "SPACE_AROUND",
    paddingTop: 12,
    paddingBottom: 12,
    paddingLeft: 14,
    paddingRight: 14
  });
  await createNode("TEXT", streamCard, {
    content: "STREAMING PHẢN HỒI LÂM SÀNG (ASR-PERF-01)",
    fontSize: 11,
    fontFamily: "Inter",
    fontWeight: "Bold",
    fill: "#15803d",
    layoutAlign: "STRETCH"
  });
  await createNode("TEXT", streamCard, {
    content: "• TTFT <= 1.5s: Luồng token sinh tức thì từ vLLM trả về EHR Web Client qua Server-Sent Events (SSE).\n" +
      "• Đầy đủ trích dẫn [DOC-ID Trang P] giúp bác sĩ đối chiếu trực tiếp bản gốc.\n" +
      "• 0.0% Hallucination nhờ cơ chế Grounded Framing của Context Assembler.",
    fontSize: 10,
    fontFamily: "Inter",
    fontWeight: "Regular",
    fill: "#14532d",
    layoutAlign: "STRETCH"
  });

  // 7. Bottom Section: Technical Callouts and Standard C4 Legend
  console.log("6. Creating Bottom Technical Callouts & C4 Legend...");

  // Callout Card 1: ADR-0002 Rationale & SEI Security Tactics
  const adrCard1 = await createNode("FRAME", frameId, {
    name: "Callout: ADR-0002 Pre-filtering vs Post-filtering",
    x: 50,
    y: 880,
    width: 680,
    height: 680,
    fill: "#ffffff",
    stroke: "#dc2626",
    strokeWeight: 1.5,
    cornerRadius: 10,
    layoutMode: "VERTICAL",
    primaryAxisAlignItems: "MIN",
    paddingTop: 16,
    paddingBottom: 16,
    paddingLeft: 20,
    paddingRight: 20,
    itemSpacing: 12
  });
  await createNode("TEXT", adrCard1, {
    content: "QUYẾT ĐỊNH KIẾN TRÚC: SINGLE-STAGE PRE-FILTERING (ADR-0002)",
    fontSize: 12,
    fontFamily: "Inter",
    fontWeight: "Bold",
    fill: "#b91c1c",
    layoutAlign: "STRETCH"
  });
  await createNode("TEXT", adrCard1, {
    content: "1. Khắc phục hiện tượng Result Underrun của Post-filtering:\n" +
      "   • Post-filter lấy top-k trước rồi mới lọc quyền. Nếu top-5 đều thuộc phác đồ bảo mật cấp cao, kết quả bị gạt bỏ hoàn toàn dẫn đến 0 kết quả hợp lệ (underrun 100%) dù cơ sở dữ liệu có tài liệu phù hợp ở các vị trí tiếp theo.\n" +
      "   • Pre-filter áp dụng bộ lọc Boolean Payload ngay trong bước duyệt đồ thị HNSW, bảo đảm luôn trả về ĐỦ CHÍNH XÁC k=5 kết quả bác sĩ có quyền xem.\n\n" +
      "2. Tuân thủ triệt để SEI Security Tactic: Authorize Actors:\n" +
      "   • Dữ liệu mật không bao giờ được tải vào bộ nhớ ứng dụng hay xử lý tạm.\n" +
      "   • Chặn 100% nguy cơ tấn công kênh phụ đo lường thời gian (Timing Side-Channel) và Memory Dump Leakage.\n\n" +
      "3. Kết quả PoC mô phỏng (simulate_rag_verifier.py):\n" +
      "   • Pre-filter: 100% đạt dung lượng k yêu cầu, 0% rò rỉ dữ liệu PII.\n" +
      "   • Post-filter: Sụt giảm tới 80% số kết quả khi gặp truy vấn nhạy cảm.\n\n" +
      "4. Ma trận Rủi ro & Đánh đổi (Trade-off Matrix):\n" +
      "   • Độ trễ bổ sung của Pre-filter: < 5ms (nhờ Payload Index trên RAM).\n" +
      "   • Bộ nhớ RAM cho Payload Index: ~45MB cho 200.000 chunks (chi phí tối thiểu, giá trị an toàn tối đa).",
    fontSize: 11,
    fontFamily: "Inter",
    fontWeight: "Regular",
    fill: "#334155",
    layoutAlign: "STRETCH"
  });

  // Callout Card 2: Architecture Drivers & Hardware Constraints (TC-01, TC-02, ADR-0001)
  const adrCard2 = await createNode("FRAME", frameId, {
    name: "Callout: Ingestion & Query Specs (TC-01, TC-02)",
    x: 760,
    y: 880,
    width: 780,
    height: 680,
    fill: "#ffffff",
    stroke: "#0284c7",
    strokeWeight: 1.5,
    cornerRadius: 10,
    layoutMode: "VERTICAL",
    primaryAxisAlignItems: "MIN",
    paddingTop: 16,
    paddingBottom: 16,
    paddingLeft: 20,
    paddingRight: 20,
    itemSpacing: 12
  });
  await createNode("TEXT", adrCard2, {
    content: "ĐẶC TẢ KỸ THUẬT & RÀNG BUỘC PHẦN CỨNG (TC-01, TC-02, ADR-0001)",
    fontSize: 12,
    fontFamily: "Inter",
    fontWeight: "Bold",
    fill: "#0369a1",
    layoutAlign: "STRETCH"
  });
  await createNode("TEXT", adrCard2, {
    content: "1. Mô hình Embedding BioLinkBERT-base (768 dimensions):\n" +
      "   • Tối ưu hóa sâu trên tập dữ liệu y sinh UMLS & PubMed; trích xuất đặc trưng lâm sàng chính xác hơn mô hình tổng quát.\n" +
      "   • Chuẩn hóa L2 đơn vị (||v||₂ = 1.0) cho phép dùng Dot Product metric với tốc độ tìm kiếm nhanh gấp 3 lần Cosine thuần.\n\n" +
      "2. Ràng buộc Phần cứng Duy nhất 1x GPU RTX 4090 24GB VRAM (TC-01):\n" +
      "   • Vector DB Qdrant chạy 100% trên CPU & RAM (tiêu tốn ~1.8GB RAM cho 200.000 chunks), giải phóng toàn bộ VRAM cho mô hình nhúng và LLM.\n" +
      "   • Bộ nhớ VRAM GPU được cấp phát: BioLinkBERT (~1.2GB) + LLM Serving (~14.5GB INT4/FP16) = ~16GB/24GB, không bị tràn bộ nhớ.\n\n" +
      "3. Cô lập Tuyệt đối Mạng Nội bộ Bệnh viện (Air-Gapped Network TC-02):\n" +
      "   • 100% dữ liệu bệnh án và phác đồ xử lý on-premise; loại bỏ mọi rò rỉ API đám mây.\n" +
      "   • Thời gian truy xuất vector + tiền lọc: 42ms (đạt chỉ tiêu ASR-PERF-01 <= 120ms).\n\n" +
      "4. Cơ chế Chunking Chuyên sâu:\n" +
      "   • Kích thước: 512 tokens kèm 50 tokens trượt gối đầu (sliding overlap).\n" +
      "   • Duy trì ngữ cảnh trọn vẹn cho các phác đồ điều trị đa giai đoạn.",
    fontSize: 11,
    fontFamily: "Inter",
    fontWeight: "Regular",
    fill: "#334155",
    layoutAlign: "STRETCH"
  });

  // Standard C4 Legend (Bottom-Right)
  const legendBox = await createNode("FRAME", frameId, {
    name: "Standard C4 Legend",
    x: 1570,
    y: 880,
    width: 580,
    height: 680,
    fill: "#ffffff",
    stroke: "#94a3b8",
    strokeWeight: 1.5,
    cornerRadius: 10,
    layoutMode: "VERTICAL",
    primaryAxisAlignItems: "SPACE_BETWEEN",
    paddingTop: 16,
    paddingBottom: 16,
    paddingLeft: 20,
    paddingRight: 20
  });

  await createNode("TEXT", legendBox, {
    content: "CHÚ GIẢI CHUẨN C4 MODEL (SIMON BROWN SPEC)",
    fontSize: 12,
    fontFamily: "Inter",
    fontWeight: "Bold",
    fill: "#0f172a"
  });

  async function makeLegendRow(parentId, color, stroke, shape, labelText, descText) {
    const row = await createNode("FRAME", parentId, {
      name: "Legend Row",
      layoutMode: "HORIZONTAL",
      primaryAxisAlignItems: "MIN",
      counterAxisAlignItems: "CENTER",
      layoutAlign: "STRETCH",
      height: 48,
      itemSpacing: 14
    });

    const swatch = await createNode("FRAME", row, {
      name: "Swatch",
      width: 130,
      height: 32,
      fill: color,
      stroke: stroke,
      strokeWeight: 1.5,
      cornerRadius: shape === "person" ? 16 : 4,
      layoutMode: "HORIZONTAL",
      primaryAxisAlignItems: "CENTER",
      counterAxisAlignItems: "CENTER"
    });
    await createNode("TEXT", swatch, {
      content: labelText,
      fontSize: 10,
      fontFamily: "Inter",
      fontWeight: "Bold",
      fill: (color === "#85bbf0" || color === "#ffffff") ? "#0f172a" : "#ffffff",
      textAlign: "CENTER"
    });

    await createNode("TEXT", row, {
      content: descText,
      fontSize: 10,
      fontFamily: "Inter",
      fontWeight: "Medium",
      fill: "#475569"
    });
  }

  await makeLegendRow(legendBox, "#08427b", "#052d54", "person", "Person", "Tác nhân con người tương tác (Bác sĩ, Cán bộ y tế)");
  await makeLegendRow(legendBox, "#438dd5", "#1e40af", "container", "Container", "Phần mềm thực thi độc lập (Web SPA, LLM Serving, DB)");
  await makeLegendRow(legendBox, "#85bbf0", "#438dd5", "component", "Component", "Mô-đun nội bộ Container (Router, Guard, Chunker, Retriever)");
  await makeLegendRow(legendBox, "#ffffff", "#438dd5", "boundary", "Boundary [ - - ]", "Ranh giới container phân tách Level 3");
  await makeLegendRow(legendBox, "#ffffff", "#64748b", "arrow", "Arrow ──►", "Quan hệ một chiều có chủ đích & [Protocol]");

  // 8. Connectors and Relationship Pills (Precision coordinates, ZERO crossing over text)
  console.log("7. Drawing precision connectors and relationship pills...");

  async function createVVector(name, x, y1, y2, strokeColor = "#438dd5") {
    let d = `M ${x} ${y1} L ${x} ${y2}`;
    if (y2 > y1) {
      d += ` M ${x - 5} ${y2 - 8} L ${x} ${y2} L ${x + 5} ${y2 - 8}`;
    } else {
      d += ` M ${x - 5} ${y2 + 8} L ${x} ${y2} L ${x + 5} ${y2 + 8}`;
    }
    return await createNode("VECTOR", frameId, {
      name,
      x: x - 6,
      y: Math.min(y1, y2),
      width: 12,
      height: Math.abs(y2 - y1),
      d,
      stroke: strokeColor,
      strokeWeight: 2,
      strokeCap: "ROUND"
    });
  }

  async function createHVector(name, x1, x2, y, strokeColor = "#438dd5") {
    let d = `M ${x1} ${y} L ${x2} ${y}`;
    if (x2 > x1) {
      d += ` M ${x2 - 8} ${y - 5} L ${x2} ${y} L ${x2 - 8} ${y + 5}`;
    } else {
      d += ` M ${x2 + 8} ${y - 5} L ${x2} ${y} L ${x2 + 8} ${y + 5}`;
    }
    return await createNode("VECTOR", frameId, {
      name,
      x: Math.min(x1, x2),
      y: y - 6,
      width: Math.abs(x2 - x1),
      height: 12,
      d,
      stroke: strokeColor,
      strokeWeight: 2,
      strokeCap: "ROUND"
    });
  }

  async function createOrthogonalVector(name, x1, y1, x2, y2, strokeColor = "#438dd5") {
    const midX = Math.round((x1 + x2) / 2);
    let d = `M ${x1} ${y1} L ${midX} ${y1} L ${midX} ${y2} L ${x2} ${y2}`;
    if (x2 > midX) {
      d += ` M ${x2 - 8} ${y2 - 5} L ${x2} ${y2} L ${x2 - 8} ${y2 + 5}`;
    } else if (x2 < midX) {
      d += ` M ${x2 + 8} ${y2 - 5} L ${x2} ${y2} L ${x2 + 8} ${y2 + 5}`;
    }
    return await createNode("VECTOR", frameId, {
      name,
      x: Math.min(x1, x2),
      y: Math.min(y1, y2) - 6,
      width: Math.abs(x2 - x1),
      height: Math.abs(y2 - y1) + 12,
      d,
      stroke: strokeColor,
      strokeWeight: 2,
      strokeCap: "ROUND"
    });
  }

  // Conn 1: Doctor -> EHR Web Client (Vertical at x: 170, from 310 to 375)
  await createVVector("Conn: Doctor->EHRClient", 170, 310, 375, "#08427b");
  await makeRelPill(frameId, { text: "Hội chẩn & Nạp phác đồ", protocol: "HTTPS / UI", x: 80, y: 324, w: 180, h: 38 });

  // Conn 2: EHR Web Client -> Query & Ingestion Controller
  // EHR Client right center (290, 465) to Controller left center (390, 250)
  await createOrthogonalVector("Conn: EHRClient->Controller", 290, 465, 390, 250, "#0284c7");
  await makeRelPill(frameId, { text: "Gửi câu hỏi & PDF", protocol: "JSON & Multipart", x: 292, y: 330, w: 96, h: 38 });

  // Conn 3: Query & Ingestion Controller -> Role & Tenancy Guard
  // Controller bottom center (560, 340) -> Guard top center (560, 405)
  await createVVector("Conn: Controller->Guard", 560, 340, 405, "#0284c7");
  await makeRelPill(frameId, { text: "Xác thực JWT & Tenancy", protocol: "Python In-process", x: 470, y: 354, w: 180, h: 38 });

  // Conn 4: Role & Tenancy Guard -> EHR Relational Database
  // Guard bottom center (560, 585) -> PostgreSQL top center (550, 665)
  await createVVector("Conn: Guard->RelationalDB", 550, 585, 665, "#059669");
  await makeRelPill(frameId, { text: "Thẩm định quyền & Tenant", protocol: "SQL / TCP 5432", x: 460, y: 606, w: 180, h: 38 });

  // Conn 5: Query & Ingestion Controller -> Semantic Chunker
  // Controller right center (730, 250) -> Chunker left center (850, 250). Gap: 730..850 (120px)
  await createHVector("Conn: Controller->Chunker", 730, 850, 250, "#0284c7");
  await makeRelPill(frameId, { text: "Chuyển text phác đồ", protocol: "Python In-process", x: 734, y: 231, w: 112, h: 38 });

  // Conn 6: Semantic Chunker -> BioLinkBERT Embedding Generator
  // Chunker right center (1230, 250) -> Embedder left center (1350, 250). Gap: 1230..1350 (120px)
  await createHVector("Conn: Chunker->Embedder", 1230, 1350, 250, "#0284c7");
  await makeRelPill(frameId, { text: "Truyền 512t chunks", protocol: "Python In-process", x: 1234, y: 231, w: 112, h: 38 });

  // Conn 7: Role & Tenancy Guard -> Filtered HNSW Vector Query Service
  // Guard right center (730, 495) -> Query Service left center (850, 495). Gap: 730..850 (120px)
  await createHVector("Conn: Guard->QueryService", 730, 850, 495, "#dc2626");
  await makeRelPill(frameId, { text: "Truyền bộ lọc Pre-filter", protocol: "ADR-0002 In-process", x: 734, y: 476, w: 112, h: 38 });

  // Conn 8: BioLinkBERT Embedding Generator -> Filtered HNSW Vector Query Service (Query Embedding)
  // Embedder (1450, 340) -> Query Service (1150, 405)
  await createOrthogonalVector("Conn: Embedder->QueryService", 1450, 340, 1150, 405, "#0284c7");
  await makeRelPill(frameId, { text: "Cung cấp 768d query vector", protocol: "Python In-process", x: 1210, y: 354, w: 180, h: 38 });

  // Conn 9: Filtered HNSW Vector Query Service -> Context Assembler
  // Query Service right center (1230, 495) -> Assembler left center (1350, 495). Gap: 1230..1350 (120px)
  await createHVector("Conn: QueryService->Assembler", 1230, 1350, 495, "#0284c7");
  await makeRelPill(frameId, { text: "Trả 5 chunks hợp lệ", protocol: "Python In-process", x: 1234, y: 476, w: 112, h: 38 });

  // Conn 10: Filtered HNSW Vector Query Service -> Qdrant Vector Database
  // Query Service bottom center (1040, 585) -> Qdrant top center (1040, 665)
  await createVVector("Conn: QueryService->Qdrant", 1040, 585, 665, "#0284c7");
  await makeRelPill(frameId, { text: "Truy vấn Top-5 + Pre-filter", protocol: "gRPC Port 6334", x: 950, y: 606, w: 180, h: 38 });

  // Conn 11: BioLinkBERT Embedding Generator -> Qdrant Vector Database (Batch Upsert)
  // Embedder bottom center (1540, 585) -> Qdrant top (1540, 665)
  await createVVector("Conn: Embedder->Qdrant", 1540, 585, 665, "#0284c7");
  await makeRelPill(frameId, { text: "Batch upsert 768d vectors", protocol: "gRPC Port 6334", x: 1450, y: 606, w: 180, h: 38 });

  // Conn 12: Context Assembler -> LLM Serving Service
  // Assembler right center (1730, 495) to LLM Serving left center (1830, 385). Gap: 1730..1830 (100px)
  await createOrthogonalVector("Conn: Assembler->LLM", 1730, 495, 1830, 385, "#0284c7");
  await makeRelPill(frameId, { text: "Gửi prompt trích dẫn", protocol: "HTTP REST 8000", x: 1732, y: 420, w: 96, h: 38 });

  console.log("=== VẼ HOÀN TẤT PERFECT V2 FRAME LAB 4 ===");
  console.log(`Node ID mới: ${frameId}`);

  // 9. Export PNG and SVG
  const pngPath = "LAB4/diagrams/figma_c4_rag_pipeline.png";
  const svgPath = "LAB4/diagrams/figma_c4_rag_pipeline.svg";

  console.log("8. Exporting high-res PNG and SVG...");
  const pngRes = await callFigma("export_image", { id: frameId, format: "png", scale: 1.5 });
  const b64 = pngRes && pngRes.data ? (pngRes.data.base64 || pngRes.data.data) : null;
  if (b64) {
    const buffer = Buffer.from(b64, 'base64');
    fs.writeFileSync(pngPath, buffer);
    console.log(`✓ Đã lưu PNG: ${pngPath} (${(buffer.length / 1024).toFixed(1)} KB)`);
  }

  const svgRes = await callFigma("export_svg", { id: frameId });
  if (svgRes && svgRes.data && (svgRes.data.svg || typeof svgRes.data === 'string')) {
    const svgContent = svgRes.data.svg || svgRes.data;
    fs.writeFileSync(svgPath, svgContent, 'utf8');
    console.log(`✓ Đã lưu SVG: ${svgPath} (${(Buffer.byteLength(svgContent) / 1024).toFixed(1)} KB)`);
  }

  return frameId;
}

main().catch(console.error);
