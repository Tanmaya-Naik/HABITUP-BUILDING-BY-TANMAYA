import React from 'react'
import MainSidebar from '../AdminDashboardByTanu/MainSidebar'
import Navbar from '../AdminDashboardByTanu/Navbar'
import SystemCheck from './Maincontant'



const SystemHealthCheck = () => {
  return (
    <>
    <div className='flex'>
        <MainSidebar/>
        <div className='flex flex-col flex-1 w-full'>
            <Navbar/>
            <SystemCheck/>
            
        </div>
        
      
    </div>
    </>
  )
}

export default SystemHealthCheck
