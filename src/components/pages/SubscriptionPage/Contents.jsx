import React from "react";

const TotalUser=[
    {id:1,SubscriptionId:'#1001',user:'Tanmaya',email:'tanmayabot@gmail.com',Plan:'Premium Annual',Status:'Active',Start:"12-12-25",End:"12-12-26"},
    {id:2,SubscriptionId:'#1002',user:'Tanmaya',email:'tanmayabot@gmail.com',Plan:'Premium Annual',Status:'Active',Start:"12-12-25",End:"12-12-26"},
    {id:3,SubscriptionId:'#1003',user:'Tanmaya',email:'tanmayabot@gmail.com',Plan:'Premium Monthly',Status:'Active',Start:"12-12-25",End:"12-12-26"},
     {id:5,SubscriptionId:'#1005',user:'Tanmaya',email:'tanmayabot@gmail.com',Plan:'Premium Annual',Status:'Active',Start:"12-12-25",End:"12-1-26"},
];

const Contents=() => {
    return (
        <>
        <div className="bg-gradient-to-br from-black via-gray-900 to-yellow-400 h-screen">
        <div className="bg-black/50 backdrop:blur-md  rounded-2xl shadow mt-4 p-6 mx-4 border border-yellow-600">
            <h2 className="font-semibold text-white text-3xl mb-4">Subscription Management</h2>
            <div className="overflow-x-auto">
                <table className="min-w-full border border-gray-200">
                    <thead className="bg-yellow-900/30">
                        <tr>
                            <th className="text-left px-4 py-2 text-yellow-300 font-medium border-b border-yellow-600">SUBSCRIPTION ID</th>
                            <th className="text-left px-4 py-2 text-yellow-300 font-medium border-b border-yellow-600">USER</th>
                            <th className="text-left px-4 py-2 text-yellow-300 font-medium border-b border-yellow-600">Email</th>
                            <th className="text-left px-4 py-2 text-yellow-300 font-medium border-b border-yellow-600">PLAN</th>
                            <th className="text-left px-4 py-2 text-yellow-300 font-medium border-b border-yellow-600">STATUS</th>
                            <th className="text-left px-4 py-2 text-yellow-300 font-medium border-b border-yellow-600">START</th>
                            <th className="text-left px-4 py-2 text-yellow-300 font-medium border-b border-yellow-600">END</th>
                        </tr>
                    </thead>

                    <tbody>
                        {TotalUser.map(({id,SubscriptionId,user,email,Plan,Status,Start,End}) => (
                            <tr key={id} className="hover:bg-yellow-600/20 border-b border-yellow-700">
                                <td className="px-4 py-2 text-white">{SubscriptionId}</td>
                                <td className="px-4 py-2 text-white">{user}</td>
                                <td className="px-4 py-2 text-white">{email}</td>
                                <td className="px-4 py-2 text-white">{Plan}</td>
                                <td className="px-4 py-2 text-white">{Status}</td>
                                <td className="px-4 py-2 text-white">{Start}</td>
                                <td className="px-4 py-2 text-white">{End}</td>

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

export default Contents