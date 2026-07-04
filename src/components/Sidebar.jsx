import { Link } from "react-router-dom";
import "../styles/Dashboard.css";

function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <h2>HabitFlow</h2>
      </div>

      <nav className="sidebar-menu">
        <Link to="/dashboard">🏠 Dashboard</Link>
        <Link to="#">📋 My Habits</Link>
        <Link to="#">📊 Progress</Link>
        <Link to="#">⚙️ Settings</Link>
      </nav>

      <button className="logout-btn">Logout</button>
    </aside>
  );
}

export default Sidebar;