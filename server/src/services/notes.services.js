import Note from "../models/notes.model.js";

// Helper for consistent HTTP errors
const createError = (message, statusCode) => {
  const error = new Error(message);
  error.statusCode = statusCode;
  return error;
};

// CREATE NOTE
export const createNote = async (userId, noteData) => {
  const note = await Note.create({
    ...noteData,
    userId,
  });

  return note;
};

// GET ALL USER NOTES
export const getAllNotes = async (userId, query = {}) => {
  const page = Math.max(1, Number(query.page) || 1);
  const limit = Math.min(100, Math.max(1, Number(query.limit) || 20));

  const skip = (page - 1) * limit;

  const filter = { userId };

  const [notes, total] = await Promise.all([
    Note.find(filter)
      .sort({ isPinned: -1, createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .lean(),

    Note.countDocuments(filter),
  ]);

  return {
    notes,
    pagination: {
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    },
  };
};

// UPDATE NOTE
export const updateNote = async (userId, noteId, updateData) => {
  const note = await Note.findOneAndUpdate(
    {
      _id: noteId,
      userId,
    },
    {
      $set: updateData,
    },
    {
      new: true,
      runValidators: true,
    },
  );

  if (!note) {
    throw createError("Note not found", 404);
  }

  return note;
};

// DELETE NOTE
export const deleteNote = async (userId, noteId) => {
  const note = await Note.findOneAndDelete({
    _id: noteId,
    userId,
  });

  if (!note) {
    throw createError("Note not found", 404);
  }

  return note;
};
