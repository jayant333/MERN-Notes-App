import { Pin, Trash2, Pencil } from "lucide-react";

const NoteCard = ({ note, onPin, onDelete, onEdit }) => {
  return (
    <div className="rounded-xl border p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold">{note.title}</h2>

        <div className="flex gap-3">
          <button
            onClick={() => onEdit(note)}
            title="Edit note"
            className="text-blue-600 hover:text-blue-800"
          >
            <Pencil size={18} />
          </button>

          <button onClick={() => onPin(note)} title="Pin note">
            <Pin size={18} />
          </button>

          <button
            onClick={() => onDelete(note._id)}
            title="Delete note"
            className="text-red-600"
          >
            <Trash2 size={18} />
          </button>
        </div>
      </div>

      <p className="mt-3 whitespace-pre-wrap text-gray-600">{note.content}</p>
    </div>
  );
};

export default NoteCard;
