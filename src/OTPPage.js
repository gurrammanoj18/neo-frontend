import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function OTPPage() {
  const [otp, setOtp] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleVerify = async () => {
    try {
      const res = await axios.post("http://localhost:5000/api/verify-otp", { otp });
      setMessage(res.data.message);
      navigate("/success"); // ← Redirect on success
    } catch (err) {
      setMessage(err.response?.data?.error || "Error verifying OTP");
    }
  };

  return (
    <div className="login-container">
      <h2>Enter OTP</h2>
      <input className="otp-box"
        type="text"
        value={otp}
        onChange={(e) => setOtp(e.target.value)}
        placeholder="6-digit OTP"
        maxLength={6}
      />
      <br />
      <button className="btn" onClick={handleVerify} style={{ marginTop: 10 }}>
        Verify
      </button>
      <p>{message}</p>
    </div>
  );
}

export default OTPPage;
