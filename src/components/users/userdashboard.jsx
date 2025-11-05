import React from 'react';
import ImageUser from '../imageuser';

export default function UserDashboard({ userInfo = {}, onClose }) {
  const { name = "Anonymous User", email = "No email provided", avatar = "/userdefultpic.png" } = userInfo;

  return (
    <div 
      className="fixed top-0 bottom-0 left-0 w-80 bg-black/60 backdrop-blur-xl shadow-2xl p-6 z-50 flex flex-col text-white rounded-r-lg"
    >
      <button 
        onClick={onClose} 
        className="absolute top-4 right-4 text-gray-800 hover:text-white cursor-pointer "
      >✖</button>

      <div className="flex flex-col items-center mt-8">
        <ImageUser avatar={userInfo.avatar} name={userInfo.name} className="w-20 h-20 mb-4" />
        <h2 className="text-xl font-semibold">{name}</h2>
        <p className="text-gray-300 mb-4">{email}</p>

        <button className="mb-3 px-4 py-2 bg-yellow-500 text-black font-medium rounded hover:bg-yellow-600 w-full">Edit Profile</button>
        <button className="px-4 py-2 border border-gray-400 text-gray-200 rounded hover:bg-gray-700 w-full">Settings</button>
      </div>
    </div>
  );
}
