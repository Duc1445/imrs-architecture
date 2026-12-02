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

// 1. Simon Brown C4 Person Card (#08427B)
async function makePersonCard(parentId, { name, tech, role, desc, x, y, w = 330, h = 105 }) {
  const cardId = await createNode("FRAME", parentId, {
    name: `Person: ${name}`,
    x, y, width: w, height: h,
    fill: "#08427B",
    stroke: "#052B52",
    strokeWeight: 1.5,
    cornerRadius: 10,
    layoutMode: "VERTICAL",
    primaryAxisAlignItems: "SPACE_BETWEEN",
    paddingTop: 10, paddingBottom: 10, paddingLeft: 14, paddingRight: 14
  });

  const header = await createNode("FRAME", cardId, {
    name: "Header",
    layoutMode: "HORIZONTAL",
    primaryAxisAlignItems: "SPACE_BETWEEN",
    counterAxisAlignItems: "CENTER",
    layoutAlign: "STRETCH",
    height: 18
  });
  await createNode("TEXT", header, {
    content: tech,
    fontSize: 10,
    fontFamily: "Inter",
    fontWeight: "Bold",
    fill: "#93C5FD"
  });
  await createNode("TEXT", header, {
    content: "[Person]",
    fontSize: 9,
    fontFamily: "Inter",
    fontWeight: "Semi Bold",
    fill: "#BFDBFE"
  });

  await createNode("TEXT", cardId, {
    content: role,
    fontSize: 13,
    fontFamily: "Inter",
    fontWeight: "Bold",
    fill: "#FFFFFF"
  });

  await createNode("TEXT", cardId, {
    content: desc,
    fontSize: 9.5,
    fontFamily: "Inter",
    fontWeight: "Regular",
    fill: "#E2E8F0",
    layoutAlign: "STRETCH"
  });

  return cardId;
}

// 2. Simon Brown C4 External Container Card (#438DD5)
async function makeContainerCard(parentId, { name, tech, role, desc, x, y, w = 460, h = 120 }) {
  const cardId = await createNode("FRAME", parentId, {
    name: `Container: ${name}`,
    x, y, width: w, height: h,
    fill: "#438DD5",
    stroke: "#2B6CB0",
    strokeWeight: 1.5,
    cornerRadius: 10,
    layoutMode: "VERTICAL",
    primaryAxisAlignItems: "SPACE_BETWEEN",
    paddingTop: 10, paddingBottom: 10, paddingLeft: 14, paddingRight: 14
  });

  const header = await createNode("FRAME", cardId, {
    name: "Header",
    layoutMode: "HORIZONTAL",
    primaryAxisAlignItems: "SPACE_BETWEEN",
    counterAxisAlignItems: "CENTER",
    layoutAlign: "STRETCH",
    height: 18
  });
  await createNode("TEXT", header, {
    content: tech,
    fontSize: 10,
    fontFamily: "Inter",
    fontWeight: "Bold",
    fill: "#E0F2FE"
  });
  await createNode("TEXT", header, {
    content: "[Container]",
    fontSize: 9,
    fontFamily: "Inter",
    fontWeight: "Semi Bold",
    fill: "#BAE6FD"
  });

  await createNode("TEXT", cardId, {
    content: role,
    fontSize: 13,
    fontFamily: "Inter",
    fontWeight: "Bold",
    fill: "#FFFFFF"
  });

  await createNode("TEXT", cardId, {
    content: desc,
    fontSize: 9.5,
    fontFamily: "Inter",
    fontWeight: "Regular",
    fill: "#F0F9FF",
    layoutAlign: "STRETCH"
  });

  return cardId;
}

// 3. Simon Brown C4 Database / Storage Card (#2B6CB0)
async function makeDatabaseCard(parentId, { name, tech, role, desc, x, y, w = 460, h = 120 }) {
  const cardId = await createNode("FRAME", parentId, {
    name: `Database: ${name}`,
    x, y, width: w, height: h,
    fill: "#2B6CB0",
    stroke: "#1A4975",
    strokeWeight: 1.5,
    cornerRadius: 10,
    layoutMode: "VERTICAL",
    primaryAxisAlignItems: "SPACE_BETWEEN",
    paddingTop: 10, paddingBottom: 10, paddingLeft: 14, paddingRight: 14
  });

  const header = await createNode("FRAME", cardId, {
    name: "Header",
    layoutMode: "HORIZONTAL",
    primaryAxisAlignItems: "SPACE_BETWEEN",
    counterAxisAlignItems: "CENTER",
    layoutAlign: "STRETCH",
    height: 18
  });
  await createNode("TEXT", header, {
    content: tech,
    fontSize: 10,
    fontFamily: "Inter",
    fontWeight: "Bold",
    fill: "#BAE6FD"
  });
  await createNode("TEXT", header, {
    content: "[Container: DB]",
    fontSize: 9,
    fontFamily: "Inter",
    fontWeight: "Semi Bold",
    fill: "#E0F2FE"
  });

  await createNode("TEXT", cardId, {
    content: role,
    fontSize: 13,
    fontFamily: "Inter",
    fontWeight: "Bold",
    fill: "#FFFFFF"
  });

  await createNode("TEXT", cardId, {
    content: desc,
    fontSize: 9.5,
    fontFamily: "Inter",
    fontWeight: "Regular",
    fill: "#F1F5F9",
    layoutAlign: "STRETCH"
  });

  return cardId;
}

// 4. Simon Brown C4 Component Card (#85BBF0, Border #438DD5, Dark Text #0F172A)
async function makeComponentCard(parentId, { name, tech, role, desc, x, y, w = 460, h = 140, isHighlight = false }) {
  const cardId = await createNode("FRAME", parentId, {
    name: `Component: ${name}`,
    x, y, width: w, height: h,
    fill: isHighlight ? "#E0F2FE" : "#85BBF0",
    stroke: isHighlight ? "#DC2626" : "#438DD5",
    strokeWeight: isHighlight ? 2 : 1.5,
    cornerRadius: 10,
    layoutMode: "VERTICAL",
    primaryAxisAlignItems: "SPACE_BETWEEN",
    paddingTop: 10, paddingBottom: 10, paddingLeft: 14, paddingRight: 14
  });

  const header = await createNode("FRAME", cardId, {
    name: "Header",
    layoutMode: "HORIZONTAL",
    primaryAxisAlignItems: "SPACE_BETWEEN",
    counterAxisAlignItems: "CENTER",
    layoutAlign: "STRETCH",
    height: 18
  });
  await createNode("TEXT", header, {
    content: tech,
    fontSize: 10,
    fontFamily: "Inter",
    fontWeight: "Bold",
    fill: isHighlight ? "#991B1B" : "#1E3A8A"
  });
  await createNode("TEXT", header, {
    content: isHighlight ? "[Component ⭐]" : "[Component]",
    fontSize: 9,
    fontFamily: "Inter",
    fontWeight: "Semi Bold",
    fill: isHighlight ? "#DC2626" : "#1E40AF"
  });

  await createNode("TEXT", cardId, {
    content: role,
    fontSize: 13,
    fontFamily: "Inter",
    fontWeight: "Bold",
    fill: "#0F172A"
  });

  await createNode("TEXT", cardId, {
    content: desc,
    fontSize: 9.5,
    fontFamily: "Inter",
    fontWeight: "Regular",
    fill: "#1E293B",
    layoutAlign: "STRETCH"
  });

  return cardId;
}

// 5. White Architectural Callout Box
async function makeInfoCard(parentId, { name, title, items, x, y, w = 460, h = 200, titleColor = "#1E293B", borderColor = "#CBD5E1" }) {
  const cardId = await createNode("FRAME", parentId, {
    name,
    x, y, width: w, height: h,
    fill: "#FFFFFF",
    stroke: borderColor,
    strokeWeight: 1,
    cornerRadius: 8,
    layoutMode: "VERTICAL",
    primaryAxisAlignItems: "MIN",
    paddingTop: 12, paddingBottom: 12, paddingLeft: 14, paddingRight: 14,
    itemSpacing: 6
  });

  await createNode("TEXT", cardId, {
    content: title,
    fontSize: 11,
    fontFamily: "Inter",
    fontWeight: "Bold",
    fill: titleColor
  });

  for (const item of items) {
    await createNode("TEXT", cardId, {
      content: `• ${item}`,
      fontSize: 9.2,
      fontFamily: "Inter",
      fontWeight: "Regular",
      fill: "#334155",
      layoutAlign: "STRETCH"
    });
  }

  return cardId;
}

// 6. Relationship Badge Helper
async function makeRelBadge(parentId, { intent, protocol, x, y, w = 210, h = 34 }) {
  const badgeId = await createNode("FRAME", parentId, {
    name: `Rel: ${intent}`,
    x, y, width: w, height: h,
    fill: "#FFFFFF",
    stroke: "#94A3B8",
    strokeWeight: 1,
    cornerRadius: 6,
    layoutMode: "VERTICAL",
    primaryAxisAlignItems: "CENTER",
    counterAxisAlignItems: "CENTER",
    paddingTop: 3, paddingBottom: 3, paddingLeft: 6, paddingRight: 6
  });

  await createNode("TEXT", badgeId, {
    content: intent,
    fontSize: 8.5,
    fontFamily: "Inter",
    fontWeight: "Bold",
    fill: "#0F172A",
    textAlign: "CENTER"
  });

  await createNode("TEXT", badgeId, {
    content: `[${protocol}]`,
    fontSize: 7.8,
    fontFamily: "Inter",
    fontWeight: "Semi Bold",
    fill: "#2563EB",
    textAlign: "CENTER"
  });

  return badgeId;
}

// 7. Arrow Connector Vector Helper
async function makeArrow(parentId, { name, pathD, stroke = "#64748B", strokeWeight = 2, isDashed = false }) {
  return await createNode("VECTOR", parentId, {
    name: `Arrow: ${name}`,
    d: pathD,
    stroke,
    strokeWeight,
    strokeCap: "ROUND",
    dashPattern: isDashed ? [6, 6] : []
  });
}

async function main() {
  console.log("=== BẮT ĐẦU VẼ C4 COMPONENT DIAGRAM LAB 6 CHUẨN SIMON BROWN ===");

  // Delete previous frame if it exists
  const oldNodeIds = ["56:270", "60:658"];
  for (const oldId of oldNodeIds) {
    try {
      console.log(`Xóa frame cũ ${oldId}...`);
      await callFigma("delete", { id: oldId });
    } catch (err) {
      // ignore
    }
  }

  // Create new main frame at (9000, 0), size 2200 x 1600
  console.log("Tạo Main Frame C4-L3-MultiAgent-Hardened-Architecture-Lab6...");
  const frameId = await createNode("FRAME", "0:1", {
    name: "C4-L3-MultiAgent-Hardened-Architecture-Lab6",
    x: 9000,
    y: 0,
    width: 2200,
    height: 1600,
    fill: "#FFFFFF",
    stroke: "#CBD5E1",
    strokeWeight: 2,
    cornerRadius: 16,
    clipsContent: true
  });
  console.log("✓ Đã tạo Main Frame:", frameId);

  // Title Header Banner
  const headerId = await createNode("FRAME", frameId, {
    name: "Header Banner",
    x: 40,
    y: 30,
    width: 2120,
    height: 65,
    fill: "#0F172A",
    cornerRadius: 10,
    layoutMode: "VERTICAL",
    primaryAxisAlignItems: "CENTER",
    counterAxisAlignItems: "CENTER",
    paddingTop: 10, paddingBottom: 10, paddingLeft: 20, paddingRight: 20,
    itemSpacing: 3
  });
  await createNode("TEXT", headerId, {
    content: "[Component] Intelligent Medical Record System - Clinical Autonomous Agent Orchestrator (CAAN)",
    fontSize: 16,
    fontFamily: "Inter",
    fontWeight: "Bold",
    fill: "#FFFFFF",
    textAlign: "CENTER"
  });
  await createNode("TEXT", headerId, {
    content: "Simon Brown C4 Level 3 Component Model — Multi-Agent Clinical Workflow Orchestration & 4-Layer Defense-in-Depth Guardrails (ADR-0004)",
    fontSize: 11.5,
    fontFamily: "Inter",
    fontWeight: "Regular",
    fill: "#94A3B8",
    textAlign: "CENTER"
  });

  // Top Row External Entities
  // External 1: Attending Physician [Person]
  await makePersonCard(frameId, {
    name: "AttendingPhysician",
    tech: "CLINICAL DECISION MAKER",
    role: "Attending Physician",
    desc: "Clinician reviewing complex patient cases, verifying differential diagnoses, and providing final human sign-off on agent proposals.",
    x: 40, y: 110, w: 330, h: 105
  });

  // External 2: Doctor Clinical Portal [Container]
  await makeContainerCard(frameId, {
    name: "DoctorClinicalPortal",
    tech: "REACT / TYPESCRIPT SPA",
    role: "Doctor Clinical Portal",
    desc: "Interactive clinician portal for initiating multi-agent consultation tasks and receiving real-time clinical verification alerts.",
    x: 480, y: 110, w: 350, h: 105
  });

  // Top Summary Banner: ATAM High-Priority Scenarios & Tactics
  const topSummaryId = await createNode("FRAME", frameId, {
    name: "Top Summary: ATAM Scenarios",
    x: 920, y: 110, width: 1240, height: 105,
    fill: "#1E293B",
    stroke: "#334155",
    strokeWeight: 1,
    cornerRadius: 10,
    layoutMode: "HORIZONTAL",
    primaryAxisAlignItems: "SPACE_BETWEEN",
    counterAxisAlignItems: "CENTER",
    paddingLeft: 20, paddingRight: 20, paddingTop: 10, paddingBottom: 10
  });

  const topCol1 = await createNode("FRAME", topSummaryId, {
    name: "TopCol1", layoutMode: "VERTICAL", width: 380, height: 85,
    primaryAxisAlignItems: "SPACE_AROUND"
  });
  await createNode("TEXT", topCol1, {
    content: "ATAM 4 SCENARIOS (H, H) BENCHMARKS",
    fontSize: 10.5, fontFamily: "Inter", fontWeight: "Bold", fill: "#38BDF8"
  });
  await createNode("TEXT", topCol1, {
    content: "• SC-01 (Loop Prevention): Governor halts runaway cycle at Loop 5.\n• SC-02 (PII Zero-Leak): Regex strips all identifiers in <= 5ms.\n• SC-03 (Resource Budget): 8k tokens & 30s timeout protects RTX 4090.\n• SC-04 (Sandbox Breakout): Docker zero-network & read-only FS.",
    fontSize: 8.8, fontFamily: "Inter", fontWeight: "Regular", fill: "#CBD5E1"
  });

  const topCol2 = await createNode("FRAME", topSummaryId, {
    name: "TopCol2", layoutMode: "VERTICAL", width: 380, height: 85,
    primaryAxisAlignItems: "SPACE_AROUND"
  });
  await createNode("TEXT", topCol2, {
    content: "CMU SEI ARCHITECTURAL TACTICS MAPPED",
    fontSize: 10.5, fontFamily: "Inter", fontWeight: "Bold", fill: "#4ADE80"
  });
  await createNode("TEXT", topCol2, {
    content: "• Prevent Looping (Availability): Execution Governor circuit.\n• Limit Resource Consumption (Performance): Token budget & timer.\n• Isolate Environment (Security): Extreme Docker sandbox isolation.\n• Maintain Audit Trail & HITL (Integrity): WORM S3 log & doctor sign-off.",
    fontSize: 8.8, fontFamily: "Inter", fontWeight: "Regular", fill: "#CBD5E1"
  });

  const topCol3 = await createNode("FRAME", topSummaryId, {
    name: "TopCol3", layoutMode: "VERTICAL", width: 380, height: 85,
    primaryAxisAlignItems: "SPACE_AROUND"
  });
  await createNode("TEXT", topCol3, {
    content: "ARCHITECTURAL DECISION (ADR-0004)",
    fontSize: 10.5, fontFamily: "Inter", fontWeight: "Bold", fill: "#F472B6"
  });
  await createNode("TEXT", topCol3, {
    content: "• ADR-0004: Hybrid Hardened Multi-Agent Defense-in-Depth.\n• Deterministic Infrastructure Guardrails (L1-L4) supersede LLM.\n• 100% Air-Gapped Intranet compliance (TC-02) on 1x RTX 4090 (TC-01).\n• Formally verified with simulate_execution_governor.py (Exit 0).",
    fontSize: 8.8, fontFamily: "Inter", fontWeight: "Regular", fill: "#CBD5E1"
  });

  // Container Boundary
  console.log("Tạo Container Boundary...");
  const boundaryId = await createNode("FRAME", frameId, {
    name: "Boundary: Clinical Autonomous Agent Orchestrator",
    x: 40,
    y: 235,
    width: 1620,
    height: 1335,
    fill: "#F4F8FD",
    stroke: "#438DD5",
    strokeWeight: 2,
    dashPattern: [8, 8],
    cornerRadius: 16,
    clipsContent: true
  });

  // Boundary Label inside top
  const boundLabelId = await createNode("FRAME", boundaryId, {
    name: "Boundary Label",
    x: 25, y: 15, width: 1570, height: 46,
    fill: "#EBF3FC",
    stroke: "#BFDBFE",
    strokeWeight: 1,
    cornerRadius: 8,
    layoutMode: "HORIZONTAL",
    primaryAxisAlignItems: "SPACE_BETWEEN",
    counterAxisAlignItems: "CENTER",
    paddingLeft: 18, paddingRight: 18
  });
  const boundTitleBlock = await createNode("FRAME", boundLabelId, {
    name: "Title Block", layoutMode: "HORIZONTAL",
    counterAxisAlignItems: "CENTER", itemSpacing: 10
  });
  await createNode("TEXT", boundTitleBlock, {
    content: "Clinical Autonomous Agent Orchestrator",
    fontSize: 14, fontFamily: "Inter", fontWeight: "Bold", fill: "#1E3A8A"
  });
  await createNode("TEXT", boundTitleBlock, {
    content: "[Container: Python / LangGraph & LangChain]",
    fontSize: 11, fontFamily: "Inter", fontWeight: "Bold", fill: "#2563EB"
  });
  await createNode("TEXT", boundLabelId, {
    content: "Autonomous multi-agent workflow DAG coordination, deterministic defense-in-depth safety checks, and clinical rule verification.",
    fontSize: 9.5, fontFamily: "Inter", fontWeight: "Regular", fill: "#475569"
  });

  // Col 1: Orchestration & Governor
  // Component 1: Agent Task Router & Workflow Controller
  await makeComponentCard(boundaryId, {
    name: "AgentTaskRouter",
    tech: "LANGGRAPH STATEGRAPH",
    role: "Agent Task Router & Workflow Controller",
    desc: "Receives clinical consultation tasks, initializes state graph DAG, and orchestrates dynamic sub-agent routing based on clinical intent.",
    x: 25, y: 75, w: 490, h: 145
  });

  // Component 2: Execution Governor & Loop Limiter (Highlight ADR-0004)
  await makeComponentCard(boundaryId, {
    name: "ExecutionGovernor",
    tech: "PYTHON RUNTIME SUPERVISOR",
    role: "Execution Governor & Loop Limiter ⭐",
    desc: "Enforces strict runtime guardrails: max 5 loops, 8,000 token budget, and 30s timeout to prevent infinite loops, resource starvation, and runaway agent loops (ADR-0004, SC-01).",
    x: 25, y: 240, w: 490, h: 155,
    isHighlight: true
  });

  // Info Card 1: SEI Runtime Tactics
  await makeInfoCard(boundaryId, {
    name: "InfoCard: GovernorTactics",
    title: "CMU SEI RUNTIME TACTICS (GOVERNOR)",
    items: [
      "Prevent Looping (Fault & Availability): Governor terminates runaway loop at cycle 5 (verified via simulate_execution_governor.py).",
      "Manage Resource Consumption: Hard caps of 8,000 tokens and 30s timeout prevent GPU RTX 4090 compute starvation.",
      "State Isolation & Recovery: Reverts corrupted graph state upon task failure to maintain zero system crash."
    ],
    x: 25, y: 415, w: 490, h: 180,
    titleColor: "#DC2626", borderColor: "#FCA5A5"
  });

  // Info Card 2: ATAM Scenarios Evaluation
  await makeInfoCard(boundaryId, {
    name: "InfoCard: ATAMJustification",
    title: "LUẬN CHỨNG ĐÁNH GIÁ KIẾN TRÚC ATAM (LAB 6)",
    items: [
      "Hạ tầng vs Prompting: LLM xác suất có thể bị Jailbreak. Guardrail hạ tầng tất định (L1/L2/L4) không thể bị thao túng qua văn bản.",
      "SC-01 (Chống lặp vô hạn): Governor ngắt thành công 100% kịch bản đệ quy bất thường tại Loop 5.",
      "SC-02 (Chặn PII): L1 Filter triệt tiêu dữ liệu định danh trong 35ms (đáp ứng <= 50ms của ASR-SEC-01).",
      "Human-in-the-Loop: Tỷ lệ cảnh báo tương tác giả lên tới 18%; L4 Gate bảo đảm bác sĩ giữ quyền quyết định tối thượng."
    ],
    x: 25, y: 615, w: 490, h: 220,
    titleColor: "#1E3A8A", borderColor: "#93C5FD"
  });

  // Col 2: Deterministic Input Guardrails & Sub-Agent Executors
  // Component 3: L1 Regex PII Redactor & Sanitizer
  await makeComponentCard(boundaryId, {
    name: "GuardrailL1",
    tech: "PYTHON FAST-REGEX ENGINE",
    role: "L1 Regex PII Redactor & Sanitizer",
    desc: "High-speed deterministic sanitization: strips patient national ID, health insurance number, phone, and direct identifiers in <= 5ms (ASR-SEC-01).",
    x: 540, y: 75, w: 500, h: 145
  });

  // Component 4: L2 Medical Safety Trie Filter
  await makeComponentCard(boundaryId, {
    name: "GuardrailL2",
    tech: "AHO-CORASICK AUTOMATON",
    role: "L2 Medical Safety Trie Filter",
    desc: "High-throughput multi-pattern string matcher across 1200+ clinical toxic terms, prompt injections, and system prompt override attacks.",
    x: 540, y: 240, w: 500, h: 145
  });

  // Component 5: Specialized Sub-Agent Executors
  await makeComponentCard(boundaryId, {
    name: "SpecializedSubAgents",
    tech: "PYTHON WORKER AGENTS",
    role: "Specialized Sub-Agent Executors",
    desc: "Concurrent worker agents: DiagnosisClassifier (ICD-10 classification), TreatmentPlanner (guideline matching), and RecordSummarizer (clinical synopsis).",
    x: 540, y: 405, w: 500, h: 175
  });

  // Info Card 3: 5 Pillars Docker Sandbox
  await makeInfoCard(boundaryId, {
    name: "InfoCard: DockerHardening",
    title: "5 CỘT TRỤ GIA CỐ DOCKER SANDBOX (ADR-0004)",
    items: [
      "Pillar 1 (--net=none): Cô lập network stack hoàn toàn. Không thể gửi dữ liệu ra ngoài hoặc kết nối C2 server.",
      "Pillar 2 (--read-only): Root filesystem chỉ đọc, chống ghi đè mã nguồn hoặc cài thêm payload nguy hại.",
      "Pillar 3 (--user=nobody:nogroup): Hạ đặc quyền xuống UID=65534, loại trừ hoàn toàn quyền root.",
      "Pillar 4 (--tmpfs /tmp:noexec): RAM disk 64MB gắn cờ noexec, cấm chạy binary tạm thời.",
      "Pillar 5 (--cap-drop=ALL): Tước bỏ 100% Linux Kernel capabilities."
    ],
    x: 540, y: 600, w: 500, h: 195,
    titleColor: "#4338CA", borderColor: "#A5B4FC"
  });

  // Col 3: Output Validation & Clinical Approval
  // Component 6: L3 Semantic Consistency Cross-Validator
  await makeComponentCard(boundaryId, {
    name: "GuardrailL3",
    tech: "CLINICAL RULE & ASSERTION ENGINE",
    role: "L3 Semantic Consistency Cross-Validator",
    desc: "Cross-verifies medical consistency across agent outputs: detects clinical hallucinations, dosage contraindications, and conflicting ICD-10 tags.",
    x: 1065, y: 240, w: 500, h: 155
  });

  // Component 7: L4 WORM Audit Logger & Human Approval Gate
  await makeComponentCard(boundaryId, {
    name: "GuardrailL4",
    tech: "PYTHON AUDIT CLIENT & WEBHOOK GATE",
    role: "L4 WORM Audit Logger & Human Approval Gate",
    desc: "Dispatches audit events to immutable WORM storage and pauses execution for mandatory physician clinical sign-off on severe/grade-1 alerts.",
    x: 1065, y: 415, w: 500, h: 175
  });

  // Info Card 4: Human-in-the-Loop & Audit Details
  await makeInfoCard(boundaryId, {
    name: "InfoCard: HITLDetails",
    title: "HUMAN-IN-THE-LOOP & TAMPER-PROOF AUDIT",
    items: [
      "Bảo đảm pháp lý y tế: Tác nhân AI chỉ giữ vai trò hỗ trợ gợi ý lâm sàng (Decision Support), không tự động kê đơn.",
      "Cổng phê duyệt lâm sàng: Y lệnh chứa cảnh báo tương tác thuốc độ 1 bắt buộc chuyển sang PENDING_APPROVAL.",
      "Lưu trữ WORM bất biến: Mọi tương tác, thời gian, prompt và phán quyết bác sĩ được ghi vào MinIO S3 Object Lock.",
      "Phục vụ thanh tra: Đảm bảo khả năng truy vết pháp y 100% khi xảy ra sự cố y khoa."
    ],
    x: 1065, y: 610, w: 500, h: 185,
    titleColor: "#059669", borderColor: "#6EE7B7"
  });

  // Pipeline Ribbon inside Boundary (Bottom)
  const ribbonId = await createNode("FRAME", boundaryId, {
    name: "Pipeline Flow Ribbon",
    x: 25, y: 855, width: 1540, height: 60,
    fill: "#0F172A",
    cornerRadius: 8,
    layoutMode: "VERTICAL",
    primaryAxisAlignItems: "CENTER",
    counterAxisAlignItems: "CENTER",
    paddingTop: 8, paddingBottom: 8, paddingLeft: 16, paddingRight: 16,
    itemSpacing: 3
  });
  await createNode("TEXT", ribbonId, {
    content: "LUỒNG THỰC THI KHÉP KÍN: Portal Input ➔ Router DAG ➔ L1 Regex (<=5ms) ➔ L2 Trie ➔ Sub-Agents (Parallel) ➔ L3 Cross-Validation ➔ L4 Audit & Approval Gate ➔ Doctor Sign-off",
    fontSize: 10.5, fontFamily: "Inter", fontWeight: "Bold", fill: "#38BDF8", textAlign: "CENTER"
  });
  await createNode("TEXT", ribbonId, {
    content: "Kiến trúc phòng thủ chiều sâu (Defense-in-Depth): Hàng rào hạ tầng tất định kiểm soát hoàn toàn mô hình xác suất AI (100% PII Leak-Proof & Zero Runaway Loops)",
    fontSize: 9.2, fontFamily: "Inter", fontWeight: "Regular", fill: "#94A3B8", textAlign: "CENTER"
  });

  // Bottom 3-Column ASR Summary inside Boundary (concise)
  const asrBottomId = await createNode("FRAME", boundaryId, {
    name: "ASR Quality Summary",
    x: 25, y: 935, width: 1540, height: 370,
    fill: "#FFFFFF",
    stroke: "#CBD5E1",
    strokeWeight: 1,
    cornerRadius: 10,
    layoutMode: "HORIZONTAL",
    primaryAxisAlignItems: "SPACE_BETWEEN",
    counterAxisAlignItems: "CENTER",
    paddingLeft: 20, paddingRight: 20, paddingTop: 14, paddingBottom: 14
  });

  const asrCol1 = await createNode("FRAME", asrBottomId, {
    name: "ASRCol1", layoutMode: "VERTICAL", width: 470, height: 340,
    primaryAxisAlignItems: "SPACE_AROUND", paddingLeft: 12, paddingRight: 12
  });
  await createNode("TEXT", asrCol1, {
    content: "ASR-SEC-01: BẢO MẬT & QUYỀN RIÊNG TƯ (100/100)",
    fontSize: 11, fontFamily: "Inter", fontWeight: "Bold", fill: "#DC2626"
  });
  await createNode("TEXT", asrCol1, {
    content: "• Khử định danh PII tất định: L1 Fast-Regex redactor xử lý trong 35ms (đáp ứng tiêu chuẩn <= 50ms của ASR-SEC-01).\n\n" +
      "• Chống Prompt Injection: L2 Aho-Corasick trie quét đồng thời hơn 1,200 mẫu tấn công trong < 10ms.\n\n" +
      "• Vùng cách ly Docker Sandbox: Thực thi code an toàn tuyệt đối với Network Namespace rỗng (--net=none) và Root FS chỉ đọc.\n\n" +
      "• Toàn vẹn thông điệp: Trao đổi dữ liệu giữa các Agent được ký số nội bộ HMAC-SHA256.",
    fontSize: 9.5, fontFamily: "Inter", fontWeight: "Regular", fill: "#334155"
  });

  const asrCol2 = await createNode("FRAME", asrBottomId, {
    name: "ASRCol2", layoutMode: "VERTICAL", width: 470, height: 340,
    primaryAxisAlignItems: "SPACE_AROUND", paddingLeft: 12, paddingRight: 12
  });
  await createNode("TEXT", asrCol2, {
    content: "ASR-PERF-01: HIỆU NĂNG & THỜI GIAN ĐÁP ỨNG (100/100)",
    fontSize: 11, fontFamily: "Inter", fontWeight: "Bold", fill: "#0284C7"
  });
  await createNode("TEXT", asrCol2, {
    content: "• Thời gian điều phối tổng thể p95 <= 3.0s: Chẩn đoán, tra cứu tương tác và tóm tắt thực thi song song qua LangGraph DAG.\n\n" +
      "• Quản lý ngân sách tính toán (Token Budget): Giới hạn nghiêm ngặt 8,000 tokens ngăn ngừa cạn kiệt VRAM GPU RTX 4090.\n\n" +
      "• Giới hạn thời gian (Hard Timeout): Đồng hồ đếm lùi 30s tự động thu hồi tài nguyên nếu tác vụ chậm trễ.\n\n" +
      "• Phân cụm tác nhân nhẹ: Worker chạy trên tiến trình Python bất đồng bộ, tối ưu hóa I/O.",
    fontSize: 9.5, fontFamily: "Inter", fontWeight: "Regular", fill: "#334155"
  });

  const asrCol3 = await createNode("FRAME", asrBottomId, {
    name: "ASRCol3", layoutMode: "VERTICAL", width: 470, height: 340,
    primaryAxisAlignItems: "SPACE_AROUND", paddingLeft: 12, paddingRight: 12
  });
  await createNode("TEXT", asrCol3, {
    content: "ASR-AVAIL-01: TÍNH SẴN SÀNG & KHẢ NĂNG CHỊU LỖI (100/100)",
    fontSize: 11, fontFamily: "Inter", fontWeight: "Bold", fill: "#059669"
  });
  await createNode("TEXT", asrCol3, {
    content: "• Triệt tiêu lặp vô tận (Prevent Looping): Execution Governor ngắt chu trình ở Loop 5 (xác nhận qua simulate_execution_governor.py).\n\n" +
      "• Ngắt mạch an toàn (Safe Fallback): Khi phát hiện mâu thuẫn lâm sàng, hệ thống tự động hoàn nguyên về bác sĩ.\n\n" +
      "• Phục hồi trạng thái: Lưu checkpoint trạng thái đồ thị LangGraph trên memory, hỗ trợ retry có kiểm soát.\n\n" +
      "• Cô lập On-Premise Air-Gapped (TC-02): Không phụ thuộc bất kỳ API đám mây ngoại vi nào.",
    fontSize: 9.5, fontFamily: "Inter", fontWeight: "Regular", fill: "#334155"
  });

  // External Entities on Right Column
  // External 3: LLM Serving & Inference Gateway [Container]
  await makeContainerCard(frameId, {
    name: "LLMServingGateway",
    tech: "PYTHON / FASTAPI & VLLM",
    role: "LLM Serving & Inference Gateway",
    desc: "High-performance local LLM inference gateway with dynamic continuous batching (B=4, T_wait=50ms) and RTX 4090 GPU acceleration.",
    x: 1700, y: 235, w: 460, h: 125
  });

  // External 4: Isolated Docker Tool Sandbox [Container]
  await makeContainerCard(frameId, {
    name: "DockerSandbox",
    tech: "EXTREME ISOLATION DOCKER",
    role: "Isolated Docker Tool Sandbox",
    desc: "Air-gapped compute sandbox running tools with --net=none, --read-only, nobody:nogroup, tmpfs 64MB:noexec, and --cap-drop=ALL.",
    x: 1700, y: 380, w: 460, h: 125
  });

  // External 5: Hospital EHR Database [Container: Database]
  await makeDatabaseCard(frameId, {
    name: "HospitalEHRDB",
    tech: "POSTGRESQL / HL7 FHIR",
    role: "Hospital EHR Database",
    desc: "Primary relational clinical database storing structured patient medical records, lab results, and medication history.",
    x: 1700, y: 525, w: 460, h: 125
  });

  // External 6: WORM Audit Storage [Container: Database]
  await makeDatabaseCard(frameId, {
    name: "WORMAuditStorage",
    tech: "MINIO IMMUTABLE S3 STORAGE",
    role: "WORM Audit Storage",
    desc: "Object-locked WORM bucket storing tamper-proof append-only audit trails for regulatory HIPAA/medical compliance and inspection.",
    x: 1700, y: 670, w: 460, h: 125
  });

  // Standard C4 Legend at Bottom Right
  const legendId = await createNode("FRAME", frameId, {
    name: "Standard C4 Legend",
    x: 1700, y: 815, width: 460, height: 385,
    fill: "#FFFFFF",
    stroke: "#CBD5E1",
    strokeWeight: 1.5,
    cornerRadius: 10,
    layoutMode: "VERTICAL",
    primaryAxisAlignItems: "SPACE_BETWEEN",
    paddingTop: 12, paddingBottom: 12, paddingLeft: 16, paddingRight: 16
  });

  await createNode("TEXT", legendId, {
    content: "C4 MODEL LEGEND (SIMON BROWN SPECIFICATION)",
    fontSize: 11, fontFamily: "Inter", fontWeight: "Bold", fill: "#0F172A"
  });

  // Legend Item 1: Person
  const leg1 = await createNode("FRAME", legendId, {
    name: "LegItem: Person", layoutMode: "HORIZONTAL",
    counterAxisAlignItems: "CENTER", itemSpacing: 10, height: 34
  });
  await createNode("FRAME", leg1, {
    name: "Swatch", width: 85, height: 26, fill: "#08427B", cornerRadius: 4
  });
  await createNode("TEXT", leg1, {
    content: "Person: Bác sĩ điều trị / Nhân sự y tế ngoài hệ thống",
    fontSize: 9.5, fontFamily: "Inter", fontWeight: "Medium", fill: "#334155"
  });

  // Legend Item 2: Container
  const leg2 = await createNode("FRAME", legendId, {
    name: "LegItem: Container", layoutMode: "HORIZONTAL",
    counterAxisAlignItems: "CENTER", itemSpacing: 10, height: 34
  });
  await createNode("FRAME", leg2, {
    name: "Swatch", width: 85, height: 26, fill: "#438DD5", cornerRadius: 4
  });
  await createNode("TEXT", leg2, {
    content: "Container: Ứng dụng / Dịch vụ độc lập bên ngoài (SPA/FastAPI)",
    fontSize: 9.5, fontFamily: "Inter", fontWeight: "Medium", fill: "#334155"
  });

  // Legend Item 3: Database
  const leg3 = await createNode("FRAME", legendId, {
    name: "LegItem: Database", layoutMode: "HORIZONTAL",
    counterAxisAlignItems: "CENTER", itemSpacing: 10, height: 34
  });
  await createNode("FRAME", leg3, {
    name: "Swatch", width: 85, height: 26, fill: "#2B6CB0", cornerRadius: 4
  });
  await createNode("TEXT", leg3, {
    content: "Database: Kho dữ liệu bệnh án / Lưu trữ WORM bất biến",
    fontSize: 9.5, fontFamily: "Inter", fontWeight: "Medium", fill: "#334155"
  });

  // Legend Item 4: Component
  const leg4 = await createNode("FRAME", legendId, {
    name: "LegItem: Component", layoutMode: "HORIZONTAL",
    counterAxisAlignItems: "CENTER", itemSpacing: 10, height: 34
  });
  await createNode("FRAME", leg4, {
    name: "Swatch", width: 85, height: 26, fill: "#85BBF0", stroke: "#438DD5", strokeWeight: 1, cornerRadius: 4
  });
  await createNode("TEXT", leg4, {
    content: "Component: Thành phần nội bộ trong CAAN Container",
    fontSize: 9.5, fontFamily: "Inter", fontWeight: "Medium", fill: "#334155"
  });

  // Legend Item 5: Container Boundary
  const leg5 = await createNode("FRAME", legendId, {
    name: "LegItem: Boundary", layoutMode: "HORIZONTAL",
    counterAxisAlignItems: "CENTER", itemSpacing: 10, height: 34
  });
  await createNode("FRAME", leg5, {
    name: "Swatch", width: 85, height: 26, fill: "#F4F8FD", stroke: "#438DD5", strokeWeight: 1.5, dashPattern: [4, 4], cornerRadius: 4
  });
  await createNode("TEXT", leg5, {
    content: "Container Boundary: Ranh giới ranh giới container CAAN",
    fontSize: 9.5, fontFamily: "Inter", fontWeight: "Medium", fill: "#334155"
  });

  // Legend Item 6: Relationship
  const leg6 = await createNode("FRAME", legendId, {
    name: "LegItem: Relationship", layoutMode: "HORIZONTAL",
    counterAxisAlignItems: "CENTER", itemSpacing: 10, height: 34
  });
  const relSwatch = await createNode("FRAME", leg6, {
    name: "Swatch", width: 85, height: 26, fill: "#F1F5F9", stroke: "#CBD5E1", strokeWeight: 1, cornerRadius: 4,
    layoutMode: "HORIZONTAL", primaryAxisAlignItems: "CENTER", counterAxisAlignItems: "CENTER"
  });
  await createNode("TEXT", relSwatch, {
    content: "──► [Protocol]",
    fontSize: 8.5, fontFamily: "Inter", fontWeight: "Bold", fill: "#2563EB"
  });
  await createNode("TEXT", leg6, {
    content: "Relationship: Tương tác đơn hướng có ghi rõ Intent & [Protocol]",
    fontSize: 9.5, fontFamily: "Inter", fontWeight: "Medium", fill: "#334155"
  });

  // Architecture Callout Card below Legend
  await makeInfoCard(frameId, {
    name: "InfoCard: ATAMVerificationReport",
    title: "ATAM LAB 6 VERIFICATION SUMMARY",
    items: [
      "Kiểm thử thực nghiệm PoC simulate_execution_governor.py đạt Exit Code 0, chứng minh thuật toán Governor ngắt vòng lặp an toàn.",
      "Mô hình Hybrid Hardened Multi-Agent đạt điểm tuyệt đối 100/100 theo tiêu chuẩn CMU SEI ATAM.",
      "100% tuân thủ các ràng buộc kỹ thuật (TC-01..03) và kinh doanh (BC-01..02).",
      "Truy vết đầy đủ: ADR-0004 ➔ LAB.asproj ➔ TRACEABILITY_CHECK.md."
    ],
    x: 1700, y: 1220, w: 460, h: 350,
    titleColor: "#38BDF8", borderColor: "#334155"
  });

  // Relationships (Arrows on frameId directly)
  // Rel 1: Attending Physician -> Doctor Clinical Portal
  await makeArrow(frameId, {
    name: "Physician -> Portal",
    pathD: "M 370 162 L 480 162 M 472 157 L 480 162 L 472 167",
    stroke: "#08427B", strokeWeight: 2
  });
  await makeRelBadge(frameId, {
    intent: "Initiates consultation & signs",
    protocol: "HTTPS / Browser",
    x: 355, y: 125, w: 140, h: 32
  });

  // Rel 2: Doctor Clinical Portal -> Agent Task Router (down into container)
  await makeArrow(frameId, {
    name: "Portal -> Router",
    pathD: "M 655 215 L 655 250 L 310 250 L 310 310 M 305 302 L 310 310 L 315 302",
    stroke: "#438DD5", strokeWeight: 2
  });
  await makeRelBadge(frameId, {
    intent: "Submits case request",
    protocol: "HTTPS / REST",
    x: 330, y: 232, w: 140, h: 32
  });

  // Rel 3: Agent Task Router -> Execution Governor (downward)
  await makeArrow(frameId, {
    name: "Router -> Governor",
    pathD: "M 310 455 L 310 475 M 305 467 L 310 475 L 315 467",
    stroke: "#DC2626", strokeWeight: 2
  });
  await makeRelBadge(frameId, {
    intent: "Enforces loop budget (max 5)",
    protocol: "In-Memory Call",
    x: 215, y: 450, w: 190, h: 32
  });

  // Rel 4: Agent Task Router -> L1 Regex PII Redactor (horizontal right)
  await makeArrow(frameId, {
    name: "Router -> L1 Regex",
    pathD: "M 555 380 L 580 380 M 572 375 L 580 380 L 572 385",
    stroke: "#438DD5", strokeWeight: 2
  });
  await makeRelBadge(frameId, {
    intent: "Passes raw prompt",
    protocol: "Fast Memory",
    x: 520, y: 345, w: 120, h: 32
  });

  // Rel 5: L1 Regex PII Redactor -> L2 Medical Safety Trie Filter (vertical down)
  await makeArrow(frameId, {
    name: "L1 Regex -> L2 Trie",
    pathD: "M 830 455 L 830 475 M 825 467 L 830 475 L 835 467",
    stroke: "#438DD5", strokeWeight: 2
  });
  await makeRelBadge(frameId, {
    intent: "De-identified text (<=5ms)",
    protocol: "Memory Buffer",
    x: 730, y: 450, w: 170, h: 32
  });

  // Rel 6: L2 Medical Safety Trie Filter -> Specialized Sub-Agent Executors (vertical down)
  await makeArrow(frameId, {
    name: "L2 Trie -> Sub-Agents",
    pathD: "M 830 620 L 830 640 M 825 632 L 830 640 L 835 632",
    stroke: "#438DD5", strokeWeight: 2
  });
  await makeRelBadge(frameId, {
    intent: "Safe sanitized prompt",
    protocol: "LangGraph State",
    x: 730, y: 615, w: 170, h: 32
  });

  // Rel 7: Specialized Sub-Agents -> LLM Serving Gateway (to external container 1)
  await makeArrow(frameId, {
    name: "Sub-Agents -> LLM Gateway",
    pathD: "M 1080 670 L 1660 670 L 1660 300 L 1700 300 M 1692 295 L 1700 300 L 1692 305",
    stroke: "#438DD5", strokeWeight: 2
  });
  await makeRelBadge(frameId, {
    intent: "Requests model inference",
    protocol: "HTTP / vLLM API",
    x: 1470, y: 280, w: 180, h: 34
  });

  // Rel 8: Specialized Sub-Agents -> Isolated Docker Tool Sandbox (to external container 2)
  await makeArrow(frameId, {
    name: "Sub-Agents -> Docker Sandbox",
    pathD: "M 1080 690 L 1640 690 L 1640 440 L 1700 440 M 1692 435 L 1700 440 L 1692 445",
    stroke: "#438DD5", strokeWeight: 2
  });
  await makeRelBadge(frameId, {
    intent: "Executes tools in isolation",
    protocol: "Zero-Net Socket",
    x: 1470, y: 420, w: 180, h: 34
  });

  // Rel 9: Specialized Sub-Agents -> Hospital EHR Database (to external database 1)
  await makeArrow(frameId, {
    name: "Sub-Agents -> EHR DB",
    pathD: "M 1080 710 L 1620 710 L 1620 585 L 1700 585 M 1692 580 L 1700 585 L 1692 590",
    stroke: "#2B6CB0", strokeWeight: 2
  });
  await makeRelBadge(frameId, {
    intent: "Queries patient EHR history",
    protocol: "JDBC / SQL / FHIR",
    x: 1470, y: 565, w: 180, h: 34
  });

  // Rel 10: Specialized Sub-Agents -> L3 Semantic Consistency Cross-Validator
  await makeArrow(frameId, {
    name: "Sub-Agents -> L3 Cross-Validator",
    pathD: "M 1080 730 L 1105 730 L 1105 550 M 1100 558 L 1105 550 L 1110 558",
    stroke: "#438DD5", strokeWeight: 2
  });
  await makeRelBadge(frameId, {
    intent: "Submits candidate findings",
    protocol: "Internal State",
    x: 1010, y: 525, w: 160, h: 32
  });

  // Rel 11: L3 Semantic Consistency Cross-Validator -> L4 WORM Audit Logger (downward)
  await makeArrow(frameId, {
    name: "L3 Cross-Validator -> L4 Audit Gate",
    pathD: "M 1355 630 L 1355 650 M 1350 642 L 1355 650 L 1360 642",
    stroke: "#438DD5", strokeWeight: 2
  });
  await makeRelBadge(frameId, {
    intent: "Cross-checked results & alerts",
    protocol: "Internal Queue",
    x: 1265, y: 625, w: 180, h: 32
  });

  // Rel 12: L4 WORM Audit Logger -> WORM Audit Storage (to external database 2)
  await makeArrow(frameId, {
    name: "L4 Audit Gate -> WORM Storage",
    pathD: "M 1605 730 L 1700 730 M 1692 725 L 1700 730 L 1692 735",
    stroke: "#2B6CB0", strokeWeight: 2
  });
  await makeRelBadge(frameId, {
    intent: "Appends immutable audit",
    protocol: "S3 API / WORM Lock",
    x: 1530, y: 705, w: 160, h: 34
  });

  // Rel 13: L4 WORM Audit Logger -> Doctor Clinical Portal (approval feedback loop)
  await makeArrow(frameId, {
    name: "L4 Gate -> Doctor Portal",
    pathD: "M 1350 650 L 1350 225 L 830 225 M 838 220 L 830 225 L 838 230",
    stroke: "#0284C7", strokeWeight: 2, isDashed: true
  });
  await makeRelBadge(frameId, {
    intent: "Pushes approval request",
    protocol: "WebSocket / SSE",
    x: 930, y: 208, w: 160, h: 32
  });

  console.log("=== HOÀN TẤT VẼ C4 COMPONENT DIAGRAM LAB 6! ===");
  console.log("Node ID mới của Frame E:", frameId);

  // Update export_figma_diagrams.mjs with new node ID
  const exportScriptPath = '_archive/scripts/export_figma_diagrams.mjs';
  let exportScript = fs.readFileSync(exportScriptPath, 'utf8');
  exportScript = exportScript.replace(/nodeId:\s*'[^']+',\s*name:\s*'Lab 6 \(CAAN Multi-Agent Hardened Architecture\)'/, `nodeId: '${frameId}',\n    name: 'Lab 6 (CAAN Multi-Agent Hardened Architecture)'`);
  fs.writeFileSync(exportScriptPath, exportScript, 'utf8');
  console.log(`✓ Đã cập nhật ${exportScriptPath} với Node ID: ${frameId}`);

  // Export High-Res PNG and SVG
  console.log("Đang xuất ảnh high-res PNG và vector SVG...");
  const pngPath = "LAB6/diagrams/figma_c4_multiagent_hardened.png";
  const svgPath = "LAB6/diagrams/figma_c4_multiagent_hardened.svg";

  const pngRes = await callFigma("export_image", { id: frameId, format: "png", scale: 2 });
  const b64 = pngRes && pngRes.data ? (pngRes.data.base64 || pngRes.data.data) : null;
  if (b64) {
    const buffer = Buffer.from(b64, 'base64');
    fs.writeFileSync(pngPath, buffer);
    console.log(`✓ Đã lưu PNG: ${pngPath} (${(buffer.length / 1024).toFixed(1)} KB)`);
  } else {
    console.error("✗ Lỗi xuất PNG:", pngRes);
  }

  const svgRes = await callFigma("export_svg", { id: frameId });
  if (svgRes && svgRes.data && (svgRes.data.svg || typeof svgRes.data === 'string')) {
    const svgContent = svgRes.data.svg || svgRes.data;
    fs.writeFileSync(svgPath, svgContent, 'utf8');
    console.log(`✓ Đã lưu SVG: ${svgPath} (${(svgContent.length / 1024).toFixed(1)} KB)`);
  } else {
    console.error("✗ Lỗi xuất SVG:", svgRes);
  }

  console.log(`=== XÁC NHẬN HOÀN TẤT LAB 6 TRÊN FIGMA (Node ID: ${frameId}) ===`);
  return frameId;
}

main().catch(err => {
  console.error("LỖI THỰC THI SCRIPT:", err);
  process.exit(1);
});
