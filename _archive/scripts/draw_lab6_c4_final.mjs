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
async function makePersonCard(parentId, { role, tech, desc, x, y, w = 330, h = 180 }) {
  const card = await createNode("FRAME", parentId, {
    name: `Person: ${role}`,
    x, y, width: w, height: h,
    fill: "#08427B",
    stroke: "#052B52",
    strokeWeight: 1.5,
    cornerRadius: 8,
    layoutMode: "VERTICAL",
    primaryAxisAlignItems: "SPACE_BETWEEN",
    paddingTop: 14, paddingBottom: 14, paddingLeft: 16, paddingRight: 16
  });

  const top = await createNode("FRAME", card, {
    name: "Top Row", layoutMode: "HORIZONTAL",
    primaryAxisAlignItems: "SPACE_BETWEEN", counterAxisAlignItems: "CENTER",
    layoutAlign: "STRETCH", height: 20
  });
  await createNode("TEXT", top, {
    content: role,
    fontSize: 14, fontFamily: "Inter", fontWeight: "Bold", fill: "#FFFFFF"
  });
  await createNode("TEXT", top, {
    content: "[Person]",
    fontSize: 10, fontFamily: "Inter", fontWeight: "Semi Bold", fill: "#BFDBFE"
  });

  await createNode("TEXT", card, {
    content: tech,
    fontSize: 11, fontFamily: "Inter", fontWeight: "Bold", fill: "#93C5FD"
  });

  await createNode("TEXT", card, {
    content: desc,
    fontSize: 10, fontFamily: "Inter", fontWeight: "Regular", fill: "#E2E8F0",
    layoutAlign: "STRETCH", lineHeight: 15
  });

  return card;
}

// 2. Simon Brown C4 External Container Card (#438DD5)
async function makeContainerCard(parentId, { role, tech, desc, x, y, w = 340, h = 180 }) {
  const card = await createNode("FRAME", parentId, {
    name: `Container: ${role}`,
    x, y, width: w, height: h,
    fill: "#438DD5",
    stroke: "#2B6CB0",
    strokeWeight: 1.5,
    cornerRadius: 8,
    layoutMode: "VERTICAL",
    primaryAxisAlignItems: "SPACE_BETWEEN",
    paddingTop: 14, paddingBottom: 14, paddingLeft: 16, paddingRight: 16
  });

  const top = await createNode("FRAME", card, {
    name: "Top Row", layoutMode: "HORIZONTAL",
    primaryAxisAlignItems: "SPACE_BETWEEN", counterAxisAlignItems: "CENTER",
    layoutAlign: "STRETCH", height: 20
  });
  await createNode("TEXT", top, {
    content: role,
    fontSize: 13.5, fontFamily: "Inter", fontWeight: "Bold", fill: "#FFFFFF"
  });
  await createNode("TEXT", top, {
    content: "[Container]",
    fontSize: 10, fontFamily: "Inter", fontWeight: "Semi Bold", fill: "#E0F2FE"
  });

  await createNode("TEXT", card, {
    content: tech,
    fontSize: 11, fontFamily: "Inter", fontWeight: "Bold", fill: "#BAE6FD"
  });

  await createNode("TEXT", card, {
    content: desc,
    fontSize: 10, fontFamily: "Inter", fontWeight: "Regular", fill: "#F0F9FF",
    layoutAlign: "STRETCH", lineHeight: 15
  });

  return card;
}

// 3. Simon Brown C4 Database / Storage Card (#2B6CB0)
async function makeDatabaseCard(parentId, { role, tech, desc, x, y, w = 340, h = 180 }) {
  const card = await createNode("FRAME", parentId, {
    name: `Database: ${role}`,
    x, y, width: w, height: h,
    fill: "#2B6CB0",
    stroke: "#1A4975",
    strokeWeight: 1.5,
    cornerRadius: 8,
    layoutMode: "VERTICAL",
    primaryAxisAlignItems: "SPACE_BETWEEN",
    paddingTop: 14, paddingBottom: 14, paddingLeft: 16, paddingRight: 16
  });

  const top = await createNode("FRAME", card, {
    name: "Top Row", layoutMode: "HORIZONTAL",
    primaryAxisAlignItems: "SPACE_BETWEEN", counterAxisAlignItems: "CENTER",
    layoutAlign: "STRETCH", height: 20
  });
  await createNode("TEXT", top, {
    content: role,
    fontSize: 13.5, fontFamily: "Inter", fontWeight: "Bold", fill: "#FFFFFF"
  });
  await createNode("TEXT", top, {
    content: "[Container: DB]",
    fontSize: 10, fontFamily: "Inter", fontWeight: "Semi Bold", fill: "#E0F2FE"
  });

  await createNode("TEXT", card, {
    content: tech,
    fontSize: 11, fontFamily: "Inter", fontWeight: "Bold", fill: "#BAE6FD"
  });

  await createNode("TEXT", card, {
    content: desc,
    fontSize: 10, fontFamily: "Inter", fontWeight: "Regular", fill: "#F1F5F9",
    layoutAlign: "STRETCH", lineHeight: 15
  });

  return card;
}

// 4. Simon Brown C4 Component Card (#85BBF0, Border #438DD5, Dark Text #0F172A)
async function makeComponentCard(parentId, { role, tech, desc, x, y, w = 390, h = 180, isHighlight = false }) {
  const card = await createNode("FRAME", parentId, {
    name: `Component: ${role}`,
    x, y, width: w, height: h,
    fill: isHighlight ? "#E0F2FE" : "#85BBF0",
    stroke: isHighlight ? "#DC2626" : "#438DD5",
    strokeWeight: isHighlight ? 2 : 1.5,
    cornerRadius: 8,
    layoutMode: "VERTICAL",
    primaryAxisAlignItems: "SPACE_BETWEEN",
    paddingTop: 14, paddingBottom: 14, paddingLeft: 16, paddingRight: 16
  });

  const top = await createNode("FRAME", card, {
    name: "Top Row", layoutMode: "HORIZONTAL",
    primaryAxisAlignItems: "SPACE_BETWEEN", counterAxisAlignItems: "CENTER",
    layoutAlign: "STRETCH", height: 20
  });
  await createNode("TEXT", top, {
    content: role,
    fontSize: 13, fontFamily: "Inter", fontWeight: "Bold", fill: "#0F172A"
  });
  await createNode("TEXT", top, {
    content: isHighlight ? "[Component ⭐]" : "[Component]",
    fontSize: 9.5, fontFamily: "Inter", fontWeight: "Semi Bold",
    fill: isHighlight ? "#DC2626" : "#1E40AF"
  });

  await createNode("TEXT", card, {
    content: tech,
    fontSize: 10.5, fontFamily: "Inter", fontWeight: "Bold",
    fill: isHighlight ? "#991B1B" : "#1E3A8A"
  });

  await createNode("TEXT", card, {
    content: desc,
    fontSize: 9.5, fontFamily: "Inter", fontWeight: "Regular", fill: "#1E293B",
    layoutAlign: "STRETCH", lineHeight: 14
  });

  return card;
}

// 5. Arrow & Pill Helpers
async function makeArrow(parentId, { name, pathD, stroke = "#2563EB", isDashed = false }) {
  return await createNode("VECTOR", parentId, {
    name: `Arrow: ${name}`,
    d: pathD,
    stroke,
    strokeWeight: 2,
    strokeCap: "ROUND",
    dashPattern: isDashed ? [6, 6] : []
  });
}

async function makePill(parentId, { intent, protocol, x, y, w = 190, h = 32 }) {
  const pill = await createNode("FRAME", parentId, {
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

  await createNode("TEXT", pill, {
    content: intent,
    fontSize: 8.5, fontFamily: "Inter", fontWeight: "Bold", fill: "#0F172A", textAlign: "CENTER"
  });
  await createNode("TEXT", pill, {
    content: `[${protocol}]`,
    fontSize: 7.8, fontFamily: "Inter", fontWeight: "Semi Bold", fill: "#2563EB", textAlign: "CENTER"
  });

  return pill;
}

async function main() {
  console.log("=== BẮT ĐẦU VẼ C4 COMPONENT DIAGRAM LAB 6 (OPTIMIZED < 5MB SVG) ===");

  // 1. Delete previous frames if present
  const oldNodeIds = ["56:270", "60:658", "60:1190", "60:1404"];
  for (const oldId of oldNodeIds) {
    try {
      console.log(`Xóa frame cũ ${oldId}...`);
      await callFigma("delete", { id: oldId });
    } catch (err) {}
  }

  // 2. Create Main Frame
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

  // 3. Title Header Banner
  const headerId = await createNode("FRAME", frameId, {
    name: "Header Banner",
    x: 50, y: 30, width: 2100, height: 75,
    fill: "#0F172A",
    cornerRadius: 10,
    layoutMode: "VERTICAL",
    primaryAxisAlignItems: "CENTER",
    counterAxisAlignItems: "CENTER",
    paddingTop: 12, paddingBottom: 12, paddingLeft: 24, paddingRight: 24,
    itemSpacing: 4
  });
  await createNode("TEXT", headerId, {
    content: "[Component] Intelligent Medical Record System - Clinical Autonomous Agent Orchestrator (CAAN)",
    fontSize: 18, fontFamily: "Inter", fontWeight: "Bold", fill: "#FFFFFF", textAlign: "CENTER"
  });
  await createNode("TEXT", headerId, {
    content: "Simon Brown C4 Model (Level 3: Component Diagram) — Multi-Agent Clinical Workflow Orchestration & 4-Layer Defense-in-Depth Guardrails (ADR-0004)",
    fontSize: 12, fontFamily: "Inter", fontWeight: "Medium", fill: "#94A3B8", textAlign: "CENTER"
  });

  // 4. External Left Column (Outside Boundary): Attending Physician & Doctor Clinical Portal
  console.log("Tạo External Actors & Portal bên trái...");
  await makePersonCard(frameId, {
    role: "Attending Physician",
    tech: "[Person: Doctor in charge]",
    desc: "Clinician initiating complex consultations, verifying differential diagnoses, and executing final human sign-off on AI recommendations.",
    x: 50, y: 200, w: 330, h: 220
  });

  await makeContainerCard(frameId, {
    role: "Doctor Clinical Portal",
    tech: "[Container: React / TypeScript SPA]",
    desc: "Interactive clinician portal for case submissions, real-time alert triage, and managing the human-in-the-loop clinical approval queue.",
    x: 50, y: 520, w: 330, h: 220
  });

  // 5. Container Boundary (Center Area)
  console.log("Tạo Container Boundary...");
  const boundaryId = await createNode("FRAME", frameId, {
    name: "Boundary: Clinical Autonomous Agent Orchestrator",
    x: 420, y: 130, width: 1360, height: 940,
    fill: "#F4F8FD", stroke: "#438DD5", strokeWeight: 2, dashPattern: [8, 8],
    cornerRadius: 14, clipsContent: true
  });

  // Boundary Header
  const boundLabel = await createNode("FRAME", boundaryId, {
    name: "Boundary Label",
    x: 20, y: 14, width: 1320, height: 42,
    fill: "#EBF3FC", stroke: "#BFDBFE", strokeWeight: 1, cornerRadius: 6,
    layoutMode: "HORIZONTAL", primaryAxisAlignItems: "SPACE_BETWEEN", counterAxisAlignItems: "CENTER",
    paddingLeft: 16, paddingRight: 16
  });
  const bTitle = await createNode("FRAME", boundLabel, {
    name: "Title Block", layoutMode: "HORIZONTAL", counterAxisAlignItems: "CENTER", itemSpacing: 10
  });
  await createNode("TEXT", bTitle, {
    content: "Clinical Autonomous Agent Orchestrator",
    fontSize: 13.5, fontFamily: "Inter", fontWeight: "Bold", fill: "#1E3A8A"
  });
  await createNode("TEXT", bTitle, {
    content: "[Container: Python / LangGraph & LangChain]",
    fontSize: 11, fontFamily: "Inter", fontWeight: "Bold", fill: "#2563EB"
  });
  await createNode("TEXT", boundLabel, {
    content: "Stateful agent workflow coordination with 4-layer defense-in-depth guardrails & human approval gate.",
    fontSize: 9.5, fontFamily: "Inter", fontWeight: "Regular", fill: "#475569"
  });

  // 7 Internal Components inside Container Boundary
  console.log("Tạo 7 Internal Components bên trong Boundary...");

  // Row 1: Router & Governor & L1 Redactor
  // Component 1: Agent Task Router
  await makeComponentCard(boundaryId, {
    role: "Agent Task Router & Workflow Controller",
    tech: "[Component: LangGraph StateGraph]",
    desc: "Receives clinical consultation tasks, initializes state graph DAG, and dynamically routes sub-agents based on clinical intent.",
    x: 25, y: 75, w: 420, h: 175
  });

  // Component 2: Execution Governor (Highlight ADR-0004)
  await makeComponentCard(boundaryId, {
    role: "Execution Governor & Loop Limiter",
    tech: "[Component: Python Runtime Supervisor]",
    desc: "Enforces runtime guardrails: max 5 loops, 8,000 token budget, and 30s timeout to prevent runaway loops & starvation (ADR-0004, SC-01).",
    x: 470, y: 75, w: 420, h: 175,
    isHighlight: true
  });

  // Component 3: L1 Regex PII Redactor
  await makeComponentCard(boundaryId, {
    role: "L1 Regex PII Redactor & Sanitizer",
    tech: "[Component: Python Fast-Regex Engine]",
    desc: "High-speed deterministic sanitization: strips patient national ID, insurance number, phone, and direct identifiers in <= 5ms (ASR-SEC-01).",
    x: 915, y: 75, w: 420, h: 175
  });

  // Row 2: L2 Safety Filter & Sub-Agents & L3 Cross-Validator
  // Component 4: L2 Medical Safety Trie Filter
  await makeComponentCard(boundaryId, {
    role: "L2 Medical Safety Trie Filter",
    tech: "[Component: Aho-Corasick Automaton]",
    desc: "High-throughput multi-pattern string matcher scanning 1200+ clinical toxic terms, prompt injection signatures, and jailbreak attempts.",
    x: 25, y: 310, w: 420, h: 175
  });

  // Component 5: Specialized Sub-Agent Executors
  await makeComponentCard(boundaryId, {
    role: "Specialized Sub-Agent Executors",
    tech: "[Component: Python Worker Agents]",
    desc: "Concurrent worker agents: DiagnosisClassifier (ICD-10 classification), TreatmentPlanner (guideline matching), and RecordSummarizer.",
    x: 470, y: 310, w: 420, h: 175
  });

  // Component 6: L3 Semantic Consistency Cross-Validator
  await makeComponentCard(boundaryId, {
    role: "L3 Semantic Consistency Cross-Validator",
    tech: "[Component: Clinical Rule & Assertion Engine]",
    desc: "Cross-verifies medical consistency across agent outputs: detects clinical hallucinations, dosage contraindications, and conflicting ICD-10 tags.",
    x: 915, y: 310, w: 420, h: 175
  });

  // Row 3: L4 WORM Audit Logger & Pipeline Ribbon
  // Component 7: L4 WORM Audit Logger & Human Approval Gate
  await makeComponentCard(boundaryId, {
    role: "L4 WORM Audit Logger & Human Approval Gate",
    tech: "[Component: Python Audit Client & Webhook Gate]",
    desc: "Dispatches tamper-proof audit events to immutable WORM storage and pauses execution for mandatory physician clinical sign-off on alerts.",
    x: 470, y: 545, w: 420, h: 175
  });

  // Inside Boundary Ribbon
  const ribbon = await createNode("FRAME", boundaryId, {
    name: "Pipeline Flow Ribbon",
    x: 25, y: 745, width: 1310, height: 60,
    fill: "#0F172A", cornerRadius: 8, layoutMode: "VERTICAL",
    primaryAxisAlignItems: "CENTER", counterAxisAlignItems: "CENTER",
    paddingTop: 8, paddingBottom: 8, paddingLeft: 16, paddingRight: 16, itemSpacing: 3
  });
  await createNode("TEXT", ribbon, {
    content: "CLOSED-LOOP WORKFLOW: Doctor Portal ➔ Router ➔ L1 Regex (<=5ms) ➔ L2 Trie ➔ Sub-Agents (Parallel) ➔ L3 Cross-Validation ➔ L4 Gate ➔ Doctor Sign-off",
    fontSize: 10.5, fontFamily: "Inter", fontWeight: "Bold", fill: "#38BDF8", textAlign: "CENTER"
  });
  await createNode("TEXT", ribbon, {
    content: "Defense-in-Depth Guarantee: Deterministic infrastructure guardrails outrank probabilistic LLM (100% PII Leak-Proof & Zero Runaway Loops)",
    fontSize: 9.2, fontFamily: "Inter", fontWeight: "Regular", fill: "#94A3B8", textAlign: "CENTER"
  });

  // Inside Boundary Bottom Summary Note (Concise)
  const bSummary = await createNode("FRAME", boundaryId, {
    name: "Boundary Quality Notes",
    x: 25, y: 820, width: 1310, height: 95,
    fill: "#FFFFFF", stroke: "#CBD5E1", strokeWeight: 1, cornerRadius: 8,
    layoutMode: "HORIZONTAL", primaryAxisAlignItems: "SPACE_AROUND", counterAxisAlignItems: "CENTER",
    paddingLeft: 16, paddingRight: 16
  });
  const bsCol1 = await createNode("FRAME", bSummary, {
    name: "BSCol1", layoutMode: "VERTICAL", width: 410, height: 75, primaryAxisAlignItems: "SPACE_AROUND"
  });
  await createNode("TEXT", bsCol1, {
    content: "ASR-SEC-01 (Security & Privacy):",
    fontSize: 10, fontFamily: "Inter", fontWeight: "Bold", fill: "#DC2626"
  });
  await createNode("TEXT", bsCol1, {
    content: "0% PII leak (<=5ms regex); 1200+ Aho-Corasick safety terms; Docker air-gapped isolation.",
    fontSize: 9, fontFamily: "Inter", fontWeight: "Regular", fill: "#334155"
  });

  const bsCol2 = await createNode("FRAME", bSummary, {
    name: "BSCol2", layoutMode: "VERTICAL", width: 410, height: 75, primaryAxisAlignItems: "SPACE_AROUND"
  });
  await createNode("TEXT", bsCol2, {
    content: "ASR-PERF-01 (Performance & Latency):",
    fontSize: 10, fontFamily: "Inter", fontWeight: "Bold", fill: "#0284C7"
  });
  await createNode("TEXT", bsCol2, {
    content: "Multi-agent coordination p95 <= 3.0s; 8,000 token budget & 30s timeout protect GPU VRAM.",
    fontSize: 9, fontFamily: "Inter", fontWeight: "Regular", fill: "#334155"
  });

  const bsCol3 = await createNode("FRAME", bSummary, {
    name: "BSCol3", layoutMode: "VERTICAL", width: 410, height: 75, primaryAxisAlignItems: "SPACE_AROUND"
  });
  await createNode("TEXT", bsCol3, {
    content: "ASR-AVAIL-01 (Fault Tolerance):",
    fontSize: 10, fontFamily: "Inter", fontWeight: "Bold", fill: "#059669"
  });
  await createNode("TEXT", bsCol3, {
    content: "Max 5 loops prevent runaway agent recursion; safe fallback to human physician upon conflict.",
    fontSize: 9, fontFamily: "Inter", fontWeight: "Regular", fill: "#334155"
  });

  // 6. External Entities on Right Column (Outside Boundary)
  console.log("Tạo 4 External Containers & Databases bên phải...");
  await makeContainerCard(frameId, {
    role: "LLM Serving Gateway",
    tech: "[Container: Python / FastAPI & vLLM]",
    desc: "Local inference gateway with continuous dynamic batching (B=4, T_wait=50ms) and RTX 4090 GPU acceleration.",
    x: 1810, y: 130, w: 340, h: 175
  });

  await makeContainerCard(frameId, {
    role: "Isolated Docker Tool Sandbox",
    tech: "[Container: Extreme Isolation Docker]",
    desc: "Air-gapped compute sandbox running tools with --net=none, --read-only, nobody:nogroup, tmpfs 64MB, and --cap-drop=ALL.",
    x: 1810, y: 330, w: 340, h: 175
  });

  await makeDatabaseCard(frameId, {
    role: "Hospital EHR Database",
    tech: "[Container: PostgreSQL / HL7 FHIR]",
    desc: "Primary relational clinical database storing structured patient medical records, lab results, and medication history.",
    x: 1810, y: 530, w: 340, h: 175
  });

  await makeDatabaseCard(frameId, {
    role: "WORM Audit Storage",
    tech: "[Container: MinIO Immutable S3 Storage]",
    desc: "Object-locked WORM bucket storing tamper-proof append-only audit trails for regulatory compliance & inspection.",
    x: 1810, y: 730, w: 340, h: 175
  });

  // 7. Bottom Area: Architectural Tactics Cards + Standard C4 Legend
  console.log("Tạo Bottom Area (Architectural Tactics Cards & Standard C4 Legend)...");

  // Bottom Left: 4 Architectural Tactics Cards (CMU SEI) - Clean & Concise
  const tacticsBox = await createNode("FRAME", frameId, {
    name: "Architectural Tactics Row",
    x: 50, y: 1100, width: 1480, height: 460,
    fill: "#FFFFFF", stroke: "#CBD5E1", strokeWeight: 1.5, cornerRadius: 10,
    layoutMode: "HORIZONTAL", primaryAxisAlignItems: "SPACE_BETWEEN", counterAxisAlignItems: "CENTER",
    paddingLeft: 16, paddingRight: 16, paddingTop: 14, paddingBottom: 14
  });

  // Tactic 1: Prevent Looping
  const tCol1 = await createNode("FRAME", tacticsBox, {
    name: "Tactic: Prevent Looping",
    width: 345, height: 420, fill: "#F8FAFC", stroke: "#DC2626", strokeWeight: 1.5, cornerRadius: 8,
    layoutMode: "VERTICAL", primaryAxisAlignItems: "SPACE_AROUND", paddingLeft: 14, paddingRight: 14, paddingTop: 12, paddingBottom: 12
  });
  await createNode("TEXT", tCol1, {
    content: "SEI TACTIC: PREVENT LOOPING",
    fontSize: 11, fontFamily: "Inter", fontWeight: "Bold", fill: "#DC2626"
  });
  await createNode("TEXT", tCol1, {
    content: "• Mechanism: Execution Governor tracks state transitions and limits agent loops to MAX_GOVERNOR_LOOPS = 5 (ADR-0004).\n\n" +
      "• PoC Verification: simulate_execution_governor.py executed with Exit Code 0, proving safe loop termination.",
    fontSize: 9.5, fontFamily: "Inter", fontWeight: "Regular", fill: "#334155", lineHeight: 15
  });

  // Tactic 2: Resource Limiting
  const tCol2 = await createNode("FRAME", tacticsBox, {
    name: "Tactic: Limit Resource",
    width: 345, height: 420, fill: "#F8FAFC", stroke: "#0284C7", strokeWeight: 1.5, cornerRadius: 8,
    layoutMode: "VERTICAL", primaryAxisAlignItems: "SPACE_AROUND", paddingLeft: 14, paddingRight: 14, paddingTop: 12, paddingBottom: 12
  });
  await createNode("TEXT", tCol2, {
    content: "SEI TACTIC: LIMIT RESOURCE USAGE",
    fontSize: 11, fontFamily: "Inter", fontWeight: "Bold", fill: "#0284C7"
  });
  await createNode("TEXT", tCol2, {
    content: "• Budget Guardrails: Hard cap of 8,000 tokens and 30s timeout prevent GPU memory exhaustion.\n\n" +
      "• Constraint Compliance: Fulfills TC-01 (1x NVIDIA RTX 4090 GPU, 24GB VRAM) and ASR-PERF-01.",
    fontSize: 9.5, fontFamily: "Inter", fontWeight: "Regular", fill: "#334155", lineHeight: 15
  });

  // Tactic 3: Docker Sandbox Isolation
  const tCol3 = await createNode("FRAME", tacticsBox, {
    name: "Tactic: Isolate Environment",
    width: 345, height: 420, fill: "#F8FAFC", stroke: "#4338CA", strokeWeight: 1.5, cornerRadius: 8,
    layoutMode: "VERTICAL", primaryAxisAlignItems: "SPACE_AROUND", paddingLeft: 14, paddingRight: 14, paddingTop: 12, paddingBottom: 12
  });
  await createNode("TEXT", tCol3, {
    content: "5 PILLARS OF DOCKER ISOLATION",
    fontSize: 11, fontFamily: "Inter", fontWeight: "Bold", fill: "#4338CA"
  });
  await createNode("TEXT", tCol3, {
    content: "• Hardened Runtime: --net=none (Zero Network), --read-only filesystem, nobody:nogroup, tmpfs 64MB:noexec, and --cap-drop=ALL.\n\n" +
      "• Security Assurance: Eliminates code breakout and prevents external data exfiltration.",
    fontSize: 9.5, fontFamily: "Inter", fontWeight: "Regular", fill: "#334155", lineHeight: 15
  });

  // Tactic 4: Human-in-the-Loop & Audit
  const tCol4 = await createNode("FRAME", tacticsBox, {
    name: "Tactic: Audit & HITL",
    width: 345, height: 420, fill: "#F8FAFC", stroke: "#059669", strokeWeight: 1.5, cornerRadius: 8,
    layoutMode: "VERTICAL", primaryAxisAlignItems: "SPACE_AROUND", paddingLeft: 14, paddingRight: 14, paddingTop: 12, paddingBottom: 12
  });
  await createNode("TEXT", tCol4, {
    content: "HUMAN-IN-THE-LOOP & WORM AUDIT",
    fontSize: 11, fontFamily: "Inter", fontWeight: "Bold", fill: "#059669"
  });
  await createNode("TEXT", tCol4, {
    content: "• Clinical Sign-off: Severe drug interaction alerts require mandatory attending physician approval.\n\n" +
      "• Immutable Trail: All interactions recorded to append-only MinIO S3 Object Lock for forensic auditability.",
    fontSize: 9.5, fontFamily: "Inter", fontWeight: "Regular", fill: "#334155", lineHeight: 15
  });

  // Bottom Right: Standard C4 Legend Box
  const legendBox = await createNode("FRAME", frameId, {
    name: "Standard C4 Legend Box",
    x: 1560, y: 1100, width: 590, height: 460,
    fill: "#FFFFFF", stroke: "#CBD5E1", strokeWeight: 1.5, cornerRadius: 10,
    layoutMode: "VERTICAL", primaryAxisAlignItems: "SPACE_BETWEEN",
    paddingTop: 14, paddingBottom: 14, paddingLeft: 18, paddingRight: 18
  });
  await createNode("TEXT", legendBox, {
    content: "C4 MODEL LEGEND (SIMON BROWN SPECIFICATION)",
    fontSize: 11, fontFamily: "Inter", fontWeight: "Bold", fill: "#0F172A"
  });

  async function addLegendRow(swatchBg, swatchBorder, isDashed, title, desc) {
    const row = await createNode("FRAME", legendBox, {
      name: `Legend: ${title}`,
      layoutMode: "HORIZONTAL", counterAxisAlignItems: "CENTER", itemSpacing: 12, height: 50
    });
    await createNode("FRAME", row, {
      name: "Swatch", width: 90, height: 32, fill: swatchBg,
      stroke: swatchBorder, strokeWeight: 1.5, dashPattern: isDashed ? [4, 4] : [], cornerRadius: 4
    });
    const textBox = await createNode("FRAME", row, {
      name: "Text Box", layoutMode: "VERTICAL", primaryAxisAlignItems: "CENTER", itemSpacing: 2
    });
    await createNode("TEXT", textBox, {
      content: title, fontSize: 10.5, fontFamily: "Inter", fontWeight: "Bold", fill: "#0F172A"
    });
    await createNode("TEXT", textBox, {
      content: desc, fontSize: 9.2, fontFamily: "Inter", fontWeight: "Regular", fill: "#475569"
    });
  }

  await addLegendRow("#08427B", "#052B52", false, "Person", "Attending physician / clinician initiating consultations & signing plans.");
  await addLegendRow("#438DD5", "#2B6CB0", false, "Container", "External service or web application (React SPA, FastAPI LLM Gateway, Sandbox).");
  await addLegendRow("#2B6CB0", "#1A4975", false, "Database", "Clinical relational database (PostgreSQL FHIR) or immutable WORM S3 store.");
  await addLegendRow("#85BBF0", "#438DD5", false, "Component", "Internal architectural component of Clinical Autonomous Agent Orchestrator.");
  await addLegendRow("#F4F8FD", "#438DD5", true, "Container Boundary", "Dashed boundary enclosing internal components of Orchestrator container.");
  await addLegendRow("#FFFFFF", "#2563EB", false, "Relationship", "Unidirectional relationship annotated with intent and [protocol].");

  // 8. Relationships & Connectors (Arrows on frameId directly)
  console.log("Tạo 13 Mối quan hệ (Arrows & Relationship Pills)...");

  // Rel 1: Attending Physician -> Doctor Clinical Portal
  await makeArrow(frameId, {
    name: "Physician -> Portal",
    pathD: "M 215 420 L 215 520 M 210 512 L 215 520 L 220 512",
    stroke: "#08427B"
  });
  await makePill(frameId, {
    intent: "Initiates consultation & signs", protocol: "HTTPS / Browser",
    x: 120, y: 460, w: 190, h: 30
  });

  // Rel 2: Doctor Clinical Portal -> Agent Task Router
  await makeArrow(frameId, {
    name: "Portal -> Router",
    pathD: "M 380 630 L 445 630 L 445 285 M 440 293 L 445 285 L 450 293",
    stroke: "#438DD5"
  });
  await makePill(frameId, {
    intent: "Submits case consultation", protocol: "HTTPS / REST",
    x: 360, y: 450, w: 170, h: 30
  });

  // Rel 3: Router -> Governor
  await makeArrow(frameId, {
    name: "Router -> Governor",
    pathD: "M 865 292 L 890 292 M 882 287 L 890 292 L 882 297",
    stroke: "#DC2626"
  });
  await makePill(frameId, {
    intent: "Enforces loop budget (max 5)", protocol: "In-Memory Call",
    x: 775, y: 255, w: 180, h: 30
  });

  // Rel 4: Governor -> L1 Regex Redactor
  await makeArrow(frameId, {
    name: "Governor -> L1 Regex",
    pathD: "M 1310 292 L 1335 292 M 1327 287 L 1335 292 L 1327 297",
    stroke: "#438DD5"
  });
  await makePill(frameId, {
    intent: "Passes raw clinical prompt", protocol: "Fast Memory",
    x: 1225, y: 255, w: 180, h: 30
  });

  // Rel 5: L1 Regex Redactor -> L2 Medical Safety Trie Filter
  await makeArrow(frameId, {
    name: "L1 Regex -> L2 Trie",
    pathD: "M 1545 380 L 1545 415 L 445 415 L 445 440 M 440 432 L 445 440 L 450 432",
    stroke: "#438DD5"
  });
  await makePill(frameId, {
    intent: "De-identified text (<=5ms)", protocol: "Memory Buffer",
    x: 900, y: 400, w: 170, h: 30
  });

  // Rel 6: L2 Trie Filter -> Sub-Agents
  await makeArrow(frameId, {
    name: "L2 Trie -> Sub-Agents",
    pathD: "M 865 527 L 890 527 M 882 522 L 890 527 L 882 532",
    stroke: "#438DD5"
  });
  await makePill(frameId, {
    intent: "Safe sanitized prompt", protocol: "LangGraph State",
    x: 775, y: 490, w: 180, h: 30
  });

  // Rel 7: Sub-Agents -> LLM Serving Gateway (to right column)
  await makeArrow(frameId, {
    name: "Sub-Agents -> LLM Gateway",
    pathD: "M 1310 510 L 1780 510 L 1780 217 L 1810 217 M 1802 212 L 1810 217 L 1802 222",
    stroke: "#438DD5"
  });
  await makePill(frameId, {
    intent: "Requests model inference", protocol: "HTTP / vLLM API",
    x: 1610, y: 200, w: 180, h: 32
  });

  // Rel 8: Sub-Agents -> Isolated Docker Tool Sandbox (to right column)
  await makeArrow(frameId, {
    name: "Sub-Agents -> Docker Sandbox",
    pathD: "M 1310 527 L 1760 527 L 1760 417 L 1810 417 M 1802 412 L 1810 417 L 1802 422",
    stroke: "#438DD5"
  });
  await makePill(frameId, {
    intent: "Executes tools in isolation", protocol: "Zero-Net Socket",
    x: 1610, y: 400, w: 180, h: 32
  });

  // Rel 9: Sub-Agents -> Hospital EHR Database (to right column)
  await makeArrow(frameId, {
    name: "Sub-Agents -> EHR DB",
    pathD: "M 1310 545 L 1740 545 L 1740 617 L 1810 617 M 1802 612 L 1810 617 L 1802 622",
    stroke: "#2B6CB0"
  });
  await makePill(frameId, {
    intent: "Queries patient medical history", protocol: "JDBC / SQL / FHIR",
    x: 1610, y: 600, w: 185, h: 32
  });

  // Rel 10: Sub-Agents -> L3 Semantic Consistency Cross-Validator
  await makeArrow(frameId, {
    name: "Sub-Agents -> L3 Cross-Validator",
    pathD: "M 1310 560 L 1335 560 M 1327 555 L 1335 560 L 1327 565",
    stroke: "#438DD5"
  });
  await makePill(frameId, {
    intent: "Submits candidate findings", protocol: "Internal State",
    x: 1225, y: 525, w: 180, h: 30
  });

  // Rel 11: L3 Cross-Validator -> L4 WORM Audit Logger
  await makeArrow(frameId, {
    name: "L3 Cross-Validator -> L4 Audit Gate",
    pathD: "M 1335 635 L 1310 635 L 1310 762 M 1305 754 L 1310 762 L 1315 754",
    stroke: "#438DD5"
  });
  await makePill(frameId, {
    intent: "Cross-checked results & alerts", protocol: "Internal Queue",
    x: 1220, y: 680, w: 180, h: 30
  });

  // Rel 12: L4 WORM Audit Logger -> WORM Audit Storage (to right column)
  await makeArrow(frameId, {
    name: "L4 Gate -> WORM Storage",
    pathD: "M 1310 770 L 1810 770 M 1802 765 L 1810 770 L 1802 775",
    stroke: "#2B6CB0"
  });
  await makePill(frameId, {
    intent: "Appends immutable audit log", protocol: "S3 API / WORM Lock",
    x: 1610, y: 752, w: 180, h: 32
  });

  // Rel 13: L4 WORM Audit Logger -> Doctor Clinical Portal (approval loop)
  await makeArrow(frameId, {
    name: "L4 Gate -> Doctor Portal",
    pathD: "M 890 770 L 215 770 L 215 740 M 210 748 L 215 740 L 220 748",
    stroke: "#0284C7", isDashed: true
  });
  await makePill(frameId, {
    intent: "Pushes approval notification", protocol: "WebSocket / SSE",
    x: 380, y: 752, w: 180, h: 32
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
