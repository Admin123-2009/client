import "../styles/Hero.css";

function Hero() {
  return (
    <section className="hero">

      <div className="hero-container">

        {/* LEFT SIDE */}
        <div className="hero-text">
          <h1>
            Build Better Habits,<br />One Day at a Time
          </h1>

          <p>
            Track your daily routines, stay consistent, and improve your life step by step with a simple habit tracker.
          </p>

          <div className="hero-buttons">
            <button className="primary-btn">Get Started</button>
            <button className="secondary-btn">Learn More</button>
          </div>
        </div>

        {/* RIGHT SIDE IMAGE */}
        <div className="hero-image">
          <img src="https://play-lh.googleusercontent.com/oK_HExz3Fbwi5xeDpP4NmLVsnTpYiD9srl-_audNE3Oj03gUWewGBVddUsE-Ee8UXS5jgKzU02HtJloJrt-JKA=w240-h480-rw" alt="dashboard preview" />
        </div>

      </div>

      {/* STATS SECTION (BELOW EVERYTHING) */}
      <div className="stats">
        <div>
          <h3>10K+</h3>
          <p>Active Users</p>
        </div>

        <div>
          <h3>5K+</h3>
          <p>Habits Tracked</p>
        </div>

        <div>
          <h3>95%</h3>
          <p>Consistency</p>
        </div>
      </div>

    </section>
  );
}

export default Hero;