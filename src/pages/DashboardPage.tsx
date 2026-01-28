import { useState, useEffect } from "react";
import Header from "../components/Header";
import TaskItem from "../components/TaskItem";
import { Link } from "react-router-dom";
import "../css/DashboardPage.css";

type Task = {
  id: number;
  name: string;
  completed: boolean;
};

export default function DashboardPage() {
  const [task, setTask] = useState({ name: "" });
  const [tasks, setTasks] = useState<Task[]>([]);
  const [counter, setCounter] = useState(1);
  const [loaded, setLoaded] = useState(false);

  function handleChange(event: React.ChangeEvent<HTMLInputElement>) {
    setTask((prev) => ({
      ...prev,
      [event.target.name]: event.target.value,
    }));
  }

  function createTask(name: string) {
    const newTask: Task = {
      id: counter,
      completed: false,
      name,
    };

    setTasks((prev) => [...prev, newTask]);
    setCounter((prev) => prev + 1);
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    if (task.name.trim().length === 0) {
      return;
    }

    createTask(task.name);
    setTask({ name: "" });
  }

  function toogleTask(id: number) {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task,
      ),
    );
  }

  const deleteTask = (id: number) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  };

  useEffect(() => {
    const saved = localStorage.getItem("my_tasks");
    if (saved) {
      setTasks(JSON.parse(saved) as Task[]);
    }
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (!loaded) {
      return;
    }
    localStorage.setItem("my_tasks", JSON.stringify(tasks));
  }, [tasks, loaded]);

  return (
    <div>
      <Header />
      <p className="p1"> What are your tasks for today?</p>
      <form onSubmit={handleSubmit}>
        <div className="form">
          <input
            type="text"
            name="name"
            value={task.name}
            placeholder="Write your task ..."
            onChange={handleChange}
          />

          <button type="submit">Add</button>
        </div>
      </form>

      <ul>
        {tasks.map((task) => (
          <TaskItem
            key={task.id}
            task={task}
            toogleTask={toogleTask}
            deleteTask={deleteTask}
          />
        ))}
      </ul>

      <nav className="btn">
        <Link to="/aboutPage" className="about">
          About
        </Link>
        <Link to="/" className="singOut">
          Sign Out
        </Link>
      </nav>
    </div>
  );
}
