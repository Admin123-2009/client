import "../styles/Dashboard.css";

function HabitCard({ habit }) {
  return (
    <div className="habit-card">
      <div className="habit-info">
        <input type="checkbox" />
        <span>{habit}</span>
      </div>

      <button className="delete-btn">Delete</button>
    </div>
  );
}

export default HabitCard;