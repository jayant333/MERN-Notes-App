import express from "express";

import {
  createNote,
  getAllNotes,
  updateNote,
  deleteNote,
} from "../controllers/notes.controller.js";

import protect from "../middleware/auth.middleware.js";

const router = express.Router();

// All routes require authentication
router.use(protect);

router.route("/").get(getAllNotes).post(createNote);

router.route("/:id").put(updateNote).delete(deleteNote);

export default router;
