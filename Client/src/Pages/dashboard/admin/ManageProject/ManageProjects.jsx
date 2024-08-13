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
    const [getYoutubeOauth, { isLoading, data: OauthData }] = useGetYoutubeOauthMutation()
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

    const handleOauth = async () => {
        const data = await getYoutubeOauth()
        console.log("🚀 ~ handleOauth ~ data:", data)

        try {
            if (data?.error?.data) window.location.href = data?.error?.data;
        } catch (error) {
            console.error('Error initiating OAuth flow:', error);
        }
    };


    const expiryDate = window.location.search?.split('&')[0]?.replace('?expiry_date_of_access_token=', '')
    const access_token = window.location.search?.split('&')[1]?.replace('access_token=', '')
    const existAccessToken = localStorage.getItem('YtToken')

    React.useEffect(() => {
        if (tabValue === 'tabAddProject' && !access_token && !existAccessToken && access_token !== 'false') {
            handleOauth();
        }
        if (access_token && expiryDate && access_token !== 'false') {
            encryptDataAndStore('YtToken', JSON.stringify({ access_token, expiryDate }))
            const access_tokenRepURL = window.location.href.replace(access_token, "false")
            const freshURL = access_tokenRepURL.replace(expiryDate, 0)
            if (freshURL) window.location.href = freshURL
        }
    }, [tabValue === 'tabAddProject', access_token])

    return (
        <div>
            {/* tabs */}
            <Tab data={tabsData}></Tab>

            {/* main contents */}

            {
                tabValue == 'tabAddProject' ? <>
                    {/* // Add Project */}
                    <AddProject handleOauth={handleOauth} />
                </> : <>
                    {/* manage Projects */}
                    <EditProjects />
                </>
            }


        </div>
    );
};

export default ManageProjects;