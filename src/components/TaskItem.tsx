import deleteIcon from "../assets/images/delete_24dp_1F1F1F_FILL0_wght400_GRAD0_opsz24.svg";
import "../css/TaskItem.css";

type Task = {
  id: number;
  name: string;
  completed: boolean;
};

type Props = {
  task: Task;
  toogleTask: (id: number) => void;
  deleteTask: (id: number) => void;
};

export default function TaskItem({ task, toogleTask, deleteTask }: Props) {
  return (
    <li className="task-item">
      <span className={`task-text ${task.completed ? "completed" : ""}`}>
        {task.id}.{task.name}
      </span>

      <button
        onClick={() => toogleTask(task.id)}
        className={`toggle-btn ${task.completed ? "done" : "todo"}`}
      >
        {task.completed ? "✔️ Done" : "⏳ To do"}
      </button>

      <button onClick={() => deleteTask(task.id)} className="delete-btn">
        <img src={deleteIcon} alt="Delete" />
      </button>
    </li>
  );
}
