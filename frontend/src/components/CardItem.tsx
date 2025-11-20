import { useState } from "react";
import { TrelloAPI } from "../api/trelloApi";
import type { Card } from "../types/trelloTypes";
import { BsCircle, BsCheckCircleFill } from "react-icons/bs";
import { HiOutlinePencil, HiOutlineTrash } from "react-icons/hi";
import { motion } from "framer-motion";

const CardItem = ({ card, refresh }: { card: Card; refresh: () => void }) => {
  const [isCompleted, setIsCompleted] = useState(
    card.desc?.includes("__completed__true")
  );

  const [isEditing, setIsEditing] = useState(false);
  const [tempTitle, setTempTitle] = useState(card.name);

  const toggleComplete = async (e: any) => {
    e.stopPropagation();

    const newState = !isCompleted;
    setIsCompleted(newState);

    await TrelloAPI.updateTask(card.id, {
      name: card.name,
      desc: newState ? "__completed__true" : ""
    });

    refresh();
  };

  const saveEdit = async () => {
    setIsEditing(false);

    await TrelloAPI.updateTask(card.id, {
      name: tempTitle,
      desc: isCompleted ? "__completed__true" : ""
    });

    refresh();
  };

  const deleteTask = async (e: any) => {
    e.stopPropagation();
    try {
      await TrelloAPI.deleteTask(card.id);
      refresh();
    } catch (err) {
      console.error("Delete failed:", err);
      refresh();
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.18 }}
      className="bg-[#1c1f1f] p-3 rounded-md shadow border border-gray-700
      hover:bg-[#222525] transition-colors group text-white"
    >
      <div className="relative flex items-start gap-3">

        {/* Checkbox (hover to appear, stays if completed) */}
        <div
          onClick={toggleComplete}
          className={`absolute left-0 top-1 cursor-pointer transition-all ${
            isCompleted ? "opacity-100" : "opacity-0 group-hover:opacity-100"
          }`}
        >
          {isCompleted ? (
            <BsCheckCircleFill className="text-green-400" size={20} />
          ) : (
            <BsCircle className="text-gray-500 hover:text-white" size={20} />
          )}
        </div>

        {/* Inline edit */}
        {isEditing ? (
          <div className="flex flex-col gap-2 flex-1 ml-6">
            <input
              className="bg-[#2a2d2d] text-white p-2 rounded border border-gray-700 focus:outline-none"
              value={tempTitle}
              onChange={(e) => setTempTitle(e.target.value)}
              autoFocus
            />

            <div className="flex gap-2">
              <button
                onClick={saveEdit}
                className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded"
              >
                Save
              </button>

              <button
                onClick={() => {
                  setIsEditing(false);
                  setTempTitle(card.name);
                }}
                className="bg-gray-600 hover:bg-gray-700 text-white px-3 py-1 rounded"
              >
                Cancel
              </button>
            </div>
          </div>
        ) : (
          <span
            className={`flex-1 ml-0 transition-all duration-200 group-hover:ml-6 ${
              isCompleted ? "line-through text-gray-400 ml-6" : ""
            }`}
          >
            {card.name}
          </span>
        )}

        {/* Edit + Delete icons */}
        {!isEditing && (
          <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition">
            <HiOutlinePencil
              onClick={(e) => {
                e.stopPropagation();
                setIsEditing(true);
              }}
              className="text-gray-400 hover:text-white cursor-pointer"
              size={18}
            />

            <HiOutlineTrash
              onClick={deleteTask}
              className="text-red-400 hover:text-red-300 cursor-pointer"
              size={18}
            />
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default CardItem;
