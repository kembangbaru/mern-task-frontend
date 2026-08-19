import { useState, useEffect } from "react";
import api from "../api/axios";
import TaskItem from "./TaskItem";
import TaskForm from "./TaskForm";

function TaskList() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const res = await api.get("/tasks");
        setTasks(res.data);
      } catch (error) {
        console.error("Gagal ambil task:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchTasks();
  }, []);

  const handleTaskCreated = (newTask) => {
    setTasks([newTask, ...tasks]);
  };

  const handleTaskUpdated = (updatedTask) => {
    setTasks(
      tasks.map((task) => (task._id === updatedTask._id ? updatedTask : task)),
    );
  };

  const handleTaskDeleted = (deletedId) => {
    setTasks(tasks.filter((task) => task._id !== deletedId));
  };

  if (loading) {
    return <p className="text-gray-500">Memuat task...</p>;
  }

  return (
    <div className="max-w-md mx-auto mt-10">
      <h1 className="text-2xl font-bold mb-4">My Tasks</h1>

      <TaskForm onTaskCreated={handleTaskCreated} />

      {tasks.length === 0 ? (
        <p className="text-gray-400 text-center">Belum ada task.</p>
      ) : (
        tasks.map((task) => (
          <TaskItem
            key={task._id}
            task={task}
            onTaskUpdated={handleTaskUpdated}
            onTaskDeleted={handleTaskDeleted}
          />
        ))
      )}
    </div>
  );
}

export default TaskList;
