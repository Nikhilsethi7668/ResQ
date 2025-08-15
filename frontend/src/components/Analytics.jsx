import { BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, Legend, ResponsiveContainer } from "recharts";


//  so this is sample data so change this part is change by training a data 
// so use same font style and change the data



export default function Analytics() {
  
  const data = [
    { name: "Jan", alerts: 4, resolved: 2 },
    { name: "Feb", alerts: 6, resolved: 5 },
    { name: "Mar", alerts: 8, resolved: 6 },
    { name: "Apr", alerts: 5, resolved: 4 },
    { name: "May", alerts: 9, resolved: 8 },
    { name: "Jun", alerts: 7, resolved: 5 },
  ];

  return (
    <div className="p-6 text-white bg-gray-900 w-full min-h-screen">
      <h1 className="text-2xl font-bold mb-6">Analytics Overview</h1>

      <div className="bg-gray-800 p-4 rounded-xl shadow-lg">
        <ResponsiveContainer width="100%" height={350}>
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#555" />
            <XAxis dataKey="name" stroke="#ccc" />
            <YAxis stroke="#ccc" />
            <Tooltip />
            <Legend />
            <Bar dataKey="alerts" fill="#ff4d4f" />
            <Bar dataKey="resolved" fill="#4cafef" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
