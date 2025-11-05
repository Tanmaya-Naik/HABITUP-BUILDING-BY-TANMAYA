import React from 'react'
import { UserGroupIcon, CreditCardIcon, ClockIcon, HeartIcon } from '@heroicons/react/24/outline';
import RecentActivities from './Recentactivities';
import Quickaction from './QuickAction';

const Maincontent = () => {
  return (
    <>
      <div className='bg-gradient-to-br from-black via-gray-900 to-yellow-600 min-h-screen text-gray-100 px-6 py-6'>
        <h2 className='font-semibold px-15 text-4xl pt-4 mb-6 bg-gradient-to-r from-yellow-400 to-yellow-700 text-white bg-clip-text'>
          DASHBOARD OVERVIEW
        </h2>

        <div className='grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6'>

          <div className='bg-black/50 backdrop-blur-md border border-yellow-500/20 rounded-2xl shadow p-6 flex flex-col justify-between'>
            <div className='flex items-center justify-between'>
              <h3 className='text-yellow-300 font-semibold text-lg'>Total Users</h3>
              <UserGroupIcon className="w-6 h-6 text-yellow-400" />
            </div>
            <p className='text-3xl font-bold text-white mt-4'>1,143</p>
            <p className='text-sm text-green-500 mt-2'>▲ 5.4% this month</p>
          </div>

          <div className='bg-black/50 backdrop-blur-md border border-yellow-500/20 rounded-2xl shadow p-6 flex flex-col justify-between'>
            <div className='flex items-center justify-between'>
              <h3 className='text-yellow-300 font-semibold text-lg'>Active Subscription</h3>
              <CreditCardIcon className="w-6 h-6 text-yellow-400" />
            </div>
            <p className='text-3xl font-bold text-white mt-4'>869</p>
            <p className='text-sm text-green-500 mt-2'>▲ 8.4% this month</p>
          </div>

          <div className='bg-black/50 backdrop-blur-md border border-yellow-500/20 rounded-2xl shadow p-6 flex flex-col justify-between'>
            <div className='flex items-center justify-between'>
              <h3 className='text-yellow-300 font-semibold text-lg'>Pending Actions</h3>
              <ClockIcon className="w-6 h-6 text-yellow-400" />
            </div>
            <p className='text-3xl font-bold text-white mt-4'>24</p>
            <p className='text-sm text-red-500 mt-2'>2 less from yesterday</p>
          </div>

          <div className='bg-black/50 backdrop-blur-md border border-yellow-500/20 rounded-2xl shadow p-6 flex flex-col justify-between'>
            <div className='flex items-center justify-between'>
              <h3 className='text-yellow-300 font-semibold text-lg'>System Health</h3>
              <HeartIcon className="w-6 h-6 text-yellow-400" />
            </div>
            <p className='text-3xl font-bold text-white mt-4'>98.7%</p>
            <p className='text-sm text-green-500 mt-2'>▲ All System Operational</p>
          </div>
        </div>

        <RecentActivities />
        <Quickaction />
      </div>
    </>
  );
}

export default Maincontent;
