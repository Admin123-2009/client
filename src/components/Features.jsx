import "../styles/Features.css";

function Features() {
  const features = [
    {
      title: "Track Habits",
      description: "Create and manage your daily habits with ease."
    },
    {
      title: "Stay Consistent",
      description: "Build streaks and stay motivated every day."
    },
    {
      title: "Monitor Progress",
      description: "Visualize your progress and achieve your goals."
    }
  ];

  return (
    <section className="features" id="features">
      <h2>Why Choose HabitFlow?</h2>

      <div className="feature-container">
        {features.map((feature, index) => (
          <div className="feature-card" key={index}>
            <h3>{feature.title}</h3>
            <p>{feature.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Features;