import { useEffect, useState } from 'react'
import axios from 'axios'
import './App.css'
import { BrowserRouter, Routes, Link, Route, useNavigate } from 'react-router-dom'
import { Home } from './components/pages/Home'
import { Register } from './components/pages/signup'
import { Login } from './components/pages/login'
import AdminDashboard from './components/pages/AdminDashboardByTanu/AdminDashboard'
import UserManagementMainContent from './components/pages/UserManagement/Usermanagement_Main_compo'
import Subscriptionpg from './components/pages/SubscriptionPage/Subscriptionpg'
import SystemHealthCheck from './components/pages/HealthPage/SystemHealthCheck'


function App() {

  const [logged,setlogged]=useState(false);
  const [userInfo,setUserInfo]=useState({});
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/home" element={<Home logged={logged} setlogged={setlogged} userinfo={userInfo} />} />
        <Route path="/signup" element={<Register />} />
        <Route path="/login" element={<Login 
                                        logged={logged}
                                        setlogged={setlogged}
                                         userInfo={userInfo}
                                         setUserInfo={setUserInfo}
                                         />} />

        <Route path='/admin' element={<AdminDashboard/>}/>
        <Route path='/admin/user-management' element={<UserManagementMainContent/>}/>
        <Route path='/admin/subscription' element={<Subscriptionpg/>}/>
        <Route path='/admin/system-health' element={<SystemHealthCheck/>}/>
      </Routes>
    </BrowserRouter>  
  )
}

export default App
