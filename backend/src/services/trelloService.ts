import axios from "axios";
import { BASE_URL, TRELLO_KEY, TRELLO_TOKEN } from "../config/trello.config";

const authParams = `key=${TRELLO_KEY}&token=${TRELLO_TOKEN}`;

export const TrelloService = {
  createBoard: async (name: string) => {
    const url = `${BASE_URL}/boards?key=${TRELLO_KEY}&token=${TRELLO_TOKEN}`;
    const { data } = await axios.post(url, {
      name,
      defaultLists: true,
    });
    return data;
  },

  getBoard: async (boardId: string) => {
    const url = `${BASE_URL}/boards/${boardId}?key=${TRELLO_KEY}&token=${TRELLO_TOKEN}`;
    const { data } = await axios.get(url);
    return data;
  },

  getAllBoards: async () => {
    const url = `${BASE_URL}/members/me/boards?key=${TRELLO_KEY}&token=${TRELLO_TOKEN}&fields=name,id`;
    const { data } = await axios.get(url);
    return data;
  },

  getBoardLists: async (boardId: string) => {
    const url = `${BASE_URL}/boards/${boardId}/lists?key=${TRELLO_KEY}&token=${TRELLO_TOKEN}`;
    const { data } = await axios.get(url);
    return data;
  },

  createList: async (boardId: string, name: string) => {
    const url = `${BASE_URL}/lists?key=${TRELLO_KEY}&token=${TRELLO_TOKEN}`;
    const { data } = await axios.post(url, {
      name,
      idBoard: boardId,
    });
    return data;
  },

  updateList: async (listId: string, newName: string) => {
    const url = `${BASE_URL}/lists/${listId}?key=${TRELLO_KEY}&token=${TRELLO_TOKEN}`;
    const { data } = await axios.put(url, { name: newName });
    return data;
  },

  deleteList: async (listId: string) => {
    const url = `${BASE_URL}/lists/${listId}/closed?key=${TRELLO_KEY}&token=${TRELLO_TOKEN}`;
    const { data } = await axios.put(url, { value: true });
    return data;
  },

  createCard: async (listId: string, name: string, desc: string) => {
    const url = `${BASE_URL}/cards?${authParams}&idList=${listId}&name=${name}&desc=${desc}`;
    const { data } = await axios.post(url);
    return data;
  },

  getListCards: async (listId: string) => {
    const url = `${BASE_URL}/lists/${listId}/cards?key=${TRELLO_KEY}&token=${TRELLO_TOKEN}`;
    const { data } = await axios.get(url);
    return data;
  },

  updateCard: async (cardId: string, payload: any) => {
    const params = new URLSearchParams({ ...payload }).toString();
    const url = `${BASE_URL}/cards/${cardId}?${authParams}&${params}`;
    const { data } = await axios.put(url);
    return data;
  },

  deleteCard: async (cardId: string) => {
    const url = `${BASE_URL}/cards/${cardId}?key=${TRELLO_KEY}&token=${TRELLO_TOKEN}`;
    const { data } = await axios.delete(url);
    return data;
  },
};
