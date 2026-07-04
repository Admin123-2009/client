import SignupForm from "../components/SignupForm";
import "../styles/Signup.css";
import { useNavigate } from "react-router-dom";
function Signup() {
   const navigate = useNavigate();

  const handleSignup = () => {
    // fake signup
    navigate("/dashboard");
  };

  return (
    <div className="signup-page">
      <div className="signup-left">
        <h1>HabitFlow</h1>

        <h2>Start Your Journey Today.</h2>

        <p>
          Join HabitFlow and take the first step towards building
          consistent habits and achieving your goals.
        </p>
      </div>
      <div>
      <h2>Signup</h2>

      <button onClick={handleSignup}>
        Create Account
      </button>
    </div>
      <div className="signup-right">
        <SignupForm />
      </div>
    </div>
  );
}

export default Signup;






