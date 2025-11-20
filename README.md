# Trello Real-Time WebSockets + API Frontend Assignment

A fully functional real-time Trello-integrated application built using **React + TypeScript**, **Node.js + Express**, **Socket.IO**, **Trello REST APIs**, and **Trello Webhooks**. 

This project supports:
- Real-time card/list updates across multiple browser windows
- Board creation + board switching
- Card CRUD (create, update, delete)
- List CRUD (create, rename, delete)
- Drag & Drop Cards
- Full WebSocket + Webhook integration
- Clean & modern UI (Tailwind CSS + Framer Motion)

---

## 📸 Screenshots

### **Board UI**
![Board UI](https://github.com/user-attachments/assets/e2ae09ea-c71c-4dbd-a42d-e3b9089da556)


---

## 🎥 Demo Video
**Watch the demo here:**
👉 https://tr.ee/b1K5zURYxR

---

## 🚀 Project Setup

### Clone Repository
```bash
git clone https://github.com/naimishsojitra124/trello-realtime-websocket.git
cd trello-realtime-websocket
```

---

# ⚙️ Backend Setup

### Install Dependencies
```bash
cd backend
npm install
```

### Create `.env`
Create `backend/.env`:
```env
TRELLO_KEY=your_api_key
TRELLO_TOKEN=your_api_token
WEBHOOK_CALLBACK_URL=<NGROK_URL>/webhook
PORT=4000
```

### Run Backend
```bash
npm run dev
```
Runs at:
```
http://localhost:4000
```

---

# 🎨 Frontend Setup

### Install Dependencies
```bash
cd frontend
npm install
```
### Create `.env`
Create `frontend/.env`:
```env
VITE_DEFAULT_BOARD_ID=
```

### Run Frontend
```bash
npm run dev
```
Frontend runs at:
```
http://localhost:5173
```

---

# 🔑 Trello API Key & Token Setup

### **Get Trello API Key**
Visit:
```
https://trello.com/power-ups/admin
```

### **Generate Token**
Click **"Token" → Authorize**

Copy both values to `.env`.

---


# 🌍 Expose Backend with ngrok (Required for Webhooks)

Run:
```bash
ngrok http 4000
```
Copy public URL:
```
https://your-ngrok-url.ngrok.io
```

---

# 🔗 Register Trello Webhook (MANDATORY)
Run this in your terminal:
```bash
curl -X POST "https://api.trello.com/1/webhooks/" \
  -H "Content-Type: application/json" \
  -d '{
    "key": "<YOUR_TRELLO_KEY>",
    "token": "<YOUR_TRELLO_TOKEN>",
    "description": "Realtime Trello Sync",
    "callbackURL": "<NGROK_URL>/webhook",
    "idModel": "<BOARD_ID>"
  }'
```

If successful, Trello returns a webhook ID.

---

# 🔄 Real-Time Architecture

```
[User Action in Trello]
         │
         ▼
[Trello Webhook → /webhook]
         │
         ▼
[Backend parses event]
         │
         ▼
[Backend emits WebSocket event → trello-event]
         │
         ▼
[Frontend Socket Listener]
         │
         ▼
[Re-fetch board + auto-update UI]
```

This enables instant multi-window synchronization.

---

# 🧪 Postman Collection

Included in:
```
/postman_collection.json
```

Contains required APIs:
- Create Task
- Update Task
- Delete Task
- Create Board

Import it into Postman to test.

---

# 📁 Project Structure
```
backend/
  src/
    config/
    controllers/
    routes/
    services/
    websocket/
  .env
  package.json

frontend/
  src/
    api/
    components/
    websocket/
    types/
  .env
  package.json

postman_collection.json
README.md
```
