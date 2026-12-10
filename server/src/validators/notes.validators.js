
import Joi from "joi";

const colors = [
  "default",
  "red",
  "orange",
  "yellow",
  "green",
  "blue",
  "purple",
];

export const createNoteSchema = Joi.object({
  title: Joi.string().trim().min(1).max(150).required(),

  content: Joi.string().trim().min(1).max(20000).required(),

  color: Joi.string().valid(...colors).default("default"),
});

export const updateNoteSchema = Joi.object({
  title: Joi.string().trim().min(1).max(150),

  content: Joi.string().trim().min(1).max(20000),

  isPinned: Joi.boolean(),

  color: Joi.string().valid(...colors),
})
  .min(1)
  .unknown(false);
