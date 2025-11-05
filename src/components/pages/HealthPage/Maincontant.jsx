import React from 'react';
import RecentIncident from './RecentIncident';

const SystemCheck = () => {
  return (
    <div className="bg-gradient-to-br from-black via-gray-900 to-yellow-600 min-h-screen text-yellow-100">
      <div className="flex items-center justify-between px-6 py-4">
        <h2 className="font-semibold text-white text-3xl">System Health Check</h2>
        <button className='bg-yellow-500 hover:bg-yellow-600 cursor-pointer text-black px-4 py-2 rounded-lg transition'>
          Run System Check
        </button>
      </div>

      <div className='grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6 p-6'>
        {/* Database Card */}
        <div className='bg-black/50 backdrop-blur-md rounded-2xl border border-yellow-500/20 shadow p-6 text-sm flex flex-col justify-between'>
          <div className="flex items-center gap-2 mb-3">
            {/* Database Icon */}
            <svg xmlns="http://www.w3.org/2000/svg" className="w-7 h-7 text-yellow-400" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
              <ellipse cx="12" cy="6" rx="8" ry="2.5" />
              <path d="M4 6v6c0 1.38 3.58 2.5 8 2.5s8-1.12 8-2.5V6" />
              <path d="M4 12v6c0 1.38 3.58 2.5 8 2.5s8-1.12 8-2.5v-6" />
            </svg>
            <span className='text-white'>Database</span>
          </div>
          <div className='flex items-center justify-between text-white text-2xl font-bold'>
            Connected
          </div>
          <p className='text-sm text-green-400 mt-2'>Response time 12 sec</p>
        </div>

        {/* API Service Card */}
        <div className='bg-black/50 backdrop-blur-md rounded-2xl border border-yellow-500/20 shadow p-6 text-sm flex flex-col justify-between'>
          <div className="flex items-center gap-2 mb-3">
            {/* API Service Icon */}
            <svg xmlns="http://www.w3.org/2000/svg" className="w-7 h-7 text-yellow-400" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
              <rect x="4" y="6" width="16" height="12" rx="2" />
              <path d="M8 18V6" />
            </svg>
            <span className='text-white'>API Service</span>
          </div>
          <div className='flex items-center text-white justify-between text-2xl font-bold'>
            Running
          </div>
          <p className='text-sm text-green-400 mt-2'>Version: 2.4.1</p>
        </div>

        {/* Email Service Card */}
        <div className='bg-black/50 backdrop-blur-md rounded-2xl border border-yellow-500/20 shadow p-6 text-sm flex flex-col justify-between'>
          <div className="flex items-center gap-2 mb-3">
            {/* Email Icon */}
            <svg xmlns="http://www.w3.org/2000/svg" className="w-7 h-7 text-yellow-400" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
              <rect x="3" y="7" width="18" height="10" rx="2" />
              <path d="M3 7l9 5 9-5" />
            </svg>
            <span className='text-white'>Email Service</span>
          </div>
          <div className='flex items-center justify-between text-2xl font-bold text-red-500'>
            Degraded
          </div>
          <p className='text-sm text-red-400 mt-2'>High latency: 2.4s</p>
        </div>

        {/* Storage Card */}
        <div className='bg-black/50 backdrop-blur-md rounded-2xl border border-yellow-500/20 shadow p-6 text-sm flex flex-col justify-between'>
          <div className="flex items-center gap-2 mb-3">
            {/* Storage Icon */}
            <svg xmlns="http://www.w3.org/2000/svg" className="w-7 h-7 text-yellow-400" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
              <rect x="4" y="6" width="16" height="12" rx="2" />
              <path d="M8 12h8" />
            </svg>
            <span className='text-white'>Storage</span>
          </div>
          <div className='flex items-center justify-between text-white text-2xl font-bold'>
            Normal
          </div>
          <p className='text-sm text-blue-400 mt-2'>45% of 100GB used</p>
        </div>
      </div>

      <RecentIncident />
    </div>
  );
};

export default SystemCheck;
