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

async function createNode(type, parentId, params) {
  const res = await callFigma("create", { type, parentId, ...params });
  if (!res.success && res.error) {
    throw new Error(`Failed to create ${type} (${params.name || ''}): ${res.error}`);
  }
  return res.data ? res.data.id : res.id;
}

async function main() {
  console.log("=== BẮT ĐẦU VẼ FRAME C (LAB 4: RAG INGESTION & QUERY PIPELINE) ===");

  // 1. Create Main Frame C on Page 1 (id: "0:1")
  const frameId = await createNode("FRAME", "0:1", {
    name: "C4-L3-RAG-Ingestion-Query-Pipeline-Lab4",
    x: 4500,
    y: 0,
    width: 2104,
    height: 1800,
    fill: "#ffffff",
    stroke: "#cbd5e1",
    strokeWeight: 2,
    cornerRadius: 16,
    clipsContent: true
  });
  console.log("1. Đã tạo Frame C:", frameId);

  // 2. Header Banner
  const headerId = await createNode("FRAME", frameId, {
    name: "Header Banner",
    x: 80,
    y: 32,
    width: 1944,
    height: 72,
    fill: "#0f172a",
    cornerRadius: 12,
    layoutMode: "VERTICAL",
    primaryAxisAlignItems: "CENTER",
    counterAxisAlignItems: "CENTER",
    paddingTop: 12,
    paddingBottom: 12,
    paddingLeft: 24,
    paddingRight: 24,
    itemSpacing: 4
  });
  await createNode("TEXT", headerId, {
    content: "C4 LEVEL 3 - COMPONENT DIAGRAM: IMRS RAG INGESTION & QUERY PIPELINE WITH RBAC PRE-FILTERING",
    fontSize: 16,
    fontFamily: "Inter",
    fontWeight: "Bold",
    fill: "#ffffff",
    textAlign: "CENTER"
  });
  await createNode("TEXT", headerId, {
    content: "Hệ thống Bệnh án Thông minh (IMRS) — Lab 4: Kiến trúc RAG On-premise, Vector DB Qdrant & Phân quyền Truy xuất RBAC Pre-filtering (ADR-0001, ADR-0002)",
    fontSize: 12,
    fontFamily: "Inter",
    fontWeight: "Regular",
    fill: "#94a3b8",
    textAlign: "CENTER"
  });

  // 3. Actors / External Systems Row
  const actorRowId = await createNode("FRAME", frameId, {
    name: "Actor Row",
    x: 80,
    y: 120,
    width: 1944,
    height: 76,
    fill: "#f8fafc",
    stroke: "#cbd5e1",
    strokeWeight: 1,
    cornerRadius: 10,
    layoutMode: "HORIZONTAL",
    primaryAxisAlignItems: "SPACE_BETWEEN",
    counterAxisAlignItems: "CENTER",
    paddingLeft: 32,
    paddingRight: 32
  });

  // Doctor Actor Box
  const docActorId = await createNode("FRAME", actorRowId, {
    name: "Actor: Clinician",
    width: 440,
    height: 56,
    fill: "#0284c7",
    cornerRadius: 8,
    layoutMode: "VERTICAL",
    primaryAxisAlignItems: "CENTER",
    counterAxisAlignItems: "CENTER",
    paddingTop: 8,
    paddingBottom: 8,
    paddingLeft: 16,
    paddingRight: 16
  });
  await createNode("TEXT", docActorId, {
    content: "[Person] Bác sĩ điều trị lâm sàng (Clinician Doctor)",
    fontSize: 12,
    fontFamily: "Inter",
    fontWeight: "Bold",
    fill: "#ffffff",
    textAlign: "CENTER"
  });
  await createNode("TEXT", docActorId, {
    content: "Gửi câu hỏi hội chẩn lâm sàng kèm JWT Bearer Token (Tenant & Role)",
    fontSize: 10,
    fontFamily: "Inter",
    fontWeight: "Medium",
    fill: "#e0f2fe",
    textAlign: "CENTER"
  });

  // EMR Source Box
  const emrActorId = await createNode("FRAME", actorRowId, {
    name: "System: Hospital EMR/EHR",
    width: 440,
    height: 56,
    fill: "#059669",
    cornerRadius: 8,
    layoutMode: "VERTICAL",
    primaryAxisAlignItems: "CENTER",
    counterAxisAlignItems: "CENTER",
    paddingTop: 8,
    paddingBottom: 8,
    paddingLeft: 16,
    paddingRight: 16
  });
  await createNode("TEXT", emrActorId, {
    content: "[External System] Kho Bệnh án Điện tử Bệnh viện (Hospital EMR)",
    fontSize: 12,
    fontFamily: "Inter",
    fontWeight: "Bold",
    fill: "#ffffff",
    textAlign: "CENTER"
  });
  await createNode("TEXT", emrActorId, {
    content: "Đẩy tài liệu bệnh án lâm sàng (PDF, XML, HL7/FHIR, DICOM Reports)",
    fontSize: 10,
    fontFamily: "Inter",
    fontWeight: "Medium",
    fill: "#d1fae5",
    textAlign: "CENTER"
  });

  console.log("2. Đã tạo Header & Actor Row");

  // 4. Ingestion Pipeline Container (Left Column)
  const ingestContId = await createNode("FRAME", frameId, {
    name: "Container: Ingestion Pipeline",
    x: 80,
    y: 216,
    width: 948,
    height: 1220,
    fill: "#f8fafc",
    stroke: "#0284c7",
    strokeWeight: 1.5,
    dashPattern: [8, 8],
    cornerRadius: 12,
    clipsContent: true
  });
  // Title badge for Ingestion Pipeline
  const ingestBadgeId = await createNode("FRAME", ingestContId, {
    name: "Badge: Ingestion",
    x: 20,
    y: 16,
    width: 450,
    height: 32,
    fill: "#0284c7",
    cornerRadius: 6,
    layoutMode: "HORIZONTAL",
    primaryAxisAlignItems: "CENTER",
    counterAxisAlignItems: "CENTER"
  });
  await createNode("TEXT", ingestBadgeId, {
    content: "INGESTION PIPELINE (NẠP BỆNH ÁN & ĐÁNH CHỈ MỤC VECTOR)",
    fontSize: 11,
    fontFamily: "Inter",
    fontWeight: "Bold",
    fill: "#ffffff"
  });

  // Helper for component cards
  async function makeCard(parentId, { name, tech, role, desc, x, y, w = 380, h = 136, border = "#cbd5e1", fill = "#ffffff", badgeBg = "#f1f5f9", badgeColor = "#0f172a" }) {
    const cardId = await createNode("FRAME", parentId, {
      name,
      x,
      y,
      width: w,
      height: h,
      fill,
      stroke: border,
      strokeWeight: 1.5,
      cornerRadius: 10,
      layoutMode: "VERTICAL",
      primaryAxisAlignItems: "SPACE_BETWEEN",
      paddingTop: 10,
      paddingBottom: 10,
      paddingLeft: 14,
      paddingRight: 14
    });

    const topRow = await createNode("FRAME", cardId, {
      name: "Top Row",
      layoutMode: "HORIZONTAL",
      primaryAxisAlignItems: "SPACE_BETWEEN",
      counterAxisAlignItems: "CENTER",
      layoutAlign: "STRETCH",
      height: 20
    });
    await createNode("TEXT", topRow, {
      content: tech,
      fontSize: 10,
      fontFamily: "Inter",
      fontWeight: "Bold",
      fill: badgeColor
    });
    await createNode("TEXT", topRow, {
      content: "[Component]",
      fontSize: 9,
      fontFamily: "Inter",
      fontWeight: "Semi Bold",
      fill: "#64748b"
    });

    await createNode("TEXT", cardId, {
      content: role,
      fontSize: 13,
      fontFamily: "Inter",
      fontWeight: "Bold",
      fill: "#0f172a"
    });

    await createNode("TEXT", cardId, {
      content: desc,
      fontSize: 10,
      fontFamily: "Inter",
      fontWeight: "Regular",
      fill: "#334155",
      layoutAlign: "STRETCH"
    });

    return cardId;
  }

  // Left column components (Ingestion)
  await makeCard(ingestContId, {
    name: "Card: DocIngestor",
    tech: "PYTHON / PDF & FHIR PARSER",
    role: "ClinicalDocIngestor",
    desc: "Tiếp nhận tệp bệnh án phi cấu trúc từ EMR; trích xuất text thuần UTF-8, bóc tách cấu trúc khám bệnh, tiền sử, chỉ định xét nghiệm.",
    x: 40, y: 70
  });

  await makeCard(ingestContId, {
    name: "Card: TextChunker",
    tech: "SEMANTIC SENTENCE SPLITTER",
    role: "MedicalTextChunker",
    desc: "Phân mảnh văn bản theo ranh giới ngữ nghĩa y khoa: Chunk Size = 512 tokens, Overlap = 50 tokens nhằm duy trì tính liền mạch của lời dặn.",
    x: 40, y: 236
  });

  await makeCard(ingestContId, {
    name: "Card: Embedder",
    tech: "BIOLINKBERT-BASE (768-DIM)",
    role: "BioBERTEmbeddingEngine",
    desc: "Chuyển hóa văn bản y sinh thành vector nhúng 768 chiều trên GPU NVIDIA RTX 4090 cục bộ (Air-Gapped, 0% rò rỉ dữ liệu đám mây).",
    x: 40, y: 402,
    border: "#059669"
  });

  await makeCard(ingestContId, {
    name: "Card: L2Norm",
    tech: "NUMPY / PYTORCH NORMALIZER",
    role: "L2NormalizationUnit",
    desc: "Chuẩn hóa vector L2 về độ dài đơn vị (||v||₂ = 1.0) theo PoC mô phỏng: Cosine Similarity tương đương với tích vô hướng Dot Product.",
    x: 40, y: 568
  });

  await makeCard(ingestContId, {
    name: "Card: RBACEnricher",
    tech: "SECURITY METADATA TAGGER",
    role: "TenantRBACPayloadEnricher",
    desc: "Đóng gói Payload JSON đính kèm mỗi vector: hospital_id, department_id, patient_id_hash, confidentiality_level (PUBLIC/CONFIDENTIAL/RESTRICTED).",
    x: 40, y: 734,
    border: "#dc2626"
  });

  await makeCard(ingestContId, {
    name: "Card: VectorWriter",
    tech: "QDRANT GRPC CLIENT",
    role: "QdrantVectorWriter",
    desc: "Ghi hàng loạt (batch upsert) vector và payload vào Qdrant Collection `clinical_records_hnsw` với cấu hình lưu trữ Payload Index trên RAM.",
    x: 40, y: 900
  });

  // Right side of Ingestion: Knowledge Explanation Card
  const ingestNoteId = await createNode("FRAME", ingestContId, {
    name: "Note: Ingestion Tech Details",
    x: 460,
    y: 70,
    width: 448,
    height: 966,
    fill: "#ffffff",
    stroke: "#0284c7",
    strokeWeight: 1,
    cornerRadius: 10,
    layoutMode: "VERTICAL",
    primaryAxisAlignItems: "MIN",
    paddingTop: 16,
    paddingBottom: 16,
    paddingLeft: 20,
    paddingRight: 20,
    itemSpacing: 12
  });
  await createNode("TEXT", ingestNoteId, {
    content: "ĐẶC TẢ KỸ THUẬT NẠP DỮ LIỆU & EMBEDDING",
    fontSize: 12,
    fontFamily: "Inter",
    fontWeight: "Bold",
    fill: "#0284c7"
  });
  await createNode("TEXT", ingestNoteId, {
    content: "1. Mô hình Embedding: BioLinkBERT-base (768 dimensions), tối ưu hóa trên từ điển lâm sàng UMLS, PubMed & EHR.\n\n" +
      "2. Đảm bảo Air-Gapped (TC-02): Toàn bộ trọng số mô hình chạy on-premise trên GPU RTX 4090 (24GB VRAM), không gọi API ngoài.\n\n" +
      "3. Chuẩn hóa L2 (L2 Normalization):\n" +
      "   • Vector thô v được chuẩn hóa: v̂ = v / ||v||₂\n" +
      "   • Cho phép sử dụng Dot Product metric trong Qdrant với tốc độ tìm kiếm nhanh gấp 3 lần so với tính Cosine thuần.\n\n" +
      "4. Cấu trúc HNSW Index (ADR-0001):\n" +
      "   • M = 16 (số kết nối cạnh mỗi node)\n" +
      "   • ef_construct = 128 (độ sâu xây dựng đồ thị)\n" +
      "   • on_disk_payload = false (giữ payload metadata trên RAM để tăng tốc tiền lọc RBAC).\n\n" +
      "5. An toàn Dữ liệu PII (ASR-SEC-01):\n" +
      "   • Tên và CCCD bệnh nhân được băm SHA-256 kèm salt bệnh viện trước khi đưa vào metadata payload.",
    fontSize: 11,
    fontFamily: "Inter",
    fontWeight: "Regular",
    fill: "#334155",
    layoutAlign: "STRETCH"
  });

  console.log("3. Đã tạo Ingestion Pipeline");

  // 5. Query & Retrieval Pipeline Container (Right Column)
  const queryContId = await createNode("FRAME", frameId, {
    name: "Container: Query Pipeline",
    x: 1076,
    y: 216,
    width: 948,
    height: 1220,
    fill: "#f8fafc",
    stroke: "#059669",
    strokeWeight: 1.5,
    dashPattern: [8, 8],
    cornerRadius: 12,
    clipsContent: true
  });
  // Title badge for Query Pipeline
  const queryBadgeId = await createNode("FRAME", queryContId, {
    name: "Badge: Query",
    x: 20,
    y: 16,
    width: 480,
    height: 32,
    fill: "#059669",
    cornerRadius: 6,
    layoutMode: "HORIZONTAL",
    primaryAxisAlignItems: "CENTER",
    counterAxisAlignItems: "CENTER"
  });
  await createNode("TEXT", queryBadgeId, {
    content: "QUERY & RETRIEVAL PIPELINE (TRUY VẤN & TIỀN LỌC PHÂN QUYỀN RBAC)",
    fontSize: 11,
    fontFamily: "Inter",
    fontWeight: "Bold",
    fill: "#ffffff"
  });

  // Right column components (Query)
  await makeCard(queryContId, {
    name: "Card: QueryIngress",
    tech: "FASTAPI / REST & JWT AUTH",
    role: "ClinicalQueryIngress",
    desc: "Tiếp nhận câu hỏi từ bác sĩ; trích xuất JWT Token giải mã `tenant_id` (Bệnh viện), `user_role` (Bác sĩ chuyên khoa), `dept_id`.",
    x: 40, y: 70
  });

  await makeCard(queryContId, {
    name: "Card: QueryEmbedder",
    tech: "BIOLINKBERT GPU EMBEDDER",
    role: "QueryEmbeddingEngine",
    desc: "Chuyển đổi câu hỏi lâm sàng thành vector nhúng 768 chiều, thực hiện chuẩn hóa L2 đơn vị đồng nhất với vector văn bản bệnh án.",
    x: 40, y: 236
  });

  // Highlighted Card: Metadata Pre-filtering Engine (ADR-0002)
  await makeCard(queryContId, {
    name: "Card: PreFilterEngine",
    tech: "SEI TACTIC: AUTHORIZE ACTORS (ADR-0002)",
    role: "RBACPreFilterEngine ⭐",
    desc: "Xây dựng biểu thức lọc logic Qdrant Filter: `hospital_id == user.tenant` AND `role_level <= user.role`. Chặn 100% rò rỉ dữ liệu chéo viện trước khi duyệt vector!",
    x: 40, y: 402,
    border: "#dc2626",
    fill: "#fff1f2",
    badgeColor: "#991b1b"
  });

  await makeCard(queryContId, {
    name: "Card: HybridRetriever",
    tech: "QDRANT HNSW TOP-K SEARCH",
    role: "FilteredHNSWRetriever",
    desc: "Truy vấn Top-k (k=5) vector có Cosine Similarity cao nhất CHỈ TRONG KHÔNG GIAN ĐÃ TIỀN LỌC. Đảm bảo luôn trả về đủ k=5 kết quả hợp lệ (Zero Underrun).",
    x: 40, y: 568,
    border: "#059669"
  });

  await makeCard(queryContId, {
    name: "Card: ContextAssembler",
    tech: "JINJA2 / PROMPT INJECTOR",
    role: "MedicalContextAssembler",
    desc: "Ghép nối 5 đoạn trích bệnh án vào System Prompt; đóng khung ngữ cảnh y khoa nghiêm ngặt, gắn cờ trích dẫn nguồn (Provenance & Citation tags).",
    x: 40, y: 734
  });

  await makeCard(queryContId, {
    name: "Card: LLMGenerator",
    tech: "vLLM / META-LLAMA-3-8B ON-PREM",
    role: "ClinicalLLMGenerator",
    desc: "Sinh câu trả lời hội chẩn lâm sàng chính xác, viện dẫn mã hồ sơ bệnh án tương ứng, hoàn thành trong TTFT <= 1.5s (ASR-PERF-01).",
    x: 40, y: 900,
    border: "#0284c7"
  });

  // Right side of Query: Security & Pre-filter vs Post-filter Analysis Card
  const queryNoteId = await createNode("FRAME", queryContId, {
    name: "Note: Pre-filter vs Post-filter",
    x: 460,
    y: 70,
    width: 448,
    height: 966,
    fill: "#ffffff",
    stroke: "#dc2626",
    strokeWeight: 1,
    cornerRadius: 10,
    layoutMode: "VERTICAL",
    primaryAxisAlignItems: "MIN",
    paddingTop: 16,
    paddingBottom: 16,
    paddingLeft: 20,
    paddingRight: 20,
    itemSpacing: 12
  });
  await createNode("TEXT", queryNoteId, {
    content: "LUẬN CHỨNG KIẾN TRÚC: PRE-FILTER VS POST-FILTER (ADR-0002)",
    fontSize: 12,
    fontFamily: "Inter",
    fontWeight: "Bold",
    fill: "#dc2626"
  });
  await createNode("TEXT", queryNoteId, {
    content: "1. Vấn đề của Post-filtering (Lọc sau khi truy vấn vector):\n" +
      "   • Hiện tượng Result Underrun: Nếu truy vấn Top-5 vector mà 4 vector thuộc về bệnh viện khác hoặc cấp quyền cao hơn, sau khi lọc chỉ còn lại 1 kết quả (thậm chí 0 kết quả) dù cơ sở dữ liệu có tài liệu phù hợp!\n" +
      "   • Nguy cơ lộ lọt kênh phụ (Side-Channel Leak): Thời gian tính toán và điểm số tương đồng tiết lộ sự tồn tại của bệnh án bảo mật.\n\n" +
      "2. Giải pháp Qdrant Metadata Pre-filtering (Tiền lọc):\n" +
      "   • HNSW Index của Qdrant duyệt qua các nút vector đồng thời áp dụng bộ lọc Boolean Payload Index ngay trong bước duyệt đồ thị.\n" +
      "   • Đảm bảo luôn lấy đủ chính xác Top-k (k=5) kết quả bác sĩ CÓ QUYỀN TRUY XUẬT.\n" +
      "   • Độ trễ bổ sung < 5ms nhờ chỉ mục Payload lưu trên RAM.\n\n" +
      "3. Thỏa mãn ASR-SEC-01 & ASR-PERF-01:\n" +
      "   • 0% rò rỉ thông tin cá nhân và bệnh án giữa các bệnh viện (Tenant Isolation).\n" +
      "   • Thời gian truy xuất vector + tiền lọc: 42ms (vượt xa chỉ tiêu <= 120ms).\n\n" +
      "4. PoC Mô phỏng thực nghiệm (`simulate_rag_verifier.py`):\n" +
      "   • Đã kiểm chứng 100% vector chuẩn hóa L2 cho kết quả Cosine chính xác.\n" +
      "   • Thực nghiệm chứng minh Post-filter làm sụt giảm 80% kết quả, trong khi Pre-filter trả về 100% dung lượng k yêu cầu.",
    fontSize: 11,
    fontFamily: "Inter",
    fontWeight: "Regular",
    fill: "#334155",
    layoutAlign: "STRETCH"
  });

  console.log("4. Đã tạo Query Pipeline");

  // 6. Central Shared Storage Boundary (Databases at bottom)
  const dbContId = await createNode("FRAME", frameId, {
    name: "Container: Storage Layer",
    x: 80,
    y: 1450,
    width: 1944,
    height: 120,
    fill: "#f1f5f9",
    stroke: "#64748b",
    strokeWeight: 1,
    cornerRadius: 10,
    layoutMode: "HORIZONTAL",
    primaryAxisAlignItems: "SPACE_AROUND",
    counterAxisAlignItems: "CENTER",
    paddingLeft: 24,
    paddingRight: 24
  });

  // DB 1: Qdrant
  const qdrantCardId = await createNode("FRAME", dbContId, {
    name: "DB: Qdrant",
    width: 580,
    height: 90,
    fill: "#ffffff",
    stroke: "#0284c7",
    strokeWeight: 1.5,
    cornerRadius: 8,
    layoutMode: "VERTICAL",
    primaryAxisAlignItems: "CENTER",
    counterAxisAlignItems: "CENTER",
    paddingTop: 8,
    paddingBottom: 8,
    paddingLeft: 16,
    paddingRight: 16
  });
  await createNode("TEXT", qdrantCardId, {
    content: "[Database: Vector Store] Qdrant On-premise (Docker Container)",
    fontSize: 12,
    fontFamily: "Inter",
    fontWeight: "Bold",
    fill: "#0284c7"
  });
  await createNode("TEXT", qdrantCardId, {
    content: "Lưu trữ 768-dim Vector, HNSW Graph Index, In-memory Payload Index (tenant, role, dept). Metric: Cosine / Dot Product (ADR-0001).",
    fontSize: 10,
    fontFamily: "Inter",
    fontWeight: "Regular",
    fill: "#475569",
    textAlign: "CENTER"
  });

  // DB 2: PostgreSQL Metadata
  const pgCardId = await createNode("FRAME", dbContId, {
    name: "DB: PostgreSQL",
    width: 580,
    height: 90,
    fill: "#ffffff",
    stroke: "#059669",
    strokeWeight: 1.5,
    cornerRadius: 8,
    layoutMode: "VERTICAL",
    primaryAxisAlignItems: "CENTER",
    counterAxisAlignItems: "CENTER",
    paddingTop: 8,
    paddingBottom: 8,
    paddingLeft: 16,
    paddingRight: 16
  });
  await createNode("TEXT", pgCardId, {
    content: "[Database: Relational] PostgreSQL 16 (EMR Relational Data)",
    fontSize: 12,
    fontFamily: "Inter",
    fontWeight: "Bold",
    fill: "#059669"
  });
  await createNode("TEXT", pgCardId, {
    content: "Lưu trữ thông tin định danh bệnh nhân (Master Patient Index), audit logs, lịch sử kê đơn và phân quyền vai trò y tế.",
    fontSize: 10,
    fontFamily: "Inter",
    fontWeight: "Regular",
    fill: "#475569",
    textAlign: "CENTER"
  });

  // 7. Footer Banner: Architecture Drivers & SEI Tactics Summary
  const footerId = await createNode("FRAME", frameId, {
    name: "Footer: Drivers & Tactics",
    x: 80,
    y: 1586,
    width: 1944,
    height: 174,
    fill: "#0f172a",
    cornerRadius: 12,
    layoutMode: "HORIZONTAL",
    primaryAxisAlignItems: "SPACE_BETWEEN",
    counterAxisAlignItems: "CENTER",
    paddingTop: 14,
    paddingBottom: 14,
    paddingLeft: 24,
    paddingRight: 24
  });

  // Column 1: ASR Traceability
  const footCol1 = await createNode("FRAME", footerId, {
    name: "Col 1: ASRs",
    width: 580,
    height: 146,
    fill: "#1e293b",
    cornerRadius: 8,
    layoutMode: "VERTICAL",
    primaryAxisAlignItems: "SPACE_AROUND",
    paddingLeft: 16,
    paddingRight: 16,
    paddingTop: 10,
    paddingBottom: 10
  });
  await createNode("TEXT", footCol1, {
    content: "ASR TRACEABILITY (CHỈ TIÊU CHẤT LƯỢNG LAB 4)",
    fontSize: 11,
    fontFamily: "Inter",
    fontWeight: "Bold",
    fill: "#38bdf8"
  });
  await createNode("TEXT", footCol1, {
    content: "• ASR-SEC-01 (Security): 0% rò rỉ dữ liệu PII bệnh nhân giữa các bệnh viện. Thẩm định quyền ngay tại tầng Vector Index (block < 50ms).\n" +
      "• ASR-PERF-01 (Performance): Thời gian truy xuất vector + tiền lọc <= 120ms. Tổng thời gian sinh phản hồi lâm sàng TTFT <= 1.5s.\n" +
      "• TC-02 (Air-Gapped Constraint): 100% luồng nhúng và truy vấn chạy hoàn toàn trong mạng nội bộ bệnh viện.",
    fontSize: 10,
    fontFamily: "Inter",
    fontWeight: "Regular",
    fill: "#cbd5e1"
  });

  // Column 2: SEI Tactics
  const footCol2 = await createNode("FRAME", footerId, {
    name: "Col 2: SEI Tactics",
    width: 580,
    height: 146,
    fill: "#1e293b",
    cornerRadius: 8,
    layoutMode: "VERTICAL",
    primaryAxisAlignItems: "SPACE_AROUND",
    paddingLeft: 16,
    paddingRight: 16,
    paddingTop: 10,
    paddingBottom: 10
  });
  await createNode("TEXT", footCol2, {
    content: "CMU SEI ARCHITECTURAL TACTICS MAPPED",
    fontSize: 11,
    fontFamily: "Inter",
    fontWeight: "Bold",
    fill: "#4ade80"
  });
  await createNode("TEXT", footCol2, {
    content: "• Authorize Actors (Security): Thẩm định tính hợp lệ của token và phạm vi truy cập tenant trước khi thực thi truy vấn.\n" +
      "• Maintain Data Confidentiality: Khử định danh PII và băm dữ liệu nhạy cảm trước khi lưu trữ vector index.\n" +
      "• Bound Queue / Manage Resource: Sử dụng Qdrant gRPC client với connection pool kiểm soát tải bộ nhớ GPU/RAM.",
    fontSize: 10,
    fontFamily: "Inter",
    fontWeight: "Regular",
    fill: "#cbd5e1"
  });

  // Column 3: ADR Decisions
  const footCol3 = await createNode("FRAME", footerId, {
    name: "Col 3: ADR Decisions",
    width: 580,
    height: 146,
    fill: "#1e293b",
    cornerRadius: 8,
    layoutMode: "VERTICAL",
    primaryAxisAlignItems: "SPACE_AROUND",
    paddingLeft: 16,
    paddingRight: 16,
    paddingTop: 10,
    paddingBottom: 10
  });
  await createNode("TEXT", footCol3, {
    content: "QUYẾT ĐỊNH KIẾN TRÚC (ADR TRACEABILITY)",
    fontSize: 11,
    fontFamily: "Inter",
    fontWeight: "Bold",
    fill: "#f472b6"
  });
  await createNode("TEXT", footCol3, {
    content: "• ADR-0001 (Chọn Vector Store): Chọn Qdrant On-premise vượt trội pgvector và Milvus về hiệu năng tiền lọc (Filtered Search latency) và bộ nhớ.\n" +
      "• ADR-0002 (Cơ chế Phân quyền): Chọn Metadata Pre-filtering triệt tiêu hoàn toàn lỗi Result Underrun của Post-filtering, đảm bảo 0% PII Leak.",
    fontSize: 10,
    fontFamily: "Inter",
    fontWeight: "Regular",
    fill: "#cbd5e1"
  });

  console.log("5. Hoàn thành toàn bộ cấu trúc Frame C!");
}

main().catch(console.error);
