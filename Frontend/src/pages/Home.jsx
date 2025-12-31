import React, { useState, useEffect, useCallback } from "react";
import Header from "../components/Header";
import { getTasks, addTask, updateTask, deleteTask } from "../api";
import { useNavigate } from "react-router-dom";
import { getToken } from "../utils/auth";

const Home = () => {
  const [tasks, setTasks] = useState([]);
  const [newTaskTitle, setNewTaskTitle] = useState("");
  const [newTaskDescription, setNewTaskDescription] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editingTitle, setEditingTitle] = useState("");
  const [editingDescription, setEditingDescription] = useState("");
  const navigate = useNavigate();

  const loadTasks = useCallback(async () => {
    const data = await getTasks();
    setTasks(Array.isArray(data) ? data : []);
  }, []);

  useEffect(() => {
    if (!getToken()) {
      navigate("/signin");
      return;
    }
    loadTasks();
  }, [navigate, loadTasks]);

  const handleAdd = async (e) => {
    e.preventDefault();
    if (newTaskTitle.trim()) {
      const res = await addTask(newTaskTitle, newTaskDescription);
      if (res.title) {
        setNewTaskTitle("");
        setNewTaskDescription("");
        loadTasks();
      } else {
        alert(res.msg || "Failed to add task");
      }
    }
  };

  const handleEdit = (id, title, description) => {
    setEditingId(id);
    setEditingTitle(title);
    setEditingDescription(description || "");
  };

  const handleUpdate = async (id) => {
    const task = tasks.find((t) => t._id === id);
    const res = await updateTask(
      id,
      editingTitle,
      editingDescription,
      task?.completed || false
    );
    if (res.title) {
      setEditingId(null);
      setEditingTitle("");
      setEditingDescription("");
      loadTasks();
    } else {
      alert(res.msg || "Failed to update task");
    }
  };

  const handleToggleComplete = async (id, completed) => {
    const task = tasks.find((t) => t._id === id);
    if (task) {
      await updateTask(id, task.title, task.description || "", !completed);
      loadTasks();
    }
  };

  const handleDelete = async (id) => {
    const res = await deleteTask(id);
    if (res.msg === "Task deleted") {
      loadTasks();
    } else {
      alert(res.msg || "Failed to delete task");
    }
  };

  return (
    <div className="bg-gray-50 min-h-screen">
      <Header />
      <div className="flex flex-col items-center pt-10 pb-10">
        <div className="bg-white p-6 rounded shadow-md w-full max-w-2xl">
          <h1 className="text-2xl font-bold mb-4">Task Management</h1>
          <form onSubmit={handleAdd} className="mb-6 border-b pb-4">
            <div className="mb-3">
              <input
                value={newTaskTitle}
                onChange={(e) => setNewTaskTitle(e.target.value)}
                className="w-full px-3 py-2 border rounded-md"
                placeholder="Task title"
                required
              />
            </div>
            <div className="mb-3">
              <textarea
                value={newTaskDescription}
                onChange={(e) => setNewTaskDescription(e.target.value)}
                className="w-full px-3 py-2 border rounded-md"
                placeholder="Task description (optional)"
                rows="2"
              />
            </div>
            <button className="bg-black text-white px-4 py-2 rounded-lg hover:bg-gray-600 hover:shadow-md">
              Add Task
            </button>
          </form>
          <ul className="space-y-3">
            {tasks.length === 0 ? (
              <li className="text-gray-500 text-center py-4">
                No tasks yet. Add one above!
              </li>
            ) : (
              tasks.map((task) => (
                <li
                  key={task._id}
                  className={`border rounded p-4 ${
                    task.completed ? "bg-gray-100 opacity-75" : "bg-white"
                  }`}
                >
                  {editingId === task._id ? (
                    <div className="space-y-2">
                      <input
                        value={editingTitle}
                        onChange={(e) => setEditingTitle(e.target.value)}
                        className="w-full px-2 py-1 border rounded"
                        autoFocus
                      />
                      <textarea
                        value={editingDescription}
                        onChange={(e) => setEditingDescription(e.target.value)}
                        className="w-full px-2 py-1 border rounded"
                        rows="2"
                      />
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleUpdate(task._id)}
                          className="px-3 py-1 bg-green-500 text-white rounded hover:bg-green-600"
                        >
                          Save
                        </button>
                        <button
                          onClick={() => {
                            setEditingId(null);
                            setEditingTitle("");
                            setEditingDescription("");
                          }}
                          className="px-3 py-1 bg-gray-300 rounded"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="flex items-start gap-3">
                      <input
                        type="checkbox"
                        checked={task.completed || false}
                        onChange={() =>
                          handleToggleComplete(task._id, task.completed)
                        }
                        className="mt-1"
                      />
                      <div className="flex-grow">
                        <h3
                          className={`font-semibold ${
                            task.completed ? "line-through text-gray-500" : ""
                          }`}
                        >
                          {task.title}
                        </h3>
                        {task.description && (
                          <p
                            className={`text-sm text-gray-600 mt-1 ${
                              task.completed ? "line-through" : ""
                            }`}
                          >
                            {task.description}
                          </p>
                        )}
                      </div>
                      <div className="flex gap-2">
                        <button
                          onClick={() =>
                            handleEdit(task._id, task.title, task.description)
                          }
                          className="px-3 py-1 bg-yellow-400 rounded-lg text-sm"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDelete(task._id)}
                          className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600 text-sm"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  )}
                </li>
              ))
            )}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Home;
