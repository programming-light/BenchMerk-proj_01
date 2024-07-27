import { HiViewGridAdd } from "react-icons/hi";     
import { MdDesignServices } from "react-icons/md";
import Tab from '@/component/Tab/Tab';
import React from 'react';
import { useSelector } from 'react-redux';
import EditService from './EditService';
import AddService from './AddService';


const ManageServices = () => {
    const { tabValue } = useSelector(state => state.tabSlice)
    const tabsData = {
        tabs: [
            {
                name: 'Manage Service',
                value: 'tabManageService',
                default: true,
                icon: <MdDesignServices size={22} />,
                name2: 3,
                path: '/dashboard/manage-service/tabManageService'
            },
            {
                name: 'Add Service',
                value: 'tabAddService',
                icon: <HiViewGridAdd className="text-primary" size={22} />,
                path: '/dashboard/manage-service/tabAddService'
            }
        ],
    }
    return (
        <div>
            {/* tabs */}
            <Tab data={tabsData}></Tab>

            {/* main contents */}

            {
                tabValue == 'tabManageService' ? <>
                    {/* manage Projects */}
                    <EditService />
                </> : <>
                    {/* // Add Project */}
                    <AddService />
                </>
            }


        </div>
    );
};

export default ManageServices;