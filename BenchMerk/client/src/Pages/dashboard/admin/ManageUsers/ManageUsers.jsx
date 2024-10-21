import { IoPersonAddSharp } from "react-icons/io";
import { FaUserCog } from "react-icons/fa";
import React from 'react';
import { useSelector } from 'react-redux';
import EditUser from './EditUser';
import Tab from "@/component/Tab/Tab";
import SignUp from "@/Pages/Auth/SignUp";

const ManageUsers = () => {
    const { tabValue } = useSelector(state => state.tabSlice)

    const tabsData = {
        tabs: [
            {
                name: 'Manage User',
                value: 'tabManageUser',
                default: true,
                icon: <FaUserCog />,
                path: '/dashboard/manage-users/tabManageUser'
            },
            {
                name: 'Add User',
                value: 'tabAddUser',
                icon: <IoPersonAddSharp className="text-primary" />,
                path: '/dashboard/manage-users/tabAddUser'
            }

        ],
    }
    return (
        <div>
            {/* tabs */}
            <Tab data={tabsData}></Tab>

            {/* main contents */}

            {
                tabValue === 'tabAddUser' ? <>
                    {/* // Add Project */}
                    <SignUp />
                </> : <>
                    {/* manage Projects */}
                    <EditUser />
                </>
            }


        </div>
    );
};

export default ManageUsers;