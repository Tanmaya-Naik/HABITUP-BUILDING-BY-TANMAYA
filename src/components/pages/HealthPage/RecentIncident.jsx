import React from 'react';

const RecentIncident = () => {
  return (
    <div className="bg-black/50 backdrop-blur-md rounded-2xl shadow mt-8 p-6 mx-4 border border-yellow-500/20">
      <h2 className="font-semibold text-white text-xl mb-4">Recent Incidents</h2>
      <div className="overflow-x-auto">
        <table className="min-w-full border border-yellow-700">
          <thead className="bg-yellow-900/30">
            <tr>
              <th className="text-left px-4 py-2 text-yellow-300 font-medium border-b border-yellow-600">Date</th>
              <th className="text-left px-4 py-2 text-yellow-300 font-medium border-b border-yellow-600">Service</th>
              <th className="text-left px-4 py-2 text-yellow-300 font-medium border-b border-yellow-600">Status</th>
              <th className="text-left px-4 py-2 text-yellow-300 font-medium border-b border-yellow-600">Duration</th>
              <th className="text-left px-4 py-2 text-yellow-300 font-medium border-b border-yellow-600">Details</th>
            </tr>
          </thead>
          <tbody>
            <tr className="hover:bg-yellow-600/20 border-b border-yellow-700">
              <td className="px-4 py-2 text-white">2023-08-14</td>
              <td className="px-4 py-2 text-white">Database</td>
              <td className="px-4 py-2">
                <span className="text-red-800 bg-red-200 px-3 py-1 rounded-full text-xs font-semibold">Outage</span>
              </td>
              <td className="px-4 py-2 text-white">15 minutes</td>
              <td className="px-4 py-2 text-white">Connection pool exhausted</td>
            </tr>
            <tr className="hover:bg-yellow-600/20 border-b border-yellow-700">
              <td className="px-4 py-2 text-white">2023-08-10</td>
              <td className="px-4 py-2 text-white">Email Service</td>
              <td className="px-4 py-2">
                <span className="text-yellow-800 bg-yellow-200 px-3 py-1 rounded-full text-xs font-semibold">Degraded</span>
              </td>
              <td className="px-4 py-2 text-white">2 hours</td>
              <td className="px-4 py-2 text-white">High latency due to provider issues</td>
            </tr>
            <tr className="hover:bg-yellow-600/20 border-b border-yellow-700">
              <td className="px-4 py-2 text-white">2023-08-05</td>
              <td className="px-4 py-2 text-white">API</td>
              <td className="px-4 py-2">
                <span className="text-red-800 bg-red-200 px-3 py-1 rounded-full text-xs font-semibold">Outage</span>
              </td>
              <td className="px-4 py-2 text-white">8 minutes</td>
              <td className="px-4 py-2 text-white">Deployment error</td>
            </tr>
            <tr className="hover:bg-yellow-600/20 border-b border-yellow-700">
              <td className="px-4 py-2 text-white">2023-07-28</td>
              <td className="px-4 py-2 text-white">Storage</td>
              <td className="px-4 py-2">
                <span className="text-blue-800 bg-blue-200 px-3 py-1 rounded-full text-xs font-semibold">Degraded</span>
              </td>
              <td className="px-4 py-2 text-yellow-200">45 minutes</td>
              <td className="px-4 py-2 text-white">High IOPS during backup</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default RecentIncident;
