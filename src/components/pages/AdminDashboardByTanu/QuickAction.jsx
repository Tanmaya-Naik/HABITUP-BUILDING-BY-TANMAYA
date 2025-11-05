import React from "react";
import { UserPlusIcon, ChartBarIcon, Cog8ToothIcon } from "@heroicons/react/24/outline";

const Quickaction = () => {
  return (
    <>
      <div className="bg-black/50 backdrop-blur-md rounded-lg p-6 shadow mt-8 m-5 border border-yellow-500/20">
        <h2 className="text-2xl font-semibold text-yellow-300 mb-4">Quick Actions</h2>

        {/* Same layout as main dashboard cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6 p-6 items-stretch">

          <div className="bg-black/50 backdrop-blur-md border border-yellow-500/20 rounded-2xl shadow p-6 flex flex-col justify-between min-h-[160px]">
            <div className="flex items-center justify-between">
              <h3 className="text-yellow-300 font-semibold text-lg">Add New User</h3>
              <UserPlusIcon className="w-6 h-6 text-yellow-400" />
            </div>
            <p className="text-sm text-yellow-200 mt-2">Create a new User Account</p>
          </div>

          <div className="bg-black/50 backdrop-blur-md border border-yellow-500/20 rounded-2xl shadow p-6 flex flex-col justify-between min-h-[160px]">
            <div className="flex items-center justify-between">
              <h3 className="text-yellow-300 font-semibold text-lg">View Reports</h3>
              <ChartBarIcon className="w-6 h-6 text-yellow-400" />
            </div>
            <p className="text-sm text-yellow-200 mt-2">Analyze recent performance</p>
          </div>

          <div className="bg-black/50 backdrop-blur-md border border-yellow-500/20 rounded-2xl shadow p-6 flex flex-col justify-between min-h-[160px]">
            <div className="flex items-center justify-between">
              <h3 className="text-yellow-300 font-semibold text-lg">System Settings</h3>
              <Cog8ToothIcon className="w-6 h-6 text-yellow-400" />
            </div>
            <p className="text-sm text-yellow-200 mt-2">Update system configurations</p>
          </div>

        </div>
      </div>
    </>
  );
};

export default Quickaction;
