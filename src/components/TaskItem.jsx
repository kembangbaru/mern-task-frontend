import api from "../api/axios";

function TaskItem({ task, onTaskUpdated, onTaskDeleted }) {
  const handleToggleComplete = async () => {
    try {
      const res = await api.put(`/tasks/${task._id}`, {
        completed: !task.completed,
      });
      onTaskUpdated(res.data);
    } catch (error) {
      console.error("Gagal update task:", error);
    }
  };

  const handleDelete = async () => {
    try {
      await api.delete(`/tasks/${task._id}`);
      onTaskDeleted(task._id);
    } catch (error) {
      console.error("Gagal hapus task:", error);
    }
  };

  return (
    <div className="flex items-start justify-between border border-gray-200 rounded px-4 py-3 mb-2">
      <div className="flex items-start gap-3">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={handleToggleComplete}
          className="mt-1"
        />

        <div>
          <h3
            className={`font-medium ${
              task.completed ? "line-through text-gray-400" : "text-gray-800"
            }`}
          >
            {task.title}
          </h3>

          {task.description && (
            <p className="text-sm text-gray-500">{task.description}</p>
          )}
        </div>
      </div>

      <button
        onClick={handleDelete}
        className="text-red-500 hover:text-red-700 text-sm font-medium"
      >
        Hapus
      </button>
    </div>
  );
}

export default TaskItem;
