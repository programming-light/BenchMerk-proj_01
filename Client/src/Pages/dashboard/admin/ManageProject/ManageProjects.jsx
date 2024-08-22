import { FaLayerGroup } from "react-icons/fa";
import { BsFillHouseAddFill } from "react-icons/bs";
import React from 'react';
import Tab from '../../../../component/Tab/Tab';
import { useSelector } from "react-redux";
import EditProjects from "./EditProjects";
import AddProject from "./AddProject";
import { useGetYoutubeOauthMutation } from "@/redux/features/addProject/addProjectApi";
import { decryptDataFromStore, encryptDataAndStore } from "@/utility/encryptAnDycript";
import { useNavigate } from "react-router-dom";

const ManageProjects = () => {
    const navigate = useNavigate()
    const { tabValue } = useSelector(state => state.tabSlice)
    const tabsData = {
        tabs: [

            {
                name: 'Manage Projects',
                value: 'tabManageProject',
                icon: <FaLayerGroup size={22} />,
                default: true,
                name2: 3,
                path: '/dashboard/manage-projects/tabManageProject'
            },
            {
                name: 'Add Project',
                value: 'tabAddProject',
                icon: <BsFillHouseAddFill className="text-primary" size={22} />,
                path: '/dashboard/manage-projects/tabAddProject'
            }

        ],
    }
    const expiryDate = window.location.search?.split('&')[0]?.replace('?expiry_date_of_access_token=', '')
    const access_token = window.location.search?.split('&')[1]?.replace('access_token=', '')
    React.useEffect(() => {

        if (access_token && expiryDate && access_token !== 'false') {
            console.log("object")
            encryptDataAndStore('YtToken', JSON.stringify({ access_token, expiryDate }))
            const access_tokenRepURL = window.location.href.replace(access_token, "false")
            const freshURL = access_tokenRepURL.replace(expiryDate, 0)
            if (freshURL) window.location.href = freshURL
        }
    }, [access_token])

    return (
        <div>
            {/* tabs */}
            <Tab data={tabsData}></Tab>

            {/* main contents */}

            {
                tabValue == 'tabAddProject' ? <>
                    {/* // Add Project */}
                    <AddProject />
                </> : <>
                    {/* manage Projects */}
                    <EditProjects />
                </>
            }


        </div>
    );
};

export default ManageProjects;