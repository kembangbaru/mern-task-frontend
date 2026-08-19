import { useState } from "react";
import api from "../api/axios";

function TaskForm({ onTaskCreated }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title.trim()) return;

    try {
      const res = await api.post("/tasks", { title, description });
      onTaskCreated(res.data);

      setTitle("");
      setDescription("");
    } catch (error) {
      console.error("Gagal membuat task:", error);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3 mb-6">
      <input
        type="text"
        placeholder="Judul task..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
      />

      <textarea
        placeholder="Deskripsi (opsional)..."
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        className="border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
      />

      <button
        type="submit"
        className="bg-blue-600 text-white font-medium rounded px-4 py-2 hover:bg-blue-700 transition"
      >
        Tambah Task
      </button>
    </form>
  );
}

export default TaskForm;
