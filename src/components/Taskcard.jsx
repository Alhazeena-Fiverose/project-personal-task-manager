import axios from "axios";

function TaskCard({
  task,
  fetchTasks,
  setEditTask,
}) {

  const deleteTask = async (e) => {

    e.preventDefault();

    await axios.delete(
      `http://localhost:3000/tasks/${task.id}`
    );

    fetchTasks();
  };

  const completeTask = async (e) => {

    e.preventDefault();

    await axios.patch(
      `http://localhost:3000/tasks/${task.id}`,
      {
        completed: true,
      }
    );

    fetchTasks();
  };

  const handleEdit = (e) => {

    e.preventDefault();

    setEditTask(task);
  };

  return (

    <div className="bg-white p-6 rounded-2xl shadow-lg mb-5">

      <div className="flex justify-between items-center">

        <h2
          className={`text-2xl font-bold ${
            task.completed
              ? "line-through text-gray-400"
              : ""
          }`}
        >
          {task.title}
        </h2>

        <span className="bg-red-100 text-red-500 px-3 py-1 rounded-full text-sm">
          {task.priority}
        </span>

      </div>

      <p className="text-gray-600 mt-3">
        {task.description}
      </p>

      <p className="text-sm text-gray-500 mt-3">
        Due Date: {task.dueDate}
      </p>

      <div className="flex gap-4 mt-5">

        <button
          type="button"
          onClick={completeTask}
          className="bg-green-500 text-white px-4 py-2 rounded-lg"
        >
          Complete
        </button>

        <button
          type="button"
          onClick={handleEdit}
          className="bg-yellow-500 text-white px-4 py-2 rounded-lg"
        >
          Edit
        </button>

        <button
          type="button"
          onClick={deleteTask}
          className="bg-red-500 text-white px-4 py-2 rounded-lg"
        >
          Delete
        </button>

      </div>

    </div>
  );
}

export default TaskCard;