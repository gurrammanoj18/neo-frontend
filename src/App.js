import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import LoginPage from "./LoginPage";
import OTPPage from "./OTPPage";
import SuccessPage from "./HomePage"; // ← New

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route path="/verify" element={<OTPPage />} />
        <Route path="/success" element={<SuccessPage />} /> {/* New Route */}
      </Routes>
    </Router>
  );
}

export default App;
