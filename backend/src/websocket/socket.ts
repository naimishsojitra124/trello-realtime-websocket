import { Server } from "socket.io";

export const initWebSocket = (server: any) => {
  const io = new Server(server, {
    cors: { origin: "*" }
  });

  io.on("connection", () => {
    console.log("WebSocket client connected");
  });

  return io;
};
