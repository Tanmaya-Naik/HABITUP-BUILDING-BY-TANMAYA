import React from "react";
import MainSidebar from "../AdminDashboardByTanu/MainSidebar";
import Navbar from "../AdminDashboardByTanu/Navbar";
import Content from "./Content";

const UserManagementMainContent=() => {
    return (
        <>
            <div className="flex">
                <MainSidebar/>
                <div className="flex flex-1 flex-col w-full">
                    <Navbar/>
                    <Content/>

                </div>
            </div>
        </>
    )
}

export default UserManagementMainContent;