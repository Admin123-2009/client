import { Link } from "react-router-dom";
import "../styles/LoginForm.css";

function LoginForm() {
  return (
    <div className="login-form-container">
      <h2>Welcome Back 👋</h2>
      <p>Sign in to continue your habit journey.</p>

      <form>
        <div className="input-group">
          <label>Email</label>
          <input type="email" placeholder="Enter your email" />
        </div>

        <div className="input-group">
          <label>Password</label>
          <input type="password" placeholder="Enter your password" />
        </div>

        <div className="remember-row">
          <label>
            <input type="checkbox" />
            Remember me
          </label>

          <a href="#">Forgot Password?</a>
        </div>

        <button type="submit">Login</button>
      </form>

      <p className="signup-link">
        Don't have an account? <Link to="/signup">Sign Up</Link>
      </p>
    </div>
  );
}

export default LoginForm;