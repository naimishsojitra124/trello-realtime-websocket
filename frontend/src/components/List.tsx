import { useState, useRef, useEffect } from "react";
import { TrelloAPI } from "../api/trelloApi";
import CardItem from "./CardItem";
import type { List } from "../types/trelloTypes";
import { HiPlus } from "react-icons/hi";
import { BsThreeDots } from "react-icons/bs";
import { Droppable, Draggable } from "@hello-pangea/dnd";

const ListComponent = ({
  list,
  refresh,
  dragHandleProps,
}: {
  list: List;
  refresh: () => void;
  dragHandleProps?: any;
}) => {
  const [newCard, setNewCard] = useState("");
  const [showAdd, setShowAdd] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [editingTitle, setEditingTitle] = useState(false);
  const [tempTitle, setTempTitle] = useState(list.name);

  const titleInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (editingTitle) {
      titleInputRef.current?.focus();
    }
  }, [editingTitle]);

  // Detect click-outside to close title edit
  useEffect(() => {
    const handler = (e: any) => {
      if (
        editingTitle &&
        titleInputRef.current &&
        !titleInputRef.current.contains(e.target)
      ) {
        saveListTitle();
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [editingTitle]);

  const addTask = async () => {
    if (!newCard.trim()) return;

    try {
      await TrelloAPI.createTask({
        listId: list.id,
        name: newCard,
        desc: "",
      });
      refresh();
    } catch {
      refresh();
    }

    setNewCard("");
    setShowAdd(false);
  };

  const saveListTitle = async () => {
    setEditingTitle(false);

    if (!tempTitle.trim()) {
      setTempTitle(list.name);
      return;
    }

    await TrelloAPI.renameList(list.id, tempTitle);
    refresh();
  };

  const deleteList = async () => {
    await TrelloAPI.deleteList(list.id);
    refresh();
  };

  return (
    <div className="w-72 bg-[#0e1111]/70 text-white p-4 rounded-xl shadow-lg border border-white/10 backdrop-blur-sm relative">
      {/* Header */}
      <div
        className="flex justify-between items-center mb-3"
        {...dragHandleProps}
      >
        {/* Title or Input */}
        {editingTitle ? (
          <input
            ref={titleInputRef}
            value={tempTitle}
            onChange={(e) => setTempTitle(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && saveListTitle()}
            className="bg-[#1c1f1f] p-1 rounded border border-gray-700 text-white w-full"
          />
        ) : (
          <h3
            className="font-semibold cursor-pointer hover:text-gray-300"
            onClick={() => setEditingTitle(true)}
          >
            {list.name}
          </h3>
        )}

        {/* 3 dots */}
        <BsThreeDots
          onClick={() => setMenuOpen((v) => !v)}
          className="text-gray-300 cursor-pointer hover:text-white"
        />
      </div>

      {/* Menu */}
      {menuOpen && (
        <div className="absolute top-10 right-3 bg-[#1c1f1f] border border-gray-700 rounded-lg shadow-lg w-40 z-50">
          <div
            onClick={() => {
              setEditingTitle(true);
              setMenuOpen(false);
            }}
            className="px-4 py-2 hover:bg-[#2a2d2d] cursor-pointer"
          >
            Rename List
          </div>
          <div
            onClick={deleteList}
            className="px-4 py-2 hover:bg-[#2a2d2d] text-red-400 cursor-pointer"
          >
            Delete List
          </div>
        </div>
      )}

      {/* Cards */}
      <Droppable droppableId={list.id} type="CARD">
        {(provided) => (
          <div
            ref={provided.innerRef}
            {...provided.droppableProps}
            className="space-y-3"
          >
            {list.cards.map((card, index) => (
              <Draggable key={card.id} draggableId={card.id} index={index}>
                {(provided) => (
                  <div
                    ref={provided.innerRef}
                    {...provided.draggableProps}
                    {...provided.dragHandleProps}
                    className="w-full"
                  >
                    <CardItem card={card} refresh={refresh} />
                  </div>
                )}
              </Draggable>
            ))}

            {provided.placeholder}
          </div>
        )}
      </Droppable>

      {/* Add Card */}
      <div className="mt-4">
        {!showAdd ? (
          <button
            onClick={() => setShowAdd(true)}
            className="flex items-center gap-2 text-gray-300 hover:text-white"
          >
            <HiPlus />
            <span>Add a card</span>
          </button>
        ) : (
          <>
            <input
              className="w-full bg-[#1c1f1f] text-white p-2 rounded border border-gray-700"
              placeholder="Card title..."
              value={newCard}
              onChange={(e) => setNewCard(e.target.value)}
              autoFocus
            />

            <div className="flex gap-2 mt-2">
              <button
                onClick={addTask}
                className="bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg"
              >
                Add
              </button>

              <button
                onClick={() => {
                  setShowAdd(false);
                  setNewCard("");
                }}
                className="text-gray-400 hover:text-white"
              >
                Cancel
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default ListComponent;
