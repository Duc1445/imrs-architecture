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
  console.log("=== BẮT ĐẦU VẼ C4 COMPONENT DIAGRAM LAB 5 (SIMON BROWN C4 SPECIFICATION) ===");

  // 1. Create Main Frame
  const frameId = await createNode("FRAME", "0:1", {
    name: "C4-L3-LLM-Serving-Dynamic-Batching-Lab5",
    x: 6750,
    y: 0,
    width: 2200,
    height: 1600,
    fill: "#ffffff",
    stroke: "#cbd5e1",
    strokeWeight: 2,
    cornerRadius: 16,
    clipsContent: true
  });
  console.log("1. Đã tạo Frame:", frameId);

  // 2. Header Banner (Title Header)
  const headerId = await createNode("FRAME", frameId, {
    name: "Title Header Banner",
    x: 60,
    y: 35,
    width: 2080,
    height: 85,
    fill: "#0f172a",
    cornerRadius: 10,
    layoutMode: "VERTICAL",
    primaryAxisAlignItems: "CENTER",
    counterAxisAlignItems: "CENTER",
    paddingTop: 14,
    paddingBottom: 14,
    paddingLeft: 24,
    paddingRight: 24,
    itemSpacing: 6
  });

  await createNode("TEXT", headerId, {
    content: "[Component] Intelligent Medical Record System - LLM Serving & Dynamic Batching Gateway",
    fontSize: 20,
    fontFamily: "Inter",
    fontWeight: "Bold",
    fill: "#ffffff",
    textAlign: "CENTER"
  });

  await createNode("TEXT", headerId, {
    content: "C4 Model - Level 3: Dual-Trigger Dynamic Batching (B=4, T_wait=50ms, ADR-0003), Rate Limiting, 3-State Circuit Breaker, GPU Acceleration & CPU Failover",
    fontSize: 13,
    fontFamily: "Inter",
    fontWeight: "Regular",
    fill: "#94a3b8",
    textAlign: "CENTER"
  });
  console.log("2. Đã tạo Header Banner");

  // Helper function to create C4 Component Cards (Internal - Blue #85BBF0, Border #438DD5, Dark Text)
  async function createComponentCard(parentId, { name, tech, desc, extraBadge = null, x, y, width = 370, height = 160 }) {
    const card = await createNode("FRAME", parentId, {
      name: `Component: ${name}`,
      x,
      y,
      width,
      height,
      fill: "#85bbf0",
      stroke: "#438dd5",
      strokeWeight: 2,
      cornerRadius: 10,
      layoutMode: "VERTICAL",
      primaryAxisAlignItems: "SPACE_BETWEEN",
      paddingTop: 12,
      paddingBottom: 12,
      paddingLeft: 14,
      paddingRight: 14
    });

    const headerBox = await createNode("FRAME", card, {
      name: "Header Box",
      layoutMode: "VERTICAL",
      itemSpacing: 3,
      layoutAlign: "STRETCH"
    });

    await createNode("TEXT", headerBox, {
      content: name,
      fontSize: 15,
      fontFamily: "Inter",
      fontWeight: "Bold",
      fill: "#0f172a"
    });

    await createNode("TEXT", headerBox, {
      content: tech,
      fontSize: 11,
      fontFamily: "Inter",
      fontWeight: "SemiBold",
      fill: "#1e3a8a"
    });

    await createNode("TEXT", card, {
      content: desc,
      fontSize: 10.5,
      fontFamily: "Inter",
      fontWeight: "Regular",
      fill: "#1e293b",
      layoutAlign: "STRETCH",
      lineHeight: 15
    });

    if (extraBadge) {
      const badgeFrame = await createNode("FRAME", card, {
        name: "Badge Box",
        fill: extraBadge.bg || "#dbeafe",
        stroke: extraBadge.border || "#93c5fd",
        strokeWeight: 1,
        cornerRadius: 6,
        paddingTop: 4,
        paddingBottom: 4,
        paddingLeft: 8,
        paddingRight: 8,
        layoutAlign: "STRETCH",
        layoutMode: "VERTICAL",
        primaryAxisAlignItems: "CENTER"
      });
      await createNode("TEXT", badgeFrame, {
        content: extraBadge.text,
        fontSize: 10,
        fontFamily: "Inter",
        fontWeight: "Bold",
        fill: extraBadge.color || "#1e40af",
        textAlign: "CENTER"
      });
    }

    return card;
  }

  // Helper function to create C4 External Container Cards (Outside - Blue #438DD5, Border #2B6CB0, White Text)
  async function createExternalContainer(parentId, { name, tech, desc, isHardware = false, x, y, width = 300, height = 150 }) {
    const card = await createNode("FRAME", parentId, {
      name: `External: ${name}`,
      x,
      y,
      width,
      height,
      fill: isHardware ? "#2d3748" : "#438dd5",
      stroke: isHardware ? "#0f172a" : "#2b6cb0",
      strokeWeight: 2,
      cornerRadius: 10,
      layoutMode: "VERTICAL",
      primaryAxisAlignItems: "SPACE_BETWEEN",
      paddingTop: 12,
      paddingBottom: 12,
      paddingLeft: 14,
      paddingRight: 14
    });

    const headerBox = await createNode("FRAME", card, {
      name: "Header Box",
      layoutMode: "VERTICAL",
      itemSpacing: 3,
      layoutAlign: "STRETCH"
    });

    await createNode("TEXT", headerBox, {
      content: name,
      fontSize: 15,
      fontFamily: "Inter",
      fontWeight: "Bold",
      fill: "#ffffff"
    });

    await createNode("TEXT", headerBox, {
      content: tech,
      fontSize: 11,
      fontFamily: "Inter",
      fontWeight: "SemiBold",
      fill: isHardware ? "#cbd5e1" : "#e0f2fe"
    });

    await createNode("TEXT", card, {
      content: desc,
      fontSize: 10.5,
      fontFamily: "Inter",
      fontWeight: "Regular",
      fill: isHardware ? "#e2e8f0" : "#f1f5f9",
      layoutAlign: "STRETCH",
      lineHeight: 15
    });

    return card;
  }

  // Helper for Relationship Pill (Action + Protocol)
  async function createRelPill(parentId, { action, protocol, x, y, width = 220 }) {
    const pill = await createNode("FRAME", parentId, {
      name: `RelPill: ${action}`,
      x,
      y,
      width,
      height: 38,
      fill: "#ffffff",
      stroke: "#cbd5e1",
      strokeWeight: 1,
      cornerRadius: 6,
      layoutMode: "VERTICAL",
      primaryAxisAlignItems: "CENTER",
      counterAxisAlignItems: "CENTER",
      paddingTop: 3,
      paddingBottom: 3,
      paddingLeft: 6,
      paddingRight: 6
    });

    await createNode("TEXT", pill, {
      content: action,
      fontSize: 9.5,
      fontFamily: "Inter",
      fontWeight: "Bold",
      fill: "#0f172a",
      textAlign: "CENTER"
    });

    await createNode("TEXT", pill, {
      content: protocol,
      fontSize: 8.5,
      fontFamily: "Inter",
      fontWeight: "Medium",
      fill: "#2563eb",
      textAlign: "CENTER"
    });

    return pill;
  }

  // 3. External Containers (Left Column)
  await createExternalContainer(frameId, {
    name: "Medical Knowledge Engine",
    tech: "[Container: Python / FastAPI]",
    desc: "Upstream clinical RAG service; passes assembled context prompts and retrieval documents for clinical synthesis.",
    x: 60,
    y: 260,
    width: 310,
    height: 150
  });

  await createExternalContainer(frameId, {
    name: "Clinical Agent Orchestrator",
    tech: "[Container: Python / LangGraph]",
    desc: "Autonomous clinical multi-agent workflow engine; submits multi-step medical reasoning, triage, and diagnosis queries.",
    x: 60,
    y: 560,
    width: 310,
    height: 150
  });
  console.log("3. Đã tạo External Containers (Left Column)");

  // 4. Container Boundary (LLM Serving & Dynamic Batching Gateway)
  const boundaryId = await createNode("FRAME", frameId, {
    name: "LLM Serving & Dynamic Batching Gateway [Container: Python / FastAPI & vLLM]",
    x: 410,
    y: 145,
    width: 1350,
    height: 1060,
    fill: "#f4f8fc",
    stroke: "#438dd5",
    strokeWeight: 2.5,
    strokeDashPattern: [8, 6],
    cornerRadius: 16
  });

  // Boundary Title & Technology Label inside Boundary
  const boundTitleBox = await createNode("FRAME", boundaryId, {
    name: "Container Boundary Header",
    x: 20,
    y: 16,
    width: 850,
    height: 52,
    fill: "#e0f2fe",
    stroke: "#93c5fd",
    strokeWeight: 1,
    cornerRadius: 8,
    layoutMode: "VERTICAL",
    primaryAxisAlignItems: "CENTER",
    counterAxisAlignItems: "MIN",
    paddingLeft: 16,
    paddingTop: 6,
    paddingBottom: 6
  });

  await createNode("TEXT", boundTitleBox, {
    content: "LLM Serving & Dynamic Batching Gateway [Container: Python / FastAPI & vLLM]",
    fontSize: 14,
    fontFamily: "Inter",
    fontWeight: "Bold",
    fill: "#1e3a8a"
  });

  await createNode("TEXT", boundTitleBox, {
    content: "Manages ingress admission, dual-trigger batching, 3-state circuit breaker, GPU async client, and INT8 CPU failover.",
    fontSize: 10.5,
    fontFamily: "Inter",
    fontWeight: "Regular",
    fill: "#3b82f6"
  });
  console.log("4. Đã tạo Container Boundary");

  // 5. Internal Components inside Boundary (Boundary local coordinates)
  // Relative to boundary: x: 410, y: 145
  // Comp 1: Inference API Controller
  await createComponentCard(boundaryId, {
    name: "Inference API Controller",
    tech: "[Component: FastAPI / ASGI HTTP]",
    desc: "Ingress router terminating HTTP/REST connections; performs schema validation, auth token parsing, and SSE streaming lifecycle.",
    x: 35,
    y: 105,
    width: 360,
    height: 160
  });

  // Comp 2: Token Bucket Rate Limiter
  await createComponentCard(boundaryId, {
    name: "Token Bucket Rate Limiter",
    tech: "[Component: Python / Redis-backed Limiter]",
    desc: "Enforces strict tenant admission quotas (50 req/min quota per clinician); prevents burst spam and GPU starvation under peak hospital load.",
    x: 35,
    y: 405,
    width: 360,
    height: 160
  });

  // Telemetry Box inside Boundary
  const telemetryCard = await createNode("FRAME", boundaryId, {
    name: "Component: Metrics Exporter Middleware",
    x: 35,
    y: 700,
    width: 360,
    height: 130,
    fill: "#e2e8f0",
    stroke: "#94a3b8",
    strokeWeight: 1.5,
    cornerRadius: 10,
    layoutMode: "VERTICAL",
    primaryAxisAlignItems: "SPACE_BETWEEN",
    paddingTop: 10,
    paddingBottom: 10,
    paddingLeft: 12,
    paddingRight: 12
  });
  const telHead = await createNode("FRAME", telemetryCard, {
    name: "Header",
    layoutMode: "VERTICAL",
    itemSpacing: 2
  });
  await createNode("TEXT", telHead, {
    content: "Metrics Exporter Middleware",
    fontSize: 13,
    fontFamily: "Inter",
    fontWeight: "Bold",
    fill: "#0f172a"
  });
  await createNode("TEXT", telHead, {
    content: "[Component: Prometheus ASGI Middleware]",
    fontSize: 10,
    fontFamily: "Inter",
    fontWeight: "SemiBold",
    fill: "#475569"
  });
  await createNode("TEXT", telemetryCard, {
    content: "Exports TTFT latency histograms, queue depth, GPU saturation, and circuit trip counts to Prometheus.",
    fontSize: 9.5,
    fontFamily: "Inter",
    fontWeight: "Regular",
    fill: "#334155"
  });

  // Comp 3: Dual-Trigger Dynamic Batcher (Middle Column)
  await createComponentCard(boundaryId, {
    name: "Dual-Trigger Dynamic Batcher",
    tech: "[Component: Asyncio Batch Coordinator]",
    desc: "Aggregates concurrent prompts into dynamic micro-batches: triggers on Batch Size B=4 OR Timeout T_wait=50ms (ADR-0003). Preserves ASR-PERF-01.",
    extraBadge: {
      text: "⚡ Dual Trigger: B = 4  |  T_wait = 50ms (ADR-0003)\nBurst Surge Scaling: B = 8, T_wait = 20ms",
      bg: "#fef3c7",
      border: "#fde047",
      color: "#92400e"
    },
    x: 460,
    y: 350,
    width: 400,
    height: 220
  });

  // Comp 6: Quantized CPU Failover Worker (Top-Right inside Boundary)
  await createComponentCard(boundaryId, {
    name: "Quantized CPU Failover Worker",
    tech: "[Component: PyTorch INT8 CPU Engine]",
    desc: "Resilient degraded inference worker (ASR-AVAIL-01); executes quantized INT8 model on host CPU cores when GPU circuit is OPEN.",
    extraBadge: {
      text: "🛡️ ASR-AVAIL-01: Fallback <= 3.0s | Zero System Crash",
      bg: "#fee2e2",
      border: "#fca5a5",
      color: "#991b1b"
    },
    x: 930,
    y: 95,
    width: 385,
    height: 175
  });

  // Comp 4: 3-State Circuit Breaker & Health Monitor (Center-Right inside Boundary)
  const cbCard = await createNode("FRAME", boundaryId, {
    name: "Component: 3-State Circuit Breaker & Health Monitor",
    x: 930,
    y: 320,
    width: 385,
    height: 270,
    fill: "#85bbf0",
    stroke: "#438dd5",
    strokeWeight: 2,
    cornerRadius: 10,
    layoutMode: "VERTICAL",
    primaryAxisAlignItems: "SPACE_BETWEEN",
    paddingTop: 12,
    paddingBottom: 12,
    paddingLeft: 14,
    paddingRight: 14
  });

  const cbHeader = await createNode("FRAME", cbCard, {
    name: "CB Header",
    layoutMode: "VERTICAL",
    itemSpacing: 3,
    layoutAlign: "STRETCH"
  });
  await createNode("TEXT", cbHeader, {
    content: "3-State Circuit Breaker & Health Monitor",
    fontSize: 15,
    fontFamily: "Inter",
    fontWeight: "Bold",
    fill: "#0f172a"
  });
  await createNode("TEXT", cbHeader, {
    content: "[Component: Python CircuitBreaker]",
    fontSize: 11,
    fontFamily: "Inter",
    fontWeight: "SemiBold",
    fill: "#1e3a8a"
  });
  await createNode("TEXT", cbCard, {
    content: "State machine (CLOSED / OPEN / HALF-OPEN); monitors GPU error rates & TTFT; trips on 3 consecutive failures with 30s cooldown.",
    fontSize: 10,
    fontFamily: "Inter",
    fontWeight: "Regular",
    fill: "#1e293b",
    lineHeight: 14
  });

  // Circuit Breaker 3-State Pill Container
  const cbStatesBox = await createNode("FRAME", cbCard, {
    name: "3-State Indicators",
    layoutMode: "VERTICAL",
    itemSpacing: 4,
    layoutAlign: "STRETCH"
  });

  const stateClosed = await createNode("FRAME", cbStatesBox, {
    name: "State: CLOSED",
    fill: "#dcfce7",
    stroke: "#86efac",
    strokeWeight: 1,
    cornerRadius: 5,
    paddingTop: 3,
    paddingBottom: 3,
    paddingLeft: 8,
    paddingRight: 8,
    layoutMode: "HORIZONTAL",
    primaryAxisAlignItems: "SPACE_BETWEEN"
  });
  await createNode("TEXT", stateClosed, { content: "CLOSED (Normal)", fontSize: 9.5, fontFamily: "Inter", fontWeight: "Bold", fill: "#166534" });
  await createNode("TEXT", stateClosed, { content: "100% routes to GPU Triton / vLLM", fontSize: 9, fontFamily: "Inter", fontWeight: "Regular", fill: "#15803d" });

  const stateOpen = await createNode("FRAME", cbStatesBox, {
    name: "State: OPEN",
    fill: "#fee2e2",
    stroke: "#fca5a5",
    strokeWeight: 1,
    cornerRadius: 5,
    paddingTop: 3,
    paddingBottom: 3,
    paddingLeft: 8,
    paddingRight: 8,
    layoutMode: "HORIZONTAL",
    primaryAxisAlignItems: "SPACE_BETWEEN"
  });
  await createNode("TEXT", stateOpen, { content: "OPEN (Fault Tripped)", fontSize: 9.5, fontFamily: "Inter", fontWeight: "Bold", fill: "#991b1b" });
  await createNode("TEXT", stateOpen, { content: "100% failover to CPU Worker (30s)", fontSize: 9, fontFamily: "Inter", fontWeight: "Regular", fill: "#b91c1c" });

  const stateHalf = await createNode("FRAME", cbStatesBox, {
    name: "State: HALF-OPEN",
    fill: "#fef3c7",
    stroke: "#fde047",
    strokeWeight: 1,
    cornerRadius: 5,
    paddingTop: 3,
    paddingBottom: 3,
    paddingLeft: 8,
    paddingRight: 8,
    layoutMode: "HORIZONTAL",
    primaryAxisAlignItems: "SPACE_BETWEEN"
  });
  await createNode("TEXT", stateHalf, { content: "HALF-OPEN (Canary)", fontSize: 9.5, fontFamily: "Inter", fontWeight: "Bold", fill: "#92400e" });
  await createNode("TEXT", stateHalf, { content: "Dispatches 5 test probes to GPU", fontSize: 9, fontFamily: "Inter", fontWeight: "Regular", fill: "#b45309" });

  // Comp 5: GPU Triton / vLLM Inference Client (Bottom-Right inside Boundary)
  await createComponentCard(boundaryId, {
    name: "GPU Triton / vLLM Inference Client",
    tech: "[Component: vLLM AsyncEngine / Triton Client]",
    desc: "Primary high-throughput GPU inference client; manages PagedAttention KV-cache, continuous batching, and tensor kernel execution.",
    extraBadge: {
      text: "🚀 PagedAttention KV Cache (16.4GB / 24GB VRAM)",
      bg: "#e0e7ff",
      border: "#c7d2fe",
      color: "#3730a3"
    },
    x: 930,
    y: 640,
    width: 385,
    height: 185
  });
  console.log("5. Đã tạo 6 Internal Components trong Container Boundary");

  // 6. External Entities (Right Column - Outside Boundary)
  await createExternalContainer(frameId, {
    name: "Prometheus & Grafana",
    tech: "[Container: Monitoring & Alerting]",
    desc: "Observability infrastructure scraping latency histograms (TTFT <= 1.5s), queue saturation, dynamic batch sizes, and circuit trip alerts.",
    x: 1820,
    y: 240,
    width: 320,
    height: 160
  });

  await createExternalContainer(frameId, {
    name: "NVIDIA RTX 4090 GPU",
    tech: "[Hardware / Accelerator: 24GB VRAM]",
    desc: "On-premise hardware accelerator (TC-01, 24GB GDDR6X); executes tensor core kernels for 4-bit AWQ quantized Llama-3-8B model.",
    isHardware: true,
    x: 1820,
    y: 785,
    width: 320,
    height: 175
  });
  console.log("6. Đã tạo External Containers & Hardware (Right Column)");

  // 7. Arrows & Connectors with Intent & Protocol Labels
  async function createArrowVector(name, d, stroke = "#2563eb", isDashed = false) {
    return await createNode("VECTOR", frameId, {
      name,
      d,
      stroke,
      strokeWeight: 2,
      strokeCap: "ROUND",
      dashPattern: isDashed ? [6, 6] : []
    });
  }

  // Rel 1: Medical Knowledge Engine -> Inference API Controller
  await createArrowVector(
    "Arrow: MKE -> API Controller",
    "M 370 335 L 445 335 M 437 330 L 445 335 L 437 340",
    "#2563eb"
  );
  await createRelPill(frameId, {
    action: "Submits clinical RAG prompts",
    protocol: "[HTTP / REST & SSE]",
    x: 275,
    y: 220,
    width: 200
  });

  // Rel 2: Clinical Agent Orchestrator -> Inference API Controller
  await createArrowVector(
    "Arrow: CAAN -> API Controller",
    "M 370 635 L 400 635 L 400 375 L 445 375 M 437 370 L 445 375 L 437 380",
    "#2563eb"
  );
  await createRelPill(frameId, {
    action: "Dispatches reasoning tasks",
    protocol: "[HTTP / REST & SSE]",
    x: 275,
    y: 520,
    width: 200
  });

  // Rel 3: Inference API Controller -> Token Bucket Rate Limiter
  // Inside boundary: Comp1 center-bottom (410+215=625, 145+265=410) -> Comp2 center-top (625, 145+405=550)
  await createArrowVector(
    "Arrow: Controller -> RateLimiter",
    "M 625 410 L 625 550 M 620 542 L 625 550 L 630 542",
    "#0284c7"
  );
  await createRelPill(frameId, {
    action: "Verifies admission quota (50 req/min)",
    protocol: "[In-Process / Redis TCP]",
    x: 515,
    y: 450,
    width: 220
  });

  // Rel 4: Token Bucket Rate Limiter -> Dual-Trigger Dynamic Batcher
  // Comp2 right (410+395=805, 145+485=630) -> Comp3 left (410+460=870, 145+485=630)
  await createArrowVector(
    "Arrow: RateLimiter -> Batcher",
    "M 805 630 L 870 630 M 862 625 L 870 630 L 862 635",
    "#0284c7"
  );
  await createRelPill(frameId, {
    action: "Enqueues validated prompt",
    protocol: "[asyncio.Queue.put]",
    x: 735,
    y: 575,
    width: 200
  });

  // Rel 5: Dual-Trigger Dynamic Batcher -> 3-State Circuit Breaker
  // Comp3 right (410+860=1270, 145+460=605) -> Comp4 left (410+930=1340, 145+460=605)
  await createArrowVector(
    "Arrow: Batcher -> CircuitBreaker",
    "M 1270 560 L 1340 560 M 1332 555 L 1340 560 L 1332 565",
    "#0284c7"
  );
  await createRelPill(frameId, {
    action: "Flushes micro-batch (B=4 | T=50ms)",
    protocol: "[BatchPayload]",
    x: 1195,
    y: 505,
    width: 220
  });

  // Rel 6: 3-State Circuit Breaker -> GPU Triton / vLLM Inference Client
  // Comp4 bottom (410+1122=1532, 145+590=735) -> Comp5 top (1532, 145+640=785)
  await createArrowVector(
    "Arrow: CircuitBreaker -> GPU Client",
    "M 1532 735 L 1532 785 M 1527 777 L 1532 785 L 1537 777",
    "#16a34a"
  );
  await createRelPill(frameId, {
    action: "Routes batch (CLOSED / HALF-OPEN)",
    protocol: "[AsyncEngine IPC / gRPC]",
    x: 1410,
    y: 745,
    width: 245
  });

  // Rel 7: 3-State Circuit Breaker -> Quantized CPU Failover Worker
  // Comp4 top (1532, 145+320=465) -> Comp6 bottom (1532, 145+270=415)
  await createArrowVector(
    "Arrow: CircuitBreaker -> CPU Worker",
    "M 1532 465 L 1532 415 M 1527 423 L 1532 415 L 1537 423",
    "#dc2626"
  );
  await createRelPill(frameId, {
    action: "Fails over batch when OPEN",
    protocol: "[Threadpool / In-Process]",
    x: 1420,
    y: 425,
    width: 225
  });

  // Rel 8: GPU Triton / vLLM Inference Client -> NVIDIA RTX 4090 GPU
  // Comp5 right (410+1315=1725, 145+732=877) -> GPU left (1820, 877)
  await createArrowVector(
    "Arrow: GPU Client -> RTX 4090 GPU",
    "M 1725 877 L 1820 877 M 1812 872 L 1820 877 L 1812 882",
    "#059669"
  );
  await createRelPill(frameId, {
    action: "Routes batched prompts [CUDA IPC]",
    protocol: "[Tensor Core Execution]",
    x: 1680,
    y: 830,
    width: 225
  });

  // Rel 9: Quantized CPU Failover Worker -> Inference API Controller (degraded return stream)
  // Comp6 top-left (410+930=1340, 145+150=295) -> Controller right (410+395=805, 295)
  await createArrowVector(
    "Arrow: CPU Worker -> Controller (degraded)",
    "M 1340 295 L 805 295 M 813 290 L 805 295 L 813 300",
    "#dc2626",
    true
  );
  await createRelPill(frameId, {
    action: "Fails over batch [Threadpool] (degraded=true)",
    protocol: "[Async Generator Stream]",
    x: 960,
    y: 260,
    width: 250
  });

  // Rel 10: GPU Triton / vLLM Inference Client -> Inference API Controller (token streaming)
  // From Comp5 left (410+930=1340, 145+770=915) -> down and left to Controller bottom (410+215=625, 145+265=410)
  await createArrowVector(
    "Arrow: GPU Client -> Controller (SSE Stream)",
    "M 1340 915 L 750 915 L 750 410 M 745 418 L 750 410 L 755 418",
    "#16a34a",
    true
  );
  await createRelPill(frameId, {
    action: "Streams generated token chunks",
    protocol: "[Async Generator / SSE]",
    x: 880,
    y: 890,
    width: 220
  });

  // Rel 11: Boundary Metrics -> Prometheus & Grafana
  // Boundary right (1760, 320) -> Prometheus left (1820, 320)
  await createArrowVector(
    "Arrow: Metrics -> Prometheus",
    "M 1760 320 L 1820 320 M 1812 315 L 1820 320 L 1812 325",
    "#2563eb"
  );
  await createRelPill(frameId, {
    action: "Scrapes latency & TTFT histograms",
    protocol: "[HTTP GET /metrics (Port 9090)]",
    x: 1680,
    y: 335,
    width: 235
  });
  console.log("7. Đã tạo toàn bộ 11 Arrows & Relationship Pills");

  // 8. Architectural Tactics Verification & Capacity Box (Bottom Left)
  const tacticsBox = await createNode("FRAME", frameId, {
    name: "Architectural Tactics & Capacity Verification Box",
    x: 60,
    y: 1240,
    width: 1280,
    height: 310,
    fill: "#f8fafc",
    stroke: "#cbd5e1",
    strokeWeight: 1.5,
    cornerRadius: 12,
    layoutMode: "VERTICAL",
    paddingTop: 14,
    paddingBottom: 14,
    paddingLeft: 18,
    paddingRight: 18,
    itemSpacing: 10
  });

  const tacTitleRow = await createNode("FRAME", tacticsBox, {
    name: "Tac Title Row",
    layoutMode: "HORIZONTAL",
    primaryAxisAlignItems: "SPACE_BETWEEN",
    counterAxisAlignItems: "CENTER",
    layoutAlign: "STRETCH"
  });
  await createNode("TEXT", tacTitleRow, {
    content: "ARCHITECTURAL TACTICS & CAPACITY VERIFICATION (CMU SEI QUALITY ATTRIBUTES & ADR-0003)",
    fontSize: 13,
    fontFamily: "Inter",
    fontWeight: "Bold",
    fill: "#0f172a"
  });
  await createNode("TEXT", tacTitleRow, {
    content: "Traceability: ASR-PERF-01, ASR-AVAIL-01, TC-01 (1x RTX 4090 24GB)",
    fontSize: 11,
    fontFamily: "Inter",
    fontWeight: "SemiBold",
    fill: "#2563eb"
  });

  const tacCols = await createNode("FRAME", tacticsBox, {
    name: "Tactics Columns",
    layoutMode: "HORIZONTAL",
    itemSpacing: 12,
    layoutAlign: "STRETCH",
    layoutGrow: 1
  });

  // Tactic Col 1
  const col1 = await createNode("FRAME", tacCols, {
    name: "Col 1: Manage Demand",
    fill: "#ffffff",
    stroke: "#e2e8f0",
    strokeWeight: 1,
    cornerRadius: 8,
    padding: 10,
    layoutMode: "VERTICAL",
    layoutGrow: 1,
    itemSpacing: 6
  });
  await createNode("TEXT", col1, { content: "1. MANAGE DEMAND (BATCHING)", fontSize: 11, fontFamily: "Inter", fontWeight: "Bold", fill: "#0369a1" });
  await createNode("TEXT", col1, {
    content: "• Arrival rate λ = 3.33 req/s (100 peak clinicians).\n• Without Batching: μ = 2.50 req/s → ρ = 1.33 (UNSTABLE QUEUE EXPLOSION).\n• Dual-Trigger Batching (B=4, T=50ms): μ = 6.67 req/s → ρ = 0.50 (50% GPU load, stable).\n• Surge Scaling: B=8, T=20ms when Queue > 8.",
    fontSize: 9.5,
    fontFamily: "Inter",
    fontWeight: "Regular",
    fill: "#334155",
    lineHeight: 14
  });

  // Tactic Col 2
  const col2 = await createNode("FRAME", tacCols, {
    name: "Col 2: Manage Resources",
    fill: "#ffffff",
    stroke: "#e2e8f0",
    strokeWeight: 1,
    cornerRadius: 8,
    padding: 10,
    layoutMode: "VERTICAL",
    layoutGrow: 1,
    itemSpacing: 6
  });
  await createNode("TEXT", col2, { content: "2. MANAGE RESOURCES (VRAM)", fontSize: 11, fontFamily: "Inter", fontWeight: "Bold", fill: "#0369a1" });
  await createNode("TEXT", col2, {
    content: "• Bounded Queue: maxsize = 128 (protects GPU from memory exhaustion).\n• 4-bit AWQ Quantization on Llama-3-8B.\n• VRAM Allocation: Model 5.5GB + PagedAttention KV Cache 10.9GB = 16.4GB / 24GB.\n• Zero Out-of-Memory (OOM) under peak load.",
    fontSize: 9.5,
    fontFamily: "Inter",
    fontWeight: "Regular",
    fill: "#334155",
    lineHeight: 14
  });

  // Tactic Col 3
  const col3 = await createNode("FRAME", tacCols, {
    name: "Col 3: Fault Recovery",
    fill: "#ffffff",
    stroke: "#e2e8f0",
    strokeWeight: 1,
    cornerRadius: 8,
    padding: 10,
    layoutMode: "VERTICAL",
    layoutGrow: 1,
    itemSpacing: 6
  });
  await createNode("TEXT", col3, { content: "3. FAULT RECOVERY (BREAKER)", fontSize: 11, fontFamily: "Inter", fontWeight: "Bold", fill: "#b91c1c" });
  await createNode("TEXT", col3, {
    content: "• 3-State FSM: CLOSED → OPEN after 3 consecutive errors or timeout > 2.5s.\n• Automatic failover to CPU INT8 Worker in <= 3.0s (ASR-AVAIL-01 satisfied).\n• 30s Cooldown before HALF-OPEN canary probe (5 test requests).\n• Degraded mode notification flag.",
    fontSize: 9.5,
    fontFamily: "Inter",
    fontWeight: "Regular",
    fill: "#334155",
    lineHeight: 14
  });

  // Tactic Col 4
  const col4 = await createNode("FRAME", tacCols, {
    name: "Col 4: ASR Verification",
    fill: "#ffffff",
    stroke: "#e2e8f0",
    strokeWeight: 1,
    cornerRadius: 8,
    padding: 10,
    layoutMode: "VERTICAL",
    layoutGrow: 1,
    itemSpacing: 6
  });
  await createNode("TEXT", col4, { content: "4. ASR QUALITY VERIFICATION", fontSize: 11, fontFamily: "Inter", fontWeight: "Bold", fill: "#15803d" });
  await createNode("TEXT", col4, {
    content: "• ASR-PERF-01: TTFT Target <= 1.5s.\n• Measured TTFT = 650ms (50ms batch wait + 600ms execution) → 850ms safety margin!\n• ASR-SEC-01: 100% on-premise execution; zero external cloud leakage.\n• TC-02: Air-Gapped hospital intranet isolated.",
    fontSize: 9.5,
    fontFamily: "Inter",
    fontWeight: "Regular",
    fill: "#334155",
    lineHeight: 14
  });
  console.log("8. Đã tạo Architectural Tactics & Capacity Verification Box");

  // 9. Standard C4 Legend at Bottom Right
  const legendBox = await createNode("FRAME", frameId, {
    name: "Standard C4 Legend Box",
    x: 1370,
    y: 1240,
    width: 770,
    height: 310,
    fill: "#ffffff",
    stroke: "#cbd5e1",
    strokeWeight: 1.5,
    cornerRadius: 12,
    layoutMode: "VERTICAL",
    paddingTop: 12,
    paddingBottom: 12,
    paddingLeft: 16,
    paddingRight: 16,
    itemSpacing: 8
  });

  await createNode("TEXT", legendBox, {
    content: "SIMON BROWN'S C4 MODEL SPECIFICATION LEGEND",
    fontSize: 12,
    fontFamily: "Inter",
    fontWeight: "Bold",
    fill: "#0f172a"
  });

  const legendList = await createNode("FRAME", legendBox, {
    name: "Legend Entries",
    layoutMode: "VERTICAL",
    itemSpacing: 6,
    layoutAlign: "STRETCH"
  });

  async function createLegendItem(swatchBg, swatchBorder, isDashed, name, desc) {
    const row = await createNode("FRAME", legendList, {
      name: `Legend: ${name}`,
      layoutMode: "HORIZONTAL",
      counterAxisAlignItems: "CENTER",
      itemSpacing: 10,
      layoutAlign: "STRETCH"
    });

    await createNode("FRAME", row, {
      name: "Swatch",
      width: 26,
      height: 18,
      fill: swatchBg,
      stroke: swatchBorder,
      strokeWeight: 1.5,
      strokeDashPattern: isDashed ? [4, 3] : [],
      cornerRadius: 4
    });

    const textBox = await createNode("FRAME", row, {
      name: "Text Box",
      layoutMode: "HORIZONTAL",
      itemSpacing: 6
    });

    await createNode("TEXT", textBox, {
      content: name + ":",
      fontSize: 10.5,
      fontFamily: "Inter",
      fontWeight: "Bold",
      fill: "#0f172a"
    });

    await createNode("TEXT", textBox, {
      content: desc,
      fontSize: 10,
      fontFamily: "Inter",
      fontWeight: "Regular",
      fill: "#475569"
    });
  }

  await createLegendItem("#438dd5", "#2b6cb0", false, "Container", "Independently deployable runtime service or application (FastAPI, LangGraph).");
  await createLegendItem("#85bbf0", "#438dd5", false, "Component", "Internal structural unit inside container boundary (Controller, Batcher, Limiter).");
  await createLegendItem("#2d3748", "#0f172a", false, "Hardware / External", "Physical compute accelerator (NVIDIA RTX 4090 GPU, 24GB VRAM).");
  await createLegendItem("#f4f8fc", "#438dd5", true, "Container Boundary", "Dashed boundary enclosing internal components of the Serving Gateway container.");
  await createLegendItem("#ffffff", "#2563eb", false, "Relationship", "Unidirectional interaction annotated with intent and communication [protocol].");
  console.log("9. Đã tạo Standard C4 Legend Box");

  console.log("=== HOÀN TẤT TẠO TOÀN BỘ C4 LEVEL 3 COMPONENT DIAGRAM FRAME CHO LAB 5 ===");
  console.log("Frame Node ID:", frameId);

  // 10. Export High-Res PNG & SVG
  console.log("Đang xuất ảnh PNG và SVG...");
  const pngPath = 'LAB5/diagrams/figma_c4_llm_serving.png';
  const svgPath = 'LAB5/diagrams/figma_c4_llm_serving.svg';

  const pngRes = await callFigma("export_image", { id: frameId, format: "png", scale: 1.5 });
  const b64 = pngRes && pngRes.data ? (pngRes.data.base64 || pngRes.data.data) : null;
  if (b64) {
    const buffer = Buffer.from(b64, 'base64');
    fs.writeFileSync(pngPath, buffer);
    console.log(`✓ Đã xuất PNG: ${pngPath} (${(buffer.length / 1024).toFixed(1)} KB)`);
  } else {
    console.error("✗ Lỗi xuất PNG:", pngRes);
  }

  const svgRes = await callFigma("export_svg", { id: frameId });
  if (svgRes && svgRes.data && (svgRes.data.svg || typeof svgRes.data === 'string')) {
    const svgContent = svgRes.data.svg || svgRes.data;
    fs.writeFileSync(svgPath, svgContent, 'utf8');
    console.log(`✓ Đã xuất SVG: ${svgPath} (${(svgContent.length / 1024).toFixed(1)} KB)`);
  } else {
    console.error("✗ Lỗi xuất SVG:", svgRes);
  }

  return frameId;
}

main().catch(err => {
  console.error("FATAL ERROR:", err);
  process.exit(1);
});
