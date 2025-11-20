import { useState } from "react";
import { HiPlus } from "react-icons/hi";

const AddListButton = ({ onCreate }: { onCreate: (name: string) => void }) => {
  const [open, setOpen] = useState(false);
  const [listName, setListName] = useState("");

  const create = () => {
    if (!listName.trim()) return;
    onCreate(listName.trim());
    setListName("");
    setOpen(false);
  };

  return (
    <div className="w-72">

      {!open ? (
        <button
          onClick={() => setOpen(true)}
          className="h-[60px] w-72 bg-blue-500/30 hover:bg-blue-500/40 
          text-white rounded-full backdrop-blur-sm transition shadow 
          flex items-center justify-center gap-2"
        >
          <HiPlus size={20} />
          Add another list
        </button>
      ) : (
        <div className="p-4 bg-[#0e1111]/70 rounded-xl shadow border border-white/10 backdrop-blur-sm">
          <input
            className="w-full bg-[#1c1f1f] text-white p-2 rounded border border-gray-700"
            placeholder="Enter list title..."
            value={listName}
            onChange={(e) => setListName(e.target.value)}
            autoFocus
          />

          <div className="flex gap-3 mt-3">
            <button
              onClick={create}
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded"
            >
              Add
            </button>

            <button
              onClick={() => {
                setOpen(false);
                setListName("");
              }}
              className="text-gray-300 hover:text-white"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

    </div>
  );
};

export default AddListButton;
