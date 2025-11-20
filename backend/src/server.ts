import http from "http";
import app from "./app";
import { initWebSocket } from "./websocket/socket";
import { registerSocketInstance } from "./services/webhookHandler";

const PORT = process.env.PORT || 4000;

const server = http.createServer(app);
const io = initWebSocket(server);
registerSocketInstance(io);

server.listen(PORT, () => {
  console.log(`Backend running on port ${PORT}`);
});
