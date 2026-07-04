
import { useNavigate } from "react-router-dom";
import LoginForm from "../components/LoginForm";
import "../styles/Login.css";

function Login() {

  const navigate = useNavigate();

  const handleLogin = () => {
    // fake login (no backend yet)
    navigate("/dashboard");
  };

  return (
    <div className="login-page">
      <div className="login-left">
        <h1>HabitFlow</h1>

        <h2>Build Better Habits.</h2>

        <p>
          Stay consistent, track your progress,
          and achieve your goals one habit at a time.
        </p>
      </div>
     <div>
      <h2>Login</h2>

      <button onClick={handleLogin}>
        Login
      </button>
    </div>
      <div className="login-right">
        <LoginForm />
      </div>
    </div>
  );
}

export default Login;








