import { FaUserCog } from "react-icons/fa"; 
import { BsPersonFillAdd } from "react-icons/bs"; 
import Login from '@/Pages/Auth/Login';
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
                icon: <FaUserCog size={22} />,
                name2: 3,
                path: '/dashboard/manage-users/tabManageUser'
            },
            {
                name: 'Add User',
                value: 'tabAddUser',
                icon: <BsPersonFillAdd className="text-primary" size={22} />,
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
            tabValue == 'tabManageUser' ? <>
                {/* manage Projects */}
                <EditUser />
            </> : <>
                {/* // Add Project */}
                <SignUp />
            </>
        }


    </div>
    );
};

export default ManageUsers;