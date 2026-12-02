import http from 'http';
import fs from 'fs';
import path from 'path';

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

const targets = [
  {
    nodeId: '60:1047',
    name: 'Lab 4 (RAG Ingestion & Query)',
    pngPath: 'LAB4/diagrams/figma_c4_rag_pipeline.png',
    svgPath: 'LAB4/diagrams/figma_c4_rag_pipeline.svg'
  },
  {
    nodeId: '60:522',
    name: 'Lab 5 (LLM Serving Gateway & Batching)',
    pngPath: 'LAB5/diagrams/figma_c4_llm_serving.png',
    svgPath: 'LAB5/diagrams/figma_c4_llm_serving.svg'
  },
  {
    nodeId: '60:1605',
    name: 'Lab 6 (CAAN Multi-Agent Hardened Architecture)',
    pngPath: 'LAB6/diagrams/figma_c4_multiagent_hardened.png',
    svgPath: 'LAB6/diagrams/figma_c4_multiagent_hardened.svg'
  }
];

async function main() {
  console.log("=== BẮT ĐẦU XUẤT ẢNH HIGH-RES TỪ FIGMA CANVAS ===");

  for (const t of targets) {
    console.log(`Đang xuất ảnh cho: ${t.name} (Node ID: ${t.nodeId})...`);

    // 1. Export PNG (scale 1.5 for crisp 3K resolution)
    const pngRes = await callFigma("export_image", { id: t.nodeId, format: "png", scale: 1.5 });
    const b64 = pngRes && pngRes.data ? (pngRes.data.base64 || pngRes.data.data) : null;
    if (b64) {
      const buffer = Buffer.from(b64, 'base64');
      fs.writeFileSync(t.pngPath, buffer);
      console.log(`✓ Đã lưu PNG: ${t.pngPath} (${(buffer.length / 1024).toFixed(1)} KB)`);
    } else {
      console.error(`✗ Lỗi xuất PNG cho ${t.name}:`, pngRes);
    }

    // 2. Export SVG (vector quality)
    let svgRes = await callFigma("export_image", { id: t.nodeId, format: "svg" });
    if (svgRes && svgRes.data && svgRes.data.base64) {
      const svgBuf = Buffer.from(svgRes.data.base64, 'base64');
      fs.writeFileSync(t.svgPath, svgBuf);
      console.log(`✓ Đã lưu SVG: ${t.svgPath} (${(svgBuf.length / 1024).toFixed(1)} KB)`);
    } else {
      svgRes = await callFigma("export_svg", { id: t.nodeId });
      if (svgRes && svgRes.data && (svgRes.data.svg || typeof svgRes.data === 'string')) {
        const svgContent = svgRes.data.svg || svgRes.data;
        fs.writeFileSync(t.svgPath, svgContent, 'utf8');
        console.log(`✓ Đã lưu SVG: ${t.svgPath}`);
      } else {
        console.error(`✗ Lỗi xuất SVG cho ${t.name}:`, svgRes);
      }
    }
  }

  console.log("=== HOÀN TẤT XUẤT ẢNH FIGMA CHO TOÀN BỘ LAB 4, 5, 6 ===");
}

main().catch(console.error);
