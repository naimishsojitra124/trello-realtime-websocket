import { Server } from "socket.io";

let io: Server | null = null;

export const registerSocketInstance = (socketInstance: Server) => {
  io = socketInstance;
};

export const handleTrelloWebhook = (req: any) => {
  if (!io) {
    console.error("WebSocket instance not registered");
    return;
  }

  const action = req.body?.action;

  // Trello sends HEAD requests for validation
  if (req.method === "HEAD") {
    return;
  }

  console.log("Webhook event received:", action?.type);

  // Broadcast event to all connected websocket clients
  io.emit("trello-event", action);
};
