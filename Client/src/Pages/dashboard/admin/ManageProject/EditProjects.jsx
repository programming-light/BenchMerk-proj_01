import { RiExternalLinkLine, RiMagicLine } from "react-icons/ri";
import { RiMagicFill } from "react-icons/ri";
import { MdDeleteForever } from "react-icons/md";
import { RxUpdate } from "react-icons/rx";
import { TbListDetails } from "react-icons/tb";
import { RiSlideshowFill } from "react-icons/ri";
import { RiSlideshowLine } from "react-icons/ri";
import { useDeleteProjectMutation, useGetAllProjectsQuery, useUpdateProjectMutation } from '@/redux/features/addProject/addProjectApi';
import React from 'react';
import { toast } from "@/components/ui/use-toast";
import { useDispatch, useSelector } from "react-redux";
import CustomModal from "@/component/modal/CustomModal";
import AddProject from "./AddProject";
import { openModal } from "@/redux/features/tabsAndModal/modalSlice";
import { useNavigate } from "react-router-dom";
import SearchBar from "@/component/searchBar/searchBar";
import Loading from "@/component/Loading/Loading";
import { ConvertToImgLink } from "@/utility/ConvertToLink";
import LazyImage from "@/component/LazyLoader/LazyImage";
import useHandleCopy from "@/utility/handleCopy";

const EditProjects = () => {
    const navigate = useNavigate()
    const dispatch = useDispatch()
    const { handleCopy } = useHandleCopy()
    const { isLoading, data, refetch } = useGetAllProjectsQuery()
    const [deleteProject, { deleteLoading }] = useDeleteProjectMutation()
    const [updateProject, { updateLoading }] = useUpdateProjectMutation()
    const { allStatus, allProjectStatus, ytVisibility } = useSelector((state) => state.addProjectSlice);
    const [dataArr, setDataArr] = React.useState(data?.data || [])


    const handleDeleteProject = async id => {
        const { data } = await deleteProject(id)
        console.log("🚀 ~ handleDeleteProject ~ result:", data)
        if (data?.success) {
            refetch()
            toast({
                title: "Project Deleted Successfully",
            })
        }
    }
    const handleUpdateProject = async (body) => {
        const { data } = await updateProject(body)
        if (data?.success) {
            refetch()
            toast({
                title: "Project Updated Successfully",
            })
        }
    }

    const handleDetailsButton = id => {
        dispatch(openModal('ProjectDetailsModal'))
    }


    React.useEffect(() => {
        if (data?.data?.length > 0 && dataArr?.length < 1) {
            setDataArr(data?.data)
        }
    }, [data])

    if (isLoading) {
        return <Loading />
    }


    return (
        <>
            <CustomModal id={'ProjectDetailsModal'} content={<p>Details Modal Coming Soon</p>} />
            <SearchBar
                data={data?.data || []}
                setData={setDataArr}
                searchTypes={[{ label: 'name', value: 'project_name' }, { label: 'Sub Sector', value: 'sub_sector' }, { label: 'Client Name', value: 'client?.name' }, { label: 'Client Number', value: 'client?.number' }, { label: 'Project Status', value: 'settings?.project_status' }, { label: 'status', value: 'settings?.status' },]}
                placeholder="Service Name"
            />
            <div className='grid grid-cols-10  w-full font-medium text-base items-center  p-3 bg-primary  mt-2 rounded-lg text-white'>
                <div className='flex gap-2 ml-10 col-span-2'>
                    <h2>Name</h2>
                </div>
                <p>Service Name</p>
                <p>Sub Sector</p>
                <p>Client Name</p>
                <p>Client Number</p>
                <p>Project Status</p>
                <p>Status</p>

                <div className='flex  col-span-2 justify-center '>
                    <p>Action</p>
                </div>



            </div>
            {dataArr?.map(({ project_name, service, settings, thumbnail, sub_sector, client, _id }) => <div className='grid grid-cols-10 w-full font-medium text-base items-center justify-between p-2 bg-muted  mt-2 rounded-lg' key={_id}>
                <div className='flex gap-2 items-center col-span-2'>
                    {console.log(ConvertToImgLink(thumbnail))}
                    <LazyImage src={ConvertToImgLink(thumbnail)} className='h-10 w-10 rounded-md border-primary border-2 shadow-md' />
                    <h2 className='font-medium text-base'>{project_name}</h2>
                </div>
                <p >{service?.title?.length > 15 ? service?.title?.slice(0, 15) + '...' : service?.title}</p>
                <p >{sub_sector}</p>
                <p onClick={() => handleCopy(client?.name)}>{client?.name?.length > 15 ? client?.name?.slice(0, 15) + '...' : client?.name}</p>
                <p>{client?.number}</p>
                <select defaultValue={settings?.project_status} className='outline-none'
                    onChange={e => handleUpdateProject({ id: _id, data: { settings: { ...settings, project_status: e.target.value } } })}
                >

                    {allProjectStatus?.map(status => <option key={status} value={status}>{status}</option>)}
                </select>
                <select defaultValue={settings?.status} className='outline-none'
                    onChange={e => handleUpdateProject({ id: _id, data: { settings: { ...settings, status: e.target.value } } })}
                >
                    {allStatus?.map(status => <option key={status} value={status}>{status}</option>)}
                </select>
                <div className='flex gap-5 col-span-2 items-center justify-evenly w-full text-right mr-auto'>
                    <button onClick={() => handleUpdateProject({ id: _id, data: { settings: { ...settings, isFeatured: !(settings?.isFeatured) } } })} className=" text-2xl">{settings?.isFeatured ? <RiMagicFill title="Featured || click to disable" className="text-primary" /> : <RiMagicLine title="Featured || click to Enable" className="text-thardary" />}</button>
                    <button onClick={() => handleUpdateProject({ id: _id, data: { settings: { ...settings, isHeroSlider: !(settings?.isHeroSlider) } } })} className=" text-2xl">{settings?.isHeroSlider ? <RiSlideshowFill title="Hero Slider || click to disable" className="text-primary" /> : <RiSlideshowLine title="Hero Slider || click to Enable" className="text-thardary" />}</button>
                    <button onClick={() => handleDetailsButton(_id)} className=" text-2xl" title="Details"><TbListDetails /></button>
                    <button onClick={() => navigate("/projects/" + _id)} className="text-2xl text-blue-600" title="Project Link"><RiExternalLinkLine /></button>
                    <button onClick={() => navigate("update/" + _id)} className=" text-2xl " title="Update"><RxUpdate /></button>
                    <button onClick={() => handleDeleteProject(_id)} className=" text-2xl text-red-600" title="Delete"><MdDeleteForever /></button>

                </div>


            </div>)}

        </>
    );
};

export default EditProjects;