import { FaMapMarkedAlt, FaList, FaChartBar, FaCog } from "react-icons/fa";
import { Link } from "react-router-dom";

export default function Sidebar() {
  return (
    <div className="bg-gray-800 text-white w-48 h-screen p-4 space-y-2">
      <Link
        to="/"
        className="flex items-center gap-2 p-2 rounded-lg hover:bg-gray-700 transition duration-200"
      >
        <FaMapMarkedAlt /> Map
      </Link>

      <Link
        to="/alerts"
        className="flex items-center gap-2 p-2 rounded-lg hover:bg-gray-700 transition duration-200"
      >
        <FaList /> Alerts
      </Link>

      <Link
        to="/analytics"
        className="flex items-center gap-2 p-2 rounded-lg hover:bg-gray-700 transition duration-200"
      >
        <FaChartBar /> Analytics
      </Link>

      <Link
        to="/settings"
        className="flex items-center gap-2 p-2 rounded-lg hover:bg-gray-700 transition duration-200"
      >
        <FaCog /> Settings
      </Link>
    </div>
  );
}
