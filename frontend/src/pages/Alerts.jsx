import { AlertTriangle } from "lucide-react";
import SOSList from "../components/SOSList";

export default function Alerts() {
  return (
    <div className="flex-1 p-6 bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="flex items-center gap-2 mb-6">
        <AlertTriangle className="text-red-500 w-8 h-8" />
        <h2 className="text-2xl font-bold text-gray-800">Active Alerts</h2>
      </div>

      {/* Alert List Card */}
      <div className="bg-white rounded-2xl shadow-lg p-5 border border-gray-200">
        <h3 className="text-lg font-semibold text-gray-700 mb-4">
          🚨 SOS Requests in Real-Time
        </h3>
        <div className="border-t border-gray-100 pt-4">
          <SOSList />
        </div>
      </div>
    </div>
  );
}
