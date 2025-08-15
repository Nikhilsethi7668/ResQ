import { useNavigate } from "react-router-dom";
import { useState } from "react";

export default function Login() {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    const validUsername = "ishananand";  
    const validPassword = "ishan@123";   
  
    if (username === validUsername && password === validPassword) {
      localStorage.setItem("isLoggedIn", "true");
      navigate("/");
    } else {
      alert("Invalid username or password");
    }
  };
  

  return (
    <div className="flex items-center justify-center h-screen bg-gradient-to-br from-blue-600 via-purple-500 to-pink-500">
      <div className="bg-white p-8 rounded-2xl shadow-xl w-96 flex flex-col items-center">
        
        
        <img
          src="https://cdn-icons-png.flaticon.com/512/4712/4712109.png"
          alt="ResQBot"
          className="w-24 h-24 mb-4"
        />

        {/* Title */}
        <h2 className="text-3xl font-bold text-gray-800 mb-1">🚨 ResQBot</h2>
        <p className="text-gray-500 text-sm mb-6">
          Your AI-powered rescue companion
        </p>

        {/* Username */}
        <input
          type="text"
          placeholder="Enter Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="w-full p-3 border border-gray-300 rounded-lg mb-3 focus:ring-2 focus:ring-blue-400 outline-none"
        />

        {/* Password */}
        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full p-3 border border-gray-300 rounded-lg mb-4 focus:ring-2 focus:ring-blue-400 outline-none"
        />

        {/* Login Button */}
        <button
          onClick={handleLogin}
          className="w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold p-3 rounded-lg transition duration-200"
        >
          Login
        </button>
      </div>
    </div>
  );
}
