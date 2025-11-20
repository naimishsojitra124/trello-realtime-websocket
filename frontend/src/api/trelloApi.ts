import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:4000/api",
});

export const TrelloAPI = {
  // Boards
  createBoard: (name: string) => API.post("/boards", { name }),
  getBoardDetails: (boardId: string) => API.get(`/boards/${boardId}`),
  getAllBoards: () => API.get("/boards"),

  //Lists
  createList: (boardId: string, name: string) =>
    API.post("/lists", { boardId, name }),
  getBoardLists: (boardId: string) => API.get(`/boards/${boardId}/lists`),
  renameList: (listId: string, name: string) =>
    API.put(`/lists/${listId}`, { name }),
  deleteList: (listId: string) => API.delete(`/lists/${listId}`),

  // Cards
  getListCards: (listId: string) => API.get(`/lists/${listId}/cards`),
  createTask: (data: { listId: string; name: string; desc: string }) =>
    API.post("/tasks", data),
  updateTask: (cardId: string, data: any) => API.put(`/tasks/${cardId}`, data),
  deleteTask: (cardId: string) => API.delete(`/tasks/${cardId}`),
};
