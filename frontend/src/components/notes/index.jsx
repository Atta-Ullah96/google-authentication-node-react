import { useEffect, useState } from "react";
import { createNotes, deleteNotes, getNotes } from "../apis/noteApi";
import { useToast } from "../../contextProvider/toast";

export default function Notes() {
  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const { showToast } = useToast();

  const addNote = async () => {
    try {
      const response = await createNotes({ title, content });
      const data = await getNotes();
      setNotes(data);

      showToast({ type: "success", message: response.message });
      setTitle("");
      setContent("");
    } catch (error) {
      showToast({ type: "error", message: error.message });
    }
  };

  useEffect(() => {
    async function getAllNotes() {
      const response = await getNotes();
      setNotes(response);
    }
    getAllNotes();
  }, []);

  const deleteNote = (id) => {
    return async () => {
      try {
        const response = await deleteNotes(id);
        const data = await getNotes();
        setNotes(data);

        showToast({ type: "success", message: response.message });
      } catch (error) {
        showToast({ type: "error", message: error.message });
      }
    };
  };

  return (
    <div className="max-w-3xl mx-auto p-6">
      <h1 className="text-2xl font-bold text-gray-800 mb-4">My Notes</h1>

      {/* Note Input */}
      <div className="bg-white p-4 rounded-2xl shadow-md mb-6">
        <input
          type="text"
          placeholder="Note Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full p-2 mb-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <textarea
          placeholder="Write your note..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
          className="w-full p-2 h-24 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button
          onClick={addNote}
          className="mt-3 cursor-pointer px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
        >
          Add Note
        </button>
      </div>

      {/* Notes List */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {notes.length === 0 ? (
          <p className="text-gray-500">No notes yet. Start writing!</p>
        ) : (
          notes.map((note) => (
            <div
              key={note._id}
              className="bg-yellow-100 p-4 rounded-2xl shadow-md relative"
            >
              <h2 className="font-bold text-lg text-gray-800 mb-2">
                {note.title}
              </h2>
              <p className="text-gray-700">{note.content}</p>
              <button
                onClick={deleteNote(note._id)}
                className="absolute top-2 right-2 text-red-500 hover:text-red-700 cursor-pointer"
              >
                ✕
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
