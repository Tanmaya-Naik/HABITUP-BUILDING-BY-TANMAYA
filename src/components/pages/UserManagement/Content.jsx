import React from "react";

const TotalUser=[
    {id:1,ID:'#1001',name:'Tanmaya',email:'tanmayabot@gmail.com',role:'Paid user',joined:"18-9-25",Status:'Active',action:'Rename'},
    {id:2,ID:'#1002',name:'Tanmaya',email:'tanmayabot@gmail.com',role:'Paid user',joined:"18-9-25",Status:'Active',action:'Rename'},
    {id:3,ID:'#1003',name:'Tanmaya',email:'tanmayabot@gmail.com',role:'Paid user',joined:"18-9-25",Status:'Active',action:'Rename'},
    {id:4,ID:'#1004',name:'Tanmaya',email:'tanmayabot@gmail.com',role:'Paid user',joined:"18-9-25",Status:'Active',action:'Rename'},
    {id:5,ID:'#1005',name:'Tanmaya',email:'tanmayabot@gmail.com',role:'Paid user',joined:"18-9-25",Status:'Active',action:'Rename'},
    {id:1,ID:'#1001',name:'Tanmaya',email:'tanmayabot@gmail.com',role:'Paid user',joined:"18-9-25",Status:'Active',action:'Rename'},
    {id:2,ID:'#1002',name:'Tanmaya',email:'tanmayabot@gmail.com',role:'Paid user',joined:"18-9-25",Status:'Active',action:'Rename'},
    {id:3,ID:'#1003',name:'Tanmaya',email:'tanmayabot@gmail.com',role:'Paid user',joined:"18-9-25",Status:'Active',action:'Rename'},
    {id:4,ID:'#1004',name:'Tanmaya',email:'tanmayabot@gmail.com',role:'Paid user',joined:"18-9-25",Status:'Active',action:'Rename'},
    {id:5,ID:'#1005',name:'Tanmaya',email:'tanmayabot@gmail.com',role:'Paid user',joined:"18-9-25",Status:'Active',action:'Rename'},
];

const Content=() => {
    return (
        <>
        <div className="bg-gradient-to-br from-black via-gray-900 to-yellow-600 h-screen">
        <div className="bg-black/50 backdrop:blur-md rounded-2xl shadow mt-4 p-6 mx-4">
            <h2 className="font-semibold text-white text-4xl mb-4">User Management</h2>
            <div className="overflow-x-auto">
                <table className="min-w-full border border-gray-200">
                    <thead className="bg-yellow-900/30">
                        <tr>
                            <th className="text-left px-4 py-2 text-yellow-300 font-medium border-b border-gray-300">ID</th>
                            <th className="text-left px-4 py-2 text-yellow-300 font-medium border-b border-gray-300">Name</th>
                            <th className="text-left px-4 py-2 text-yellow-300 font-medium border-b border-gray-300">Email</th>
                            <th className="text-left px-4 py-2 text-yellow-300 font-medium border-b border-gray-300">Role</th>
                            <th className="text-left px-4 py-2 text-yellow-300 font-medium border-b border-gray-300">Joined</th>
                            <th className="text-left px-4 py-2 text-yellow-300 font-medium border-b border-gray-300">Status</th>
                            <th className="text-left px-4 py-2 text-yellow-300 font-medium border-b border-gray-300">Action</th>
                        </tr>
                    </thead>

                    <tbody>
                        {TotalUser.map(({id,ID,name,email,role,joined,Status,action}) => (
                            <tr key={id} className="hover:bg-yellow-600/20 border-b border-yellow-700">
                                <td className="px-4 py-2 text-white">{ID}</td>
                                <td className="px-4 py-2 text-white">{name}</td>
                                <td className="px-4 py-2 text-white">{email}</td>
                                <td className="px-4 py-2 text-white">{role}</td>
                                <td className="px-4 py-2 text-white">{joined}</td>
                                <td className="px-4 py-2 text-white">{Status}</td>
                                <td className="px-4 py-2 text-white">{action}</td>

                                <td className="px-4 py-2">
                                    <span className={
                                        Status==='Active'
                                        ? 'text-green-800 bg-green-200 px-2 py-1 rounded-full text-xs font-semibold'
                                        : "text-red-700 bg-red-200 px-2 py-1 rounded-full text-xs font-semibold"
                                    }>
                                        {Status}
                                    </span>
                                </td>
                            </tr>

                        ))}
                    </tbody>
                </table>
            </div>
        </div>
        </div>
        </>
    )
}

export default Content