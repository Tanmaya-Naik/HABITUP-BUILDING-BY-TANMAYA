import React from "react";
import { BellIcon, QuestionMarkCircleIcon } from '@heroicons/react/24/outline';

const Navbar = () => {
    return (
        <>
        <div className="flex items-center justify-between 
        bg-gradient-to-r from-black via-gray-900 to-yellow-500 
        backdrop-blur-md text-slate-100 px-10 py-8 shadow-lg">

            <div className="flex items-center justify-end space-x-2 cursor-pointer">
                <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/a/a3/Vidhyut_%26_Arhaan_at_the_launch_of_%27Big_RTL_Thrill%27_channel.jpg/250px-Vidhyut_%26_Arhaan_at_the_launch_of_%27Big_RTL_Thrill%27_channel.jpg" 
                alt="sunny pic" className="w-12 h-12 rounded-full border-2 border-yellow-400 shadow-md" />
                <span className="text-lg font-medium">Admin User</span>
            </div>

            <div className="flex items-center space-x-6">
                <input
                    type="text" 
                    placeholder="Search..."
                    className="px-3 py-4 bg-black/40 rounded-xl text-white placeholder:text-gray-400 focus:outline-none
                    focus:ring-2 focus:ring-yellow-400 transition-all duration-200 w-[24rem] lg:w-[30rem] border border-yellow-400/40"
                 />

                <BellIcon className="h-8 w-8 text-yellow-400 cursor-pointer hover:text-white transition-colors duration-200"/>
                <QuestionMarkCircleIcon className="h-8 w-8 text-yellow-400 cursor-pointer hover:text-white transition-colors duration-200 border border-yellow-400 p-1 rounded-md m-1"/>
            </div>
        </div>
        </>
    );
}

export default Navbar;
