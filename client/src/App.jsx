import api from "./api/axios";
import { useState } from "react";


function App() {
  const [message, setMessage] = useState("");

  const testConnection = async () => {
    try {
      const res = await api.get("/");
      setMessage(res.data.message);
    } catch (err) {
      console.error("Connection failed:", err);
      setMessage("❌ Server connection failed");
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>🚀 BlogApp Client Running</h1>
      <p>Click below to test connection with backend server.</p>
      <button
        onClick={testConnection}
        style={{
          backgroundColor: "#007bff",
          color: "white",
          padding: "10px 20px",
          border: "none",
          borderRadius: "8px",
          cursor: "pointer",
        }}
      >
        Test Server Connection
      </button>

      <p style={{ marginTop: "20px", fontSize: "18px" }}>{message}</p>
    </div>
  );
}

export default App;

