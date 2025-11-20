import express from "express";
import cors from "cors";
import boardRoutes from "./routes/boardRoutes";
import taskRoutes from "./routes/taskRoutes";
import listRoutes from "./routes/listRoutes";
import { handleTrelloWebhook } from "./services/webhookHandler";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api", boardRoutes);
app.use("/api", taskRoutes);
app.use("/api", listRoutes);

// Trello Webhook Validation
app.head("/webhook", (_, res) => res.sendStatus(200));

// Trello Webhook Handler
app.post("/webhook", (req, res) => {
  handleTrelloWebhook(req);
  res.sendStatus(200);
});

export default app;
