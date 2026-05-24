import { useEffect, useState } from "react";
import axios from "axios";

import Navbar from "../components/Navbar";
import TaskForm from "../components/Taskform";
import TaskCard from "../components/Taskcard";

function Dashboard() {

  const [tasks, setTasks] = useState([]);
  const [editTask, setEditTask] = useState(null);

  const fetchTasks = async () => {

    const res = await axios.get(
      "http://localhost:3000/tasks"
    );

    setTasks(res.data);
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  return (
    <div className="bg-gray-100 min-h-screen">

      <Navbar />

      <div className="max-w-6xl mx-auto p-6">

        <div className="grid md:grid-cols-3 gap-6">

          <div>
            <TaskForm
              fetchTasks={fetchTasks}
              editTask={editTask}
              setEditTask={setEditTask}
            />
          </div>

          <div className="md:col-span-2">

            <h1 className="text-3xl font-bold mb-6">
              Your Tasks
            </h1>

            {
              tasks.map((task) => (
                <TaskCard
                  key={task.id}
                  task={task}
                  fetchTasks={fetchTasks}
                  setEditTask={setEditTask}
                />
              ))
            }

          </div>

        </div>

      </div>

    </div>
  );
}

export default Dashboard;