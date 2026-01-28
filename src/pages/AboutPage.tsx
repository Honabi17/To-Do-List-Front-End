import { Link } from "react-router-dom";
import "../css/AboutPage.css";

export default function AboutPage() {
  return (
    <div className="about-container">
      <h1>About This Project!</h1>

      <p>
        This to‑do list application was developed during my React training. The
        objective was to build a clean, functional, and responsive interface
        using <strong>React</strong> and <strong>TypeScript</strong>, while
        exploring essential concepts such as component structure, event
        handling, state management, and data persistence. Throughout this
        project, I focused on writing organized code, creating reusable
        components, and ensuring a smooth user experience. It also served as a
        practical exercise to strengthen my understanding of how React
        applications manage and preserve data across sessions.
      </p>

      <p>
        The app allows users to create, complete and delete tasks, with all data
        being saved automatically in <strong>localStorage</strong>. This ensures
        that tasks remain available even after refreshing the page or closing
        the browser.
      </p>

      <p>
        This project represents an important step in my growth as a developer,
        helping me strengthen my skills in React, TypeScript and UI design.
      </p>

      <p>Thank you for checking out this project!</p>

      <nav className="btn">
        <Link to="/dashboard" className="dashboard">
          Dashboard
        </Link>
        <Link to="/" className="singOut">
          Sign Out
        </Link>
      </nav>
    </div>
  );
}
