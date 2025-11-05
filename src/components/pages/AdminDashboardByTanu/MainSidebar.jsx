import React, { useState, useEffect } from 'react';
// Adjust path as needed!
import { SidebarToggle } from '../../icons/SidebarTogglebtn';
import { Link } from 'react-router-dom';

// Professional color palette (Tailwind examples):
// Sidebar: bg-slate-800, hover:bg-slate-700
// Navbar: bg-gray-900
// Primary accent: text-blue-500 / ring-blue-500
// Success: text-green-500, Warning: text-yellow-400, Error: text-red-500
// Main text: text-gray-200, Secondary text: text-gray-400

const useMediaQuery = (query) => {
  const [matches, setMatches] = useState(false);

  useEffect(() => {
    const media = window.matchMedia(query);
    if (media.matches !== matches) {
      setMatches(media.matches);
    }
    const listener = () => setMatches(media.matches);
    media.addListener(listener);
    return () => media.removeListener(listener);
  }, [query, matches]);

  return matches;
  
};

function Sidebar({ SidebarOpen, setSidebarOpen }) {
  if (!SidebarOpen) {
    return (
      <div className="fixed left-0 top-0 h-screen w-7 bg-slate-800 flex-col items-start pt-4 z-50 transition-all duration-300 ease-in-out hidden md:flex ">
        <div
          className="cursor-pointer hover:bg-blue-500 p-1 rounded transition-colors"
          onClick={() => setSidebarOpen(true)}
        >
          <SidebarToggle />
        </div>
      </div>
    );
  }

  return (
    <div className="w-64 bg-gradient-to-b from-black via-gray-900 to-yellow-600 h-screen flex flex-col shadow-lg transition-all duration-300 ease-in-out ">
      <div
        className="cursor-pointer hover:bg-slate-700 p-2 rounded transition-colors flex items-center gap-2"
        onClick={() => setSidebarOpen(false)}
      >
        {/* Close/Collapse */}
        <SidebarToggle />
        <span className="text-gray-100 text-sm font-bold "> HABIT BUILD ADMIN</span>
      </div>
      {/* Example navigation, adjust as needed */}
      <nav className="mt-6 flex flex-col gap-2 ">
        <Link to="/admin" className="text-gray-200 px-4 py-2 rounded hover:bg-yellow-500 hover:text-white transition-colors cursor-pointer">
          Dashboard
        </Link>
        <Link to="/admin/user-management" className="text-gray-200 px-4 py-2 rounded hover:bg-yellow-500 hover:text-white transition-colors cursor-pointer">
          User Management
        </Link>
        <Link to="/admin/subscription" className="text-gray-200 px-4 py-2 rounded hover:bg-yellow-500 hover:text-white transition-colors cursor-pointer">
          Subscriptions
        </Link>
        <Link to="/admin/system-health" className="text-gray-200 px-4 py-2 rounded hover:bg-yellow-500 hover:text-white transition-colors cursor-pointer">
          System Health
        </Link>
        <Link to="/admin/logs" className="text-gray-200 px-4 py-2 rounded hover:bg-yellow-500 hover:text-white transition-colors cursor-pointer">
          Logs
        </Link>
        <Link to="/admin/errorlogs" className="text-gray-200 px-4 py-2 rounded hover:bg-yellow-500 hover:text-white transition-colors cursor-pointer">
          Error Logs
        </Link>
        <Link to="/admin/system-setting" className="text-gray-200 px-4 py-2 rounded hover:bg-yellow-500 hover:text-white transition-colors cursor-pointer">
          Syestem Setting
        </Link>
        <Link to="/admin/health-check" className="text-gray-200 px-4 py-2 rounded hover:bg-yellow-500 hover:text-white transition-colors cursor-pointer">
          Health Check
        </Link>
        <Link to="/admin/upcoming" className="text-sky-300 px-4 py-2 rounded hover:bg-yellow-500 hover:text-white transition-colors cursor-pointer">
          Upcomings
        </Link>
      </nav>
    </div>
  );
}

const MainSidebar = () => {
  const [SidebarOpen, setSidebarOpen] = useState(true);
  const isDesktop = useMediaQuery('(min-width:768px)');

  useEffect(() => {
    setSidebarOpen(isDesktop);
  }, [isDesktop]);

  return (
    <Sidebar SidebarOpen={SidebarOpen} setSidebarOpen={setSidebarOpen} />
  );
};

export default MainSidebar;