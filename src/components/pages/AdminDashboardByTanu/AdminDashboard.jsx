import React from 'react'
import Navbar from './Navbar'
import MainSidebar from './MainSidebar'
import Maincontent from './Maincontent'

const AdminDashboard = () => {
  return (
    <>
    <div className='flex'>
      <MainSidebar/>
      <div className='flex-1 flex flex-col w-full'>
        <Navbar/>
        <Maincontent/>
        </div> 
      
    </div>
    </>
  )
}

export default AdminDashboard
