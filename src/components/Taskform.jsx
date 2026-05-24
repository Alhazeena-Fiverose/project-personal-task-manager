import { useEffect, useState } from "react";
import axios from "axios";

function TaskForm({
  fetchTasks,
  editTask,
  setEditTask,
}) {

  const [task, setTask] = useState({
    title: "",
    description: "",
    dueDate: "",
    priority: "High",
    completed: false,
  });

  useEffect(() => {

    if (editTask) {
      setTask(editTask);
    }

  }, [editTask]);

  const handleChange = (e) => {

    setTask({
      ...task,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async () => {

    if (
      !task.title ||
      !task.description ||
      !task.dueDate
    ) {
      alert("Please fill all fields");
      return;
    }

    if (editTask) {

      await axios.put(
        `http://localhost:3000/tasks/${editTask.id}`,
        task
      );

      alert("Task Updated");

      setEditTask(null);

    } else {

      await axios.post(
        "http://localhost:3000/tasks",
        task
      );

      alert("Task Added");
    }

    fetchTasks();

    setTask({
      title: "",
      description: "",
      dueDate: "",
      priority: "High",
      completed: false,
    });
  };

  return (

    <div className="bg-white p-6 rounded-2xl shadow-lg">

      <h2 className="text-2xl font-bold mb-5">

        {editTask
          ? "Edit Task"
          : "Add New Task"}

      </h2>

      <div className="flex flex-col gap-4">

        <input
          type="text"
          name="title"
          value={task.title}
          onChange={handleChange}
          placeholder="Task Title"
          className="border p-3 rounded-lg"
        />

        <textarea
          name="description"
          value={task.description}
          onChange={handleChange}
          placeholder="Task Description"
          className="border p-3 rounded-lg"
        ></textarea>

        <input
          type="date"
          name="dueDate"
          value={task.dueDate}
          onChange={handleChange}
          className="border p-3 rounded-lg"
        />

        <select
          name="priority"
          value={task.priority}
          onChange={handleChange}
          className="border p-3 rounded-lg"
        >
          <option>High</option>
          <option>Medium</option>
          <option>Low</option>
        </select>

        <button
          type="button"
          onClick={handleSubmit}
          className="bg-blue-500 text-white p-3 rounded-lg"
        >

          {editTask
            ? "Update Task"
            : "Add Task"}

        </button>

      </div>

    </div>
  );
}

export default TaskForm;