import { motion } from "framer-motion";
import MapView from "../components/MapView";
import SOSList from "../components/SOSList";
import { Bell, Map, List, Users, ShieldAlert, CheckCircle, Search } from "lucide-react";

export default function Dashboard() {
  return (
    <div className="w-full flex flex-col h-full bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 text-gray-900 dark:text-white">
      {/* Top Bar */}
      <div className="flex items-center justify-between p-4 border-b dark:border-gray-700 bg-white dark:bg-gray-800 shadow-md">
        <h1 className="text-2xl font-bold flex items-center gap-2">
          <Map className="w-6 h-6 text-blue-500" /> Dashboard
        </h1>
        <div className="flex gap-3">
          <button className="p-2 rounded-full bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600">
            <Bell className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-3 gap-4 p-4">
        <motion.div whileHover={{ scale: 1.05 }} className="p-4 bg-white dark:bg-gray-800 rounded-lg shadow hover:shadow-lg flex items-center gap-4">
          <ShieldAlert className="w-8 h-8 text-red-500" />
          <div>
            <p className="text-sm text-gray-500 dark:text-gray-400">Active SOS</p>
            <h3 className="text-xl font-bold">8</h3>
          </div>
        </motion.div>
        <motion.div whileHover={{ scale: 1.05 }} className="p-4 bg-white dark:bg-gray-800 rounded-lg shadow hover:shadow-lg flex items-center gap-4">
          <Users className="w-8 h-8 text-blue-500" />
          <div>
            <p className="text-sm text-gray-500 dark:text-gray-400">Active Users</p>
            <h3 className="text-xl font-bold">152</h3>
          </div>
        </motion.div>
        <motion.div whileHover={{ scale: 1.05 }} className="p-4 bg-white dark:bg-gray-800 rounded-lg shadow hover:shadow-lg flex items-center gap-4">
          <CheckCircle className="w-8 h-8 text-green-500" />
          <div>
            <p className="text-sm text-gray-500 dark:text-gray-400">Resolved Alerts</p>
            <h3 className="text-xl font-bold">45</h3>
          </div>
        </motion.div>
      </div>

      {/* Main Content */}
      <div className="flex flex-1 overflow-hidden">
        {/* Map Section */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4 }}
          className="w-2/3 p-4"
        >
          <div className="h-full rounded-lg overflow-hidden shadow-lg border dark:border-gray-700">
            <MapView />
          </div>
        </motion.div>

        {/* SOS List Section */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4 }}
          className="w-1/3 p-4 bg-white dark:bg-gray-800 shadow-inner rounded-lg overflow-y-auto"
        >
          {/* Search Bar */}
          <div className="flex items-center gap-2 mb-4">
            <Search className="w-5 h-5 text-gray-500" />
            <input
              type="text"
              placeholder="Search SOS alerts..."
              className="w-full px-3 py-1 rounded-md bg-gray-100 dark:bg-gray-700 focus:outline-none"
            />
          </div>

          <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <List className="w-5 h-5 text-red-500" /> Active SOS Alerts
          </h2>
          <SOSList />
        </motion.div>
      </div>
    </div>
  );
}
