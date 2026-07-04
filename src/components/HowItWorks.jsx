import "../styles/HowItWorks.css";

function HowItWorks() {
  return (
    <section className="how">

      <h2>How HabitFlow Works</h2>
      <p className="how-subtitle">
        Start building better habits in just 3 simple steps
      </p>

      <div className="how-container">

        <div className="how-card">
          <span>1</span>
          <h3>Create Habits</h3>
          <p>Add daily habits you want to build or improve.</p>
        </div>

        <div className="how-card">
          <span>2</span>
          <h3>Track Daily</h3>
          <p>Mark your progress every day with one click.</p>
        </div>

        <div className="how-card">
          <span>3</span>
          <h3>Build Streaks</h3>
          <p>Stay consistent and grow your habit streaks.</p>
        </div>

      </div>

    </section>
  );
}

export default HowItWorks;