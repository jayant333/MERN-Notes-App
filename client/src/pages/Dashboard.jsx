import { useCallback, useEffect, useState } from "react";

import {
  getNotes,
  createNote,
  updateNote,
  deleteNote,
} from "../features/notes/services/notes.api";

import NoteForm from "../features/notes/components/NotesFroms";
import NotesList from "../features/notes/components/NotesList";

export default function Dashboard() {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [editingNote, setEditingNote] = useState(null);

  const fetchNotes = useCallback(async () => {
    try {
      setError("");
      const response = await getNotes();

      setNotes(response.notes);
    } catch (err) {
      setError(err.response?.data?.message || "Unable to load notes");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchNotes();
  }, [fetchNotes]);

  const handleCreateNote = async (noteData) => {
    try {
      const response = await createNote(noteData);

      setNotes((prev) => [response.note, ...prev]);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to create note");
    }
  };

  const handlePinNote = async (note) => {
    try {
      const response = await updateNote(note._id, {
        isPinned: !note.isPinned,
      });

      setNotes((prev) =>
        prev
          .map((item) => (item._id === note._id ? response.note : item))
          .sort(
            (a, b) =>
              Number(b.isPinned) - Number(a.isPinned) ||
              new Date(b.createdAt) - new Date(a.createdAt),
          ),
      );
    } catch (err) {
      setError(err.response?.data?.message || "Failed to update note");
    }
  };

  const handleDeleteNote = async (id) => {
    try {
      await deleteNote(id);

      setNotes((prev) => prev.filter((note) => note._id !== id));
    } catch (err) {
      setError(err.response?.data?.message || "Failed to delete note");
    }
  };

  const handleUpdateNote = async (id, noteData) => {
    try {
      await updateNote(id, noteData);

      setEditingNote(null);

      // Reload notes from backend
      await fetchNotes();
    } catch (error) {
      console.error("Failed to update note:", error);
    }
  };

  if (loading) return <p>Loading notes...</p>;

  return (
    <div className="mx-auto max-w-6xl">
      <h1 className="mb-2 text-3xl font-bold">My Notes</h1>

      <p className="mb-8 text-gray-500">Capture and organize your thoughts.</p>

      {error && (
        <p role="alert" className="mb-4 text-red-500">
          {error}
        </p>
      )}

      <NoteForm
        onCreate={handleCreateNote}
        onUpdate={handleUpdateNote}
        editingNote={editingNote}
        onCancelEdit={() => setEditingNote(null)}
      />

      <NotesList
        notes={notes}
        onPin={handlePinNote}
        onDelete={handleDeleteNote}
        onEdit={setEditingNote}
      />

    
    </div>
  );
}
