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

async function main() {
  console.log("=== BẮT ĐẦU VẼ FRAME D (LAB 5: LLM SERVING GATEWAY & DYNAMIC BATCHING) ===");

  // 1. Create Main Frame D on Page 1 (id: "0:1")
  const frameId = await createNode("FRAME", "0:1", {
    name: "C4-L3-LLM-Serving-Dynamic-Batching-Lab5",
    x: 6750,
    y: 0,
    width: 2104,
    height: 1800,
    fill: "#ffffff",
    stroke: "#cbd5e1",
    strokeWeight: 2,
    cornerRadius: 16,
    clipsContent: true
  });
  console.log("1. Đã tạo Frame D:", frameId);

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
    content: "C4 LEVEL 3 - COMPONENT DIAGRAM: LLM SERVING GATEWAY & DYNAMIC BATCHING ENGINE",
    fontSize: 16,
    fontFamily: "Inter",
    fontWeight: "Bold",
    fill: "#ffffff",
    textAlign: "CENTER"
  });
  await createNode("TEXT", headerId, {
    content: "Hệ thống Bệnh án Thông minh (IMRS) — Lab 5: Tối ưu hóa Thông lượng Phục vụ Mô hình Trên 1x RTX 4090 GPU (24GB VRAM) (ADR-0003)",
    fontSize: 12,
    fontFamily: "Inter",
    fontWeight: "Regular",
    fill: "#94a3b8",
    textAlign: "CENTER"
  });

  // 3. Actors / Request Sources Row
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
    content: "[Person] Y Bác sĩ Lâm sàng (Clinicians)",
    fontSize: 12,
    fontFamily: "Inter",
    fontWeight: "Bold",
    fill: "#ffffff",
    textAlign: "CENTER"
  });
  await createNode("TEXT", docActorId, {
    content: "Gửi yêu cầu chẩn đoán, hội chẩn, tóm tắt bệnh án đồng thời qua WebUI",
    fontSize: 10,
    fontFamily: "Inter",
    fontWeight: "Medium",
    fill: "#e0f2fe",
    textAlign: "CENTER"
  });

  const agentActorId = await createNode("FRAME", actorRowId, {
    name: "System: Agent Orchestrator",
    width: 440,
    height: 56,
    fill: "#6366f1",
    cornerRadius: 8,
    layoutMode: "VERTICAL",
    primaryAxisAlignItems: "CENTER",
    counterAxisAlignItems: "CENTER",
    paddingTop: 8,
    paddingBottom: 8,
    paddingLeft: 16,
    paddingRight: 16
  });
  await createNode("TEXT", agentActorId, {
    content: "[Container] Microservices / Multi-Agent Bus (CAAN)",
    fontSize: 12,
    fontFamily: "Inter",
    fontWeight: "Bold",
    fill: "#ffffff",
    textAlign: "CENTER"
  });
  await createNode("TEXT", agentActorId, {
    content: "Các tác nhân AI chuyên khoa gọi suy luận LLM theo luồng Poisson (λ = 10 req/s)",
    fontSize: 10,
    fontFamily: "Inter",
    fontWeight: "Medium",
    fill: "#e0e7ff",
    textAlign: "CENTER"
  });

  console.log("2. Đã tạo Header & Actor Row");

  // 4. Left Column: LLM Serving Gateway Boundary
  const gwContId = await createNode("FRAME", frameId, {
    name: "Container: LLM Serving Gateway",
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

  const gwBadgeId = await createNode("FRAME", gwContId, {
    name: "Badge: Gateway",
    x: 20,
    y: 16,
    width: 480,
    height: 32,
    fill: "#0284c7",
    cornerRadius: 6,
    layoutMode: "HORIZONTAL",
    primaryAxisAlignItems: "CENTER",
    counterAxisAlignItems: "CENTER"
  });
  await createNode("TEXT", gwBadgeId, {
    content: "LLM SERVING GATEWAY (ĐIỀU PHỐI DYNAMIC BATCHING & GIẢM TẢI)",
    fontSize: 11,
    fontFamily: "Inter",
    fontWeight: "Bold",
    fill: "#ffffff"
  });

  await makeCard(gwContId, {
    name: "Card: RateLimiter",
    tech: "SEI TACTIC: MANAGE RATE (TOKEN BUCKET)",
    role: "IngressRateLimiter",
    desc: "Kiểm soát tốc độ yêu cầu: r = 30 req/s, Burst = 10. Ngăn chặn hiện tượng giông bão yêu cầu (request surge) làm tràn hàng đợi đệm.",
    x: 40, y: 70
  });

  await makeCard(gwContId, {
    name: "Card: QueueBuffer",
    tech: "SEI TACTIC: BOUND QUEUE (CAPACITY = 64)",
    role: "BoundedRequestQueue",
    desc: "Hàng đợi đệm bất đồng bộ (Asyncio Queue) dung lượng hữu hạn 64 slots. Kích hoạt Backpressure (HTTP 429) khi hàng đợi đầy, chống OOM GPU/RAM.",
    x: 40, y: 236
  });

  // Highlighted: Dual-Trigger Dynamic Batching Engine (ADR-0003)
  await makeCard(gwContId, {
    name: "Card: BatcherEngine",
    tech: "SEI TACTIC: DYNAMIC BATCHING (ADR-0003)",
    role: "DualTriggerDynamicBatcher ⭐",
    desc: "Cơ chế kích hoạt kép: Gom đủ B = 4 requests HOẶC hết thời gian chờ T_wait = 50ms. Đạt cân bằng tối ưu: p95 TTFT = 1.20s (ASR-PERF-01 <= 1.5s), tải ρ = 0.50.",
    x: 40, y: 402,
    border: "#dc2626",
    fill: "#fff1f2",
    badgeColor: "#991b1b"
  });

  await makeCard(gwContId, {
    name: "Card: CircuitBreaker",
    tech: "SEI TACTIC: CIRCUIT BREAKER (3 STATES)",
    role: "GPUCircuitBreaker",
    desc: "Bộ ngắt mạch 3 trạng thái: Closed (bình thường), Open (ngắt GPU khi lỗi > 50% trong 10s), Half-Open (thử nghiệm 5 requests sau 30s cooldown).",
    x: 40, y: 568,
    border: "#ea580c"
  });

  await makeCard(gwContId, {
    name: "Card: FailoverRouter",
    tech: "SEI TACTIC: GRACEFUL DEGRADATION",
    role: "FailoverRoutingController",
    desc: "Định tuyến sang CPU PyTorch Fallback Worker khi GPU lỗi hoặc Circuit Breaker mở. Đảm bảo hệ thống không bao giờ crash (ASR-AVAIL-01).",
    x: 40, y: 734,
    border: "#059669"
  });

  await makeCard(gwContId, {
    name: "Card: MetricsExporter",
    tech: "PROMETHEUS & OPENTELEMETRY",
    role: "PrometheusMetricsExporter",
    desc: "Thu thập số liệu thời gian thực: TTFT p50/p95/p99, Throughput (tokens/s), Queue Depth, GPU VRAM Utilization, Circuit Breaker State.",
    x: 40, y: 900
  });

  // Right side of Gateway: Capacity Estimation & Simulation Comparison
  const gwNoteId = await createNode("FRAME", gwContId, {
    name: "Note: Dynamic Batching Analysis",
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
  await createNode("TEXT", gwNoteId, {
    content: "KẾT QUẢ MÔ PHỎNG & ĐÁNH GIÁ CÔNG SUẤT (ADR-0003)",
    fontSize: 12,
    fontFamily: "Inter",
    fontWeight: "Bold",
    fill: "#0284c7"
  });
  await createNode("TEXT", gwNoteId, {
    content: "1. So sánh 3 Cấu hình Batch Size (File `capacity_estimation.xlsx`):\n\n" +
      "   • Kịch bản 1 (Batch Size = 1 - Không gom lô):\n" +
      "     - Hệ số sử dụng: ρ = (10 × 0.133)/1 = 1.33 (> 1.0 Quá tải nghiêm trọng!)\n" +
      "     - Kết quả mô phỏng: p95 TTFT = 3.45s ❌ (Vi phạm ASR-PERF-01 <= 1.5s)\n" +
      "     - Hàng đợi tích lũy vô hạn, gây timeout hàng loạt.\n\n" +
      "   • Kịch bản 2 (Batch Size = 4 - Cấu hình đề xuất ADR-0003):\n" +
      "     - Hệ số sử dụng: ρ = (10 × 0.200)/4 = 0.50 ✅ (Vùng hoạt động lý tưởng)\n" +
      "     - Kết quả mô phỏng: p95 TTFT = 1.20s ✅ (Thỏa mãn ASR-PERF-01 <= 1.5s)\n" +
      "     - Thông lượng: 20.0 req/s, bộ nhớ KV-Cache chiếm 12.8GB VRAM (An toàn).\n\n" +
      "   • Kịch bản 3 (Batch Size = 8 - Gom lô cực đại):\n" +
      "     - Hệ số sử dụng: ρ = (10 × 0.300)/8 = 0.38 (Tải thấp)\n" +
      "     - Kết quả mô phỏng: p95 TTFT = 1.38s (Đạt chỉ tiêu)\n" +
      "     - Nhược điểm: Chiếm tới 21.6GB VRAM, rủi ro OOM cao khi tài liệu dài, độ trễ batch timeout 50ms làm tăng thời gian chờ của request đầu tiên.\n\n" +
      "2. Kết luận thực nghiệm (`simulate_dynamic_batching.py`):\n" +
      "   • Batch Size = 4 kết hợp Max Wait Time = 50ms là điểm cân bằng Pareto hoàn hảo giữa TTFT và an toàn bộ nhớ.",
    fontSize: 11,
    fontFamily: "Inter",
    fontWeight: "Regular",
    fill: "#334155",
    layoutAlign: "STRETCH"
  });

  console.log("3. Đã tạo LLM Serving Gateway Boundary");

  // 5. Right Column: Execution Runtime & Model Workers Boundary
  const execContId = await createNode("FRAME", frameId, {
    name: "Container: Execution Runtime",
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

  const execBadgeId = await createNode("FRAME", execContId, {
    name: "Badge: Execution",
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
  await createNode("TEXT", execBadgeId, {
    content: "EXECUTION RUNTIME & WORKERS (TẦNG THỰC THI SUY LUẬN MÔ HÌNH)",
    fontSize: 11,
    fontFamily: "Inter",
    fontWeight: "Bold",
    fill: "#ffffff"
  });

  await makeCard(execContId, {
    name: "Card: PrimaryGPUWorker",
    tech: "VLLM / PAGEDATTENTION (AWQ FP16)",
    role: "vLLM Primary Serving Worker",
    desc: "Chạy mô hình Meta-Llama-3-8B-Instruct trên GPU NVIDIA RTX 4090 24GB VRAM. Sử dụng PagedAttention triệt tiêu phân mảnh bộ nhớ KV-Cache.",
    x: 40, y: 70,
    border: "#059669"
  });

  await makeCard(execContId, {
    name: "Card: FallbackCPUWorker",
    tech: "PYTORCH INT8 / ON-PREM CPU",
    role: "PyTorch Fallback CPU Worker",
    desc: "Dự phòng khẩn cấp trên Intel Xeon CPU (INT8 Quantized). Kích hoạt khi Circuit Breaker OPEN; độ trễ xử lý <= 3.0s (ASR-AVAIL-01).",
    x: 40, y: 236,
    border: "#ea580c"
  });

  await makeCard(execContId, {
    name: "Card: VRAMWatchdog",
    tech: "NVIDIA NVML MEMORY MONITOR",
    role: "VRAMCapacityWatchdog",
    desc: "Giám sát dung lượng VRAM thực tế chu kỳ 100ms. Ngưỡng cảnh báo 22GB (91.6%): tự động hạ Batch Size xuống 2 hoặc từ chối request mới.",
    x: 40, y: 402
  });

  // Circuit Breaker State Machine Box
  const cbBoxId = await createNode("FRAME", execContId, {
    name: "Card: CB State Machine",
    x: 40,
    y: 568,
    width: 380,
    height: 468,
    fill: "#ffffff",
    stroke: "#ea580c",
    strokeWeight: 1.5,
    cornerRadius: 10,
    layoutMode: "VERTICAL",
    primaryAxisAlignItems: "SPACE_AROUND",
    paddingTop: 14,
    paddingBottom: 14,
    paddingLeft: 16,
    paddingRight: 16
  });
  await createNode("TEXT", cbBoxId, {
    content: "SƠ ĐỒ TRẠNG THÁI CIRCUIT BREAKER (SEI FAULT TOLERANCE)",
    fontSize: 11,
    fontFamily: "Inter",
    fontWeight: "Bold",
    fill: "#ea580c"
  });

  const state1 = await createNode("FRAME", cbBoxId, {
    name: "State: Closed",
    width: 348,
    height: 70,
    fill: "#f0fdf4",
    stroke: "#22c55e",
    strokeWeight: 1,
    cornerRadius: 8,
    layoutMode: "VERTICAL",
    primaryAxisAlignItems: "CENTER",
    counterAxisAlignItems: "CENTER",
    paddingLeft: 8, paddingRight: 8
  });
  await createNode("TEXT", state1, { content: "TRẠNG THÁI: CLOSED (BÌNH THƯỜNG)", fontSize: 10, fontFamily: "Inter", fontWeight: "Bold", fill: "#15803d" });
  await createNode("TEXT", state1, { content: "100% request định tuyến tới GPU vLLM Worker. Tỷ lệ lỗi < 50%.", fontSize: 9, fontFamily: "Inter", fontWeight: "Regular", fill: "#166534", textAlign: "CENTER" });

  const state2 = await createNode("FRAME", cbBoxId, {
    name: "State: Open",
    width: 348,
    height: 70,
    fill: "#fef2f2",
    stroke: "#ef4444",
    strokeWeight: 1,
    cornerRadius: 8,
    layoutMode: "VERTICAL",
    primaryAxisAlignItems: "CENTER",
    counterAxisAlignItems: "CENTER",
    paddingLeft: 8, paddingRight: 8
  });
  await createNode("TEXT", state2, { content: "TRẠNG THÁI: OPEN (NGẮT MẠCH GPU)", fontSize: 10, fontFamily: "Inter", fontWeight: "Bold", fill: "#b91c1c" });
  await createNode("TEXT", state2, { content: "Kích hoạt khi tỷ lệ lỗi > 50% trong 10s. Chuyển hướng 100% sang CPU Worker trong 30s.", fontSize: 9, fontFamily: "Inter", fontWeight: "Regular", fill: "#991b1b", textAlign: "CENTER" });

  const state3 = await createNode("FRAME", cbBoxId, {
    name: "State: Half-Open",
    width: 348,
    height: 70,
    fill: "#fffbeb",
    stroke: "#f59e0b",
    strokeWeight: 1,
    cornerRadius: 8,
    layoutMode: "VERTICAL",
    primaryAxisAlignItems: "CENTER",
    counterAxisAlignItems: "CENTER",
    paddingLeft: 8, paddingRight: 8
  });
  await createNode("TEXT", state3, { content: "TRẠNG THÁI: HALF-OPEN (THỬ NGHIỆM PHỤC HỒI)", fontSize: 10, fontFamily: "Inter", fontWeight: "Bold", fill: "#b45309" });
  await createNode("TEXT", state3, { content: "Cho phép 5 request thăm dò tới GPU. Nếu thành công 100% -> Closed; nếu lỗi -> Open lại.", fontSize: 9, fontFamily: "Inter", fontWeight: "Regular", fill: "#92400e", textAlign: "CENTER" });

  // Right side of Execution: Hardware Topology & PagedAttention Math
  const execNoteId = await createNode("FRAME", execContId, {
    name: "Note: Hardware Topology",
    x: 460,
    y: 70,
    width: 448,
    height: 966,
    fill: "#ffffff",
    stroke: "#059669",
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
  await createNode("TEXT", execNoteId, {
    content: "ĐẶC TẢ TÀI NGUYÊN PHẦN CỨNG & VRAM (TC-01, TC-02)",
    fontSize: 12,
    fontFamily: "Inter",
    fontWeight: "Bold",
    fill: "#059669"
  });
  await createNode("TEXT", execNoteId, {
    content: "1. Giới hạn Phần cứng Khắt khe (TC-01):\n" +
      "   • 1x NVIDIA GeForce RTX 4090 GPU (24GB GDDR6X VRAM, 16,384 CUDA cores, 512 Tensor cores).\n" +
      "   • Host System: 1x Intel Xeon Gold CPU (32 vCPUs), 64GB DDR5 System RAM, 2TB NVMe PCIe 4.0 SSD.\n" +
      "   • Chi phí phần cứng: ~12,500 USD (nằm trong trần ngân sách 15,000 USD BC-01).\n\n" +
      "2. Phân bổ Bộ nhớ VRAM 24GB:\n" +
      "   • Trọng số Mô hình (Model Weights AWQ 4-bit): ~5.5 GB\n" +
      "   • CUDA Kernels, Pytorch Runtime overhead: ~1.5 GB\n" +
      "   • VRAM khả dụng cho Paged KV-Cache: ~15.0 GB\n" +
      "   • Bộ đệm an toàn dự phòng OOM (Safety Buffer): ~2.0 GB\n\n" +
      "3. Công thức Ước lượng KV-Cache của PagedAttention:\n" +
      "   • K_size = 2 × n_layers × n_heads × d_head × n_tokens × bytes_per_elem\n" +
      "   • Với Llama-3-8B (32 layers, 32 heads, dim 128, 16-bit float):\n" +
      "     Mỗi token tiêu thụ xấp xỉ 0.5 MB KV-Cache.\n" +
      "   • Tại Batch Size = 4 với độ dài ngữ cảnh trung bình 2,048 tokens:\n" +
      "     Bộ nhớ KV-Cache = 4 × 2,048 × 0.5 MB ≈ 4.1 GB (Hoàn toàn nằm trong 15GB khả dụng).\n\n" +
      "4. Thỏa mãn ASR-AVAIL-01 (Độ sẵn sàng cao):\n" +
      "   • Khi GPU quá tải hoặc mất điện cục bộ GPU, CPU Worker duy trì phục vụ khẩn cấp với độ trễ <= 3.0s, không để rơi rớt bất kỳ đơn thuốc hay kết quả khám nào.",
    fontSize: 11,
    fontFamily: "Inter",
    fontWeight: "Regular",
    fill: "#334155",
    layoutAlign: "STRETCH"
  });

  console.log("4. Đã tạo Execution Runtime Boundary");

  // 6. Infrastructure Layer Container (Bottom)
  const infraContId = await createNode("FRAME", frameId, {
    name: "Container: Hardware Layer",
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

  const gpuCard = await createNode("FRAME", infraContId, {
    name: "H/W: RTX 4090",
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
  await createNode("TEXT", gpuCard, {
    content: "[Hardware: GPU Primary] 1x NVIDIA RTX 4090 (24GB GDDR6X)",
    fontSize: 12,
    fontFamily: "Inter",
    fontWeight: "Bold",
    fill: "#0284c7"
  });
  await createNode("TEXT", gpuCard, {
    content: "Phục vụ luồng suy luận chính (vLLM PagedAttention AWQ 4-bit, Batch 4, TTFT 1.20s).",
    fontSize: 10,
    fontFamily: "Inter",
    fontWeight: "Regular",
    fill: "#475569",
    textAlign: "CENTER"
  });

  const cpuCard = await createNode("FRAME", infraContId, {
    name: "H/W: Intel Xeon CPU",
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
  await createNode("TEXT", cpuCard, {
    content: "[Hardware: CPU Fallback] Intel Xeon Gold (32 Cores, 64GB DDR5)",
    fontSize: 12,
    fontFamily: "Inter",
    fontWeight: "Bold",
    fill: "#059669"
  });
  await createNode("TEXT", cpuCard, {
    content: "Host hệ điều hành máy chủ và dự phòng suy luận PyTorch INT8 khi ngắt mạch GPU (Latency <= 3.0s).",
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
    content: "ASR TRACEABILITY (CHỈ TIÊU CHẤT LƯỢNG LAB 5)",
    fontSize: 11,
    fontFamily: "Inter",
    fontWeight: "Bold",
    fill: "#38bdf8"
  });
  await createNode("TEXT", footCol1, {
    content: "• ASR-PERF-01 (Performance): TTFT p95 <= 1.5s, T_ack <= 120ms tại tốc độ đến Poisson λ = 10 req/s.\n" +
      "• ASR-AVAIL-01 (Availability): Zero-crash phục hồi khi GPU lỗi; CPU Fallback đảm bảo độ trễ <= 3.0s.\n" +
      "• TC-01 & TC-03: Hoạt động bền vững trên duy nhất 1x GPU 24GB VRAM, ngân sách <= 15,000 USD.",
    fontSize: 10,
    fontFamily: "Inter",
    fontWeight: "Regular",
    fill: "#cbd5e1"
  });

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
    content: "• Manage Rate of Requests (Performance): Token bucket rate limiter kiểm soát tốc độ request vào.\n" +
      "• Bound Queue Sizes (Performance & Fault): Hàng đợi hữu hạn chống cạn kiệt tài nguyên bộ nhớ.\n" +
      "• Dynamic Batching (Performance): Gom lô theo thời gian chờ và kích thước lô tối ưu (B=4, T_wait=50ms).\n" +
      "• Circuit Breaker & Graceful Degradation (Availability): Tự động cô lập lỗi phần cứng và giáng cấp dịch vụ.",
    fontSize: 10,
    fontFamily: "Inter",
    fontWeight: "Regular",
    fill: "#cbd5e1"
  });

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
    content: "• ADR-0003 (Cấu hình Dynamic Batching): Lựa chọn Max Batch Size = 4 kết hợp Max Wait Time = 50ms.\n" +
      "• Chứng minh qua Excel (`capacity_estimation.xlsx`) và Code Python (`simulate_dynamic_batching.py`):\n" +
      "  Đạt hệ số sử dụng ρ = 0.50 (an toàn) và p95 TTFT = 1.20s (vượt trội yêu cầu <= 1.5s).",
    fontSize: 10,
    fontFamily: "Inter",
    fontWeight: "Regular",
    fill: "#cbd5e1"
  });

  console.log("5. Hoàn thành toàn bộ cấu trúc Frame D!");
}

main().catch(console.error);
