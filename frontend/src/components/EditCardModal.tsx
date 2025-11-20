import { useState } from "react";
import { TrelloAPI } from "../api/trelloApi";
import type { Card } from "../types/trelloTypes";

interface Props {
  card: Card;
  onClose: () => void;
  refresh: () => void;
}

const EditCardModal = ({ card, onClose, refresh }: Props) => {
  const [title, setTitle] = useState(card.name);
  const [desc, setDesc] = useState(card.desc || "");

  const update = async () => {
    await TrelloAPI.updateTask(card.id, {
      name: title,
      desc: desc
    });

    refresh();
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded-lg shadow-lg w-96">
        <h2 className="text-xl font-semibold mb-4">Edit Card</h2>

        <label className="block mb-2 text-sm font-medium">Title</label>
        <input
          className="w-full bg-[#1c1f1f] text-white p-2 rounded border border-gray-700"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <label className="block mb-2 text-sm font-medium">Description</label>
        <textarea
          className="w-full bg-[#1c1f1f] text-white p-2 rounded h-24 border border-gray-700"
          value={desc}
          onChange={(e) => setDesc(e.target.value)}
        />

        <div className="flex justify-end mt-5 gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 border rounded hover:bg-gray-100"
          >
            Cancel
          </button>

          <button
            onClick={update}
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
};

export default EditCardModal;
