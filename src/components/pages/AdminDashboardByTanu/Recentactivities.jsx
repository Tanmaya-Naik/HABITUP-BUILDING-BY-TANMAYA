import React from "react";

const recentActivities = [
  { id: 1, user: "Tanmaya", action: "Logged in", date: "2025-10-10 10:15 AM", Status: "Complete" },
  { id: 2, user: "Rama", action: "Updated Profile", date: "2025-1-10 5:55 AM", Status: "Incomplete" },
  { id: 3, user: "Sibasis", action: "Purchased Subscription", date: "2025-1-1 10:15 PM", Status: "Processing" },
  { id: 4, user: "Tanya", action: "Logged Out", date: "2025-5-4 1:15 AM", Status: "Complete" },
  { id: 5, user: "Abani", action: "Viwed Profile", date: "2025-12-9 10:10 AM", Status: "Inmplete" },
];

const RecentActivities = () => {
  return (
    <div className="bg-black/50 backdrop-blur-md rounded-lg shadow p-6 mt-6 mx-4 border border-yellow-500/20">
      <h2 className="text-2xl font-semibold mb-4 text-white">Recent Activities</h2>
      <div className="overflow-x-auto">
        <table className="min-w-full border border-yellow-700">
          <thead className="bg-yellow-800/40">
            <tr>
              <th className="text-left px-4 py-2 text-yellow-300 font-medium border-b border-yellow-600">User</th>
              <th className="text-left px-4 py-2 text-yellow-300 font-medium border-b border-yellow-600">Action</th>
              <th className="text-left px-4 py-2 text-yellow-300 font-medium border-b border-yellow-600">Date & Time</th>
              <th className="text-left px-4 py-2 text-yellow-300 font-medium border-b border-yellow-600">Status</th>
            </tr>
          </thead>

          <tbody>
            {recentActivities.map(({ id, user, action, date, Status }) => (
              <tr key={id} className="hover:bg-yellow-600/20 border-b border-yellow-700">
                <td className="px-4 py-2 text-white">{user}</td>
                <td className="px-4 py-2 text-white">{action}</td>
                <td className="px-4 py-2 text-white">{date}</td>

                <td className="px-4 py-2">
                  <span
                    className={
                      Status === "Complete"
                        ? "text-green-800 bg-green-200 px-2 py-1 rounded-full text-xs font-semibold"
                        : "text-red-800 bg-red-200 px-2 py-1 rounded-full text-xs font-semibold"
                    }
                  >
                    {Status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default RecentActivities;
