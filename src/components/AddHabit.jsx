import "../styles/Dashboard.css";

function AddHabit() {
  return (
    <div className="add-habit-section">
      <input
        type="text"
        placeholder="Enter a new habit..."
      />

      <button>Add Habit</button>
    </div>
  );
}

export default AddHabit;