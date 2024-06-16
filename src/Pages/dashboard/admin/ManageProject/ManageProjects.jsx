import { FaLayerGroup } from "react-icons/fa";
import { BsFillHouseAddFill } from "react-icons/bs";
import React from 'react';
import Tab from '../../../../component/Tab/Tab';
import { useSelector } from "react-redux";
import EditProjects from "./EditProjects";
import AddProject from "./AddProject";

const ManageProjects = () => {
    const { tabValue } = useSelector(state => state.tabSlice)
    const tabsData = {
        tabs: [
            {
                name: 'Add Project',
                icon: <BsFillHouseAddFill className="text-primary" size={22} />,
                default: true
            },
            {
                name: 'Manage Projects',
                icon: <FaLayerGroup size={22} />,
                name2: 3
            }

        ],
        tabStyle: {}
    }
    return (
        <div>
            {/* tabs */}
            <Tab data={tabsData}></Tab>

            {/* main contents */}

            {
                tabValue == 'Manage Projects' ? <>
                    {/* manage Projects */}
                    <EditProjects /> </> : <>
                    {/* // Add Project */}
                    <AddProject />
                </>
            }


        </div>
    );
};

export default ManageProjects;