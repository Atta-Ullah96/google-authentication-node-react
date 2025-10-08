
import { Notes } from "../models/notes.js";

// Create Note
export const createNote = async (req, res) => {

    const { title, content } = req.body;
    const userId = req.user._id; // assuming auth middleware attaches user

    if (!title || !content) {
      return res.status(400).json({ message: "Title and content are required" });
    }

    const note = await Notes.create({ userId, title, content });
    res.status(201).json({message : "notes created successfully" });

  

};

// Get All Notes for User
export const getNotes = async (req, res) => {
  try {
    const userId = req.user._id;
    const notes = await Notes.find({ userId }).sort({ createdAt: -1 });
    res.status(200).json(notes);
  } catch (error) {
    res.status(500).json({ message: "Error fetching notes", error });
  }
};

// Get Single Note
export const getNoteById = async (req, res) => {
  try {
    const note = await Notes.findOne({ _id: req.params.id, userId: req.user._id });
    if (!note) return res.status(404).json({ message: "Note not found" });
    res.status(200).json(note);
  } catch (error) {
    res.status(500).json({ message: "Error fetching note", error });
  }
};

// Update Note
export const updateNote = async (req, res) => {
  try {
    const { title, content } = req.body;

    const note = await Notes.findOneAndUpdate(
      { _id: req.params.id, userId: req.user._id },
      { title, content },
      { new: true }
    );

    if (!note) return res.status(404).json({ message: "Note not found" });
    res.status(200).json(note);
  } catch (error) {
    res.status(500).json({ message: "Error updating note", error });
  }
};

// Delete Note
export const deleteNote = async (req, res) => {
  try {
    const note = await Notes.findOneAndDelete({ _id: req.params.id, userId: req.user._id });
    if (!note) return res.status(404).json({ message: "Note not found" });
    res.status(200).json({ message: "Note deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting note", error });
  }
};
