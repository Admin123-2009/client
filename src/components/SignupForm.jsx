import { Link } from "react-router-dom";
import "../styles/SignupForm.css";

function SignupForm() {
  return (
    <div className="signup-form-container">
      <h2>Create Account 🚀</h2>
      <p>Start your journey towards better habits.</p>

      <form>
        <div className="input-group">
          <label>Full Name</label>
          <input type="text" placeholder="Enter your name" />
        </div>

        <div className="input-group">
          <label>Email</label>
          <input type="email" placeholder="Enter your email" />
        </div>

        <div className="input-group">
          <label>Password</label>
          <input type="password" placeholder="Create a password" />
        </div>

        <div className="input-group">
          <label>Confirm Password</label>
          <input type="password" placeholder="Confirm your password" />
        </div>

        <button type="submit">Create Account</button>
      </form>

      <p className="login-link">
        Already have an account? <Link to="/login">Login</Link>
      </p>
    </div>
  );
}

export default SignupForm;