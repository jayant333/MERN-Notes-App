import * as noteService from "../services/notes.services.js";
import mongoose from "mongoose";

import {
  createNoteSchema,
  updateNoteSchema,
} from "../validators/notes.validators.js";

// CREATE NOTE
export const createNote = async (req, res, next) => {
  try {
    const { error, value } = createNoteSchema.validate(req.body);

    if (error) {
      const validationError = new Error(error.details[0].message);
      validationError.statusCode = 400;
      throw validationError;
    }

    const note = await noteService.createNote(req.userId, value);

    res.status(201).json({
      success: true,
      message: "Note created successfully",
      note,
    });
  } catch (error) {
    next(error);
  }
};

// GET ALL NOTES
export const getAllNotes = async (req, res, next) => {
  try {
    const result = await noteService.getAllNotes(req.userId, req.query);

    res.status(200).json({
      success: true,
      ...result,
    });
  } catch (error) {
    next(error);
  }
};

// UPDATE NOTE
export const updateNote = async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      const error = new Error("Invalid note ID");
      error.statusCode = 400;
      throw error;
    }

    const { error, value } = updateNoteSchema.validate(req.body);

    if (error) {
      const validationError = new Error(error.details[0].message);
      validationError.statusCode = 400;
      throw validationError;
    }

    const note = await noteService.updateNote(req.userId, req.params.id, value);

    res.status(200).json({
      success: true,
      message: "Note updated successfully",
      note,
    });
  } catch (error) {
    next(error);
  }
};

// DELETE NOTE
export const deleteNote = async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      const error = new Error("Invalid note ID");
      error.statusCode = 400;
      throw error;
    }

    await noteService.deleteNote(req.userId, req.params.id);

    res.status(200).json({
      success: true,
      message: "Note deleted successfully",
    });
  } catch (error) {
    next(error);
  }
};
