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
  console.log("=== CẬP NHẬT LEGEND FRAME B PHÂN BIỆT PORT VÀ CONNECTOR ===");

  await callFigma("modify", {
    id: "4:573",
    content: "HÌNH DẠNG & CỔNG (SHAPES & PORTS)"
  });

  await callFigma("modify", {
    id: "4:595",
    content: "ĐẦU NỐI & GIAO THỨC (CONNECTORS)"
  });

  await callFigma("modify", {
    id: "4:592",
    content: "Database & Storage (Cylinder)"
  });

  await callFigma("modify", {
    id: "4:593",
    content: "PostgreSQL 16 (ACID) & MinIO Audio Storage (AES-256 GCM)"
  });

  // Clarify Port vs Connector in the legend
  await callFigma("modify", {
    id: "4:600",
    content: "Đồng bộ (Sync): POST audio, 202 Ack, GET polling status"
  });

  await callFigma("modify", {
    id: "4:605",
    content: "Bất đồng bộ (Async): Publish audio_uploaded & Push task"
  });

  await callFigma("modify", {
    id: "4:615",
    content: "Cách ly lỗi: Chuyển task hỏng sau 3 lần retry sang DLQ"
  });

  console.log("=== HOÀN TẤT CẬP NHẬT LEGEND FRAME B ===");
}

main().catch(console.error);
