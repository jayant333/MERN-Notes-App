import { useEffect, useState } from "react";

const NoteForm = ({ onCreate, onUpdate, editingNote, onCancelEdit }) => {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [color, setColor] = useState("default");

  useEffect(() => {
    if (editingNote) {
      setTitle(editingNote.title);
      setContent(editingNote.content);
      setColor(editingNote.color || "default");
    } else {
      setTitle("");
      setContent("");
      setColor("default");
    }
  }, [editingNote]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const noteData = { title, content, color };

    if (editingNote) {
      await onUpdate(editingNote._id, noteData);
    } else {
      await onCreate(noteData);
    }

    setTitle("");
    setContent("");
    setColor("default");
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <input
        type="text"
        placeholder="Note title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
        maxLength={150}
        className="w-full rounded-lg border p-3"
      />

      <textarea
        placeholder="Write your note..."
        value={content}
        onChange={(e) => setContent(e.target.value)}
        required
        maxLength={20000}
        rows={5}
        className="w-full rounded-lg border p-3"
      />

      <select
        value={color}
        onChange={(e) => setColor(e.target.value)}
        className="rounded-lg border p-2"
      >
        {["default", "red", "orange", "yellow", "green", "blue", "purple"].map(
          (item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ),
        )}
      </select>

      <div className="flex gap-2">
        <button
          type="submit"
          className="rounded-lg bg-blue-600 px-4 py-2 text-white"
        >
          {editingNote ? "Update Note" : "Create Note"}
        </button>

        {editingNote && (
          <button
            type="button"
            onClick={onCancelEdit}
            className="rounded-lg border px-4 py-2"
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
};

export default NoteForm;
