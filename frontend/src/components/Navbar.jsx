import { FaSearch, FaCog } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    
    localStorage.removeItem("authToken");

    // Redirect to login page
    navigate("/login");
  };

  return (
    <div className="flex justify-between items-center bg-gray-900 text-white px-4 py-2">
      <h1 className="text-lg font-bold">🚨 ResQBot</h1>

      <div className="flex gap-4 items-center">
        <FaSearch className="cursor-pointer" />
        <FaCog className="cursor-pointer" />

        {/* Logout Button */}
        <button
          onClick={handleLogout}
          className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded"
        >
          Logout
        </button>
      </div>
    </div>
  );
}
