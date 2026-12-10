import mongoose from "mongoose";

const noteSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Note title is required"],
      trim: true,
      maxlength: [150, "Title cannot exceed 150 characters"],
    },

    content: {
      type: String,
      required: [true, "Note content is required"],
      trim: true,
      maxlength: [20000, "Content cannot exceed 20000 characters"],
    },

    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      immutable: true,
    },

    isPinned: {
      type: Boolean,
      default: false,
    },

    color: {
      type: String,
      enum: ["default", "red", "orange", "yellow", "green", "blue", "purple"],
      default: "default",
    },
  },
  {
    timestamps: true,
  },
);

// Efficient user-specific queries and sorting
noteSchema.index({
  userId: 1,
  isPinned: -1,
  createdAt: -1,
});

const Note = mongoose.model("Note", noteSchema);

export default Note;
