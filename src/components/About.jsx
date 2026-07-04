import "../styles/About.css";

function About() {
  return (
    <section className="about" id="about">
      <div className="about-container">

        <div className="about-left">
          <h2>Why HabitFlow?</h2>

          <p className="about-intro">
            HabitFlow is more than just a habit tracker. It is designed to help
            people build positive routines, stay consistent, and achieve their
            personal goals through small daily improvements.
          </p>

          <div className="about-points">

            <div className="point">
              <h3>🎯 Build Better Routines</h3>
              <p>
                Create habits that match your lifestyle and stay committed with
                daily tracking.
              </p>
            </div>

            <div className="point">
              <h3>🔥 Stay Motivated</h3>
              <p>
                Build streaks and celebrate consistency to keep yourself
                motivated every single day.
              </p>
            </div>

            <div className="point">
              <h3>📈 Measure Your Growth</h3>
              <p>
                Monitor your progress over time and understand how small actions
                create lasting results.
              </p>
            </div>

          </div>
        </div>

        <div className="about-right">
          <div className="quote-card">
            <h3>Our Mission</h3>

            <p>
              "We believe that great achievements begin with small daily habits.
              HabitFlow helps you stay focused, build consistency, and become the
              best version of yourself."
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}

export default About;