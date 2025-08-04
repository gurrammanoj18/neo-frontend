import axios from "axios";
import { useNavigate } from "react-router-dom";
import './loginPage.css';

function LoginPage() {
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      await axios.post("http://localhost:5000/api/generate-otp");
      navigate("/verify");
    } catch (err) {
      console.error("Error generating OTP", err);
    }
  };

  return (
    <div className="login-container">
      <h2>Login</h2>
      <button className="btn" onClick={handleLogin}>Login with OTP</button>
    </div>
  );
}

export default LoginPage;
