import api from "../../../services/api";

// Get all notes
export const getNotes = async (params = {}) => {
  const { data } = await api.get("/notes", { params });
  return data;
};

// Create note
export const createNote = async (noteData) => {
  const { data } = await api.post("/notes", noteData);
  return data;
};

// Update note
export const updateNote = async (id, noteData) => {
  const { data } = await api.put(`/notes/${id}`, noteData);
  return data;
};

// Delete note
export const deleteNote = async (id) => {
  const { data } = await api.delete(`/notes/${id}`);
  return data;
};
