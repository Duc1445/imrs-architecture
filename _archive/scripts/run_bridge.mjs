import { BridgeServer } from "file:///C:/Users/Admin/AppData/Local/npm-cache/_npx/a33372dfc614511a/node_modules/figma-ui-mcp/server/bridge-server.js";

const bridge = new BridgeServer();
await bridge.start();
console.log(`Bridge server listening on port ${bridge.port}`);

setInterval(() => {}, 60000);
