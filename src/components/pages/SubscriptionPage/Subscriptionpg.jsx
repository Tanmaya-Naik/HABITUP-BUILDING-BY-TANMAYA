import React from 'react'
import MainSidebar from '../AdminDashboardByTanu/MainSidebar'
import Navbar from '../AdminDashboardByTanu/Navbar'
import Contents from './Contents'

const Subscriptionpg = () => {
  return (
    <>
    <div className='flex'>
        <MainSidebar/>
        <div className='flex flex-1 flex-col w-full'>
            <Navbar/>
            <Contents/>
        </div>
      
    </div>
    </>
  )
}

export default Subscriptionpg
