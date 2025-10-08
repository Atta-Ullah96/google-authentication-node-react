import express from "express";

import { Auth } from "../middlewares/auth.js";
import { createNote, deleteNote, getNoteById, getNotes, updateNote } from "../controller/notes.js";


const router = express.Router();

router.post("/", Auth, createNote);
router.get("/", Auth, getNotes);
router.get("/:id", Auth, getNoteById);
router.put("/:id", Auth, updateNote);
router.delete("/:id", Auth, deleteNote);

export default router;
