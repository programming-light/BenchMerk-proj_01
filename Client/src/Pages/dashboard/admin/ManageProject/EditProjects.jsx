import React, { useState } from 'react';
import { RiExternalLinkLine, RiMagicLine, RiMagicFill, RiSlideshowFill, RiSlideshowLine } from "react-icons/ri";
import { MdDeleteForever } from "react-icons/md";
import { RxUpdate } from "react-icons/rx";
import { TbListDetails } from "react-icons/tb";
import { useDeleteProjectMutation, useGetAllProjectsQuery, useUpdateProjectMutation } from '@/redux/features/addProject/addProjectApi';
import { useDispatch, useSelector } from "react-redux";
import CustomModal from "@/component/modal/CustomModal";
import { openModal } from "@/redux/features/tabsAndModal/modalSlice";
import { useNavigate } from "react-router-dom";
import SearchBar from "@/component/searchBar/searchBar";
import Loading from "@/component/Loading/Loading";
import { ConvertToImgLink } from "@/utility/ConvertToLink";
import LazyImage from "@/component/LazyLoader/LazyImage";
import useHandleCopy from "@/utility/handleCopy";
import { ToastAction } from "@radix-ui/react-toast";
import { toast } from "@/components/ui/use-toast";
import ToastConfirmation from '@/component/confirmToast/ToastConfirm';
import CPagination from '@/component/paginations/CPagination';

const EditProjects = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const { handleCopy } = useHandleCopy();
    const [itemsPerPage, setItemsPerPage] = useState(10)
    const [selectedPage, setSelectedPage] = useState(1)
    const { isLoading, data, refetch } = useGetAllProjectsQuery({ page: (selectedPage - 1), size: itemsPerPage });

    const [deleteProject] = useDeleteProjectMutation();
    const [updateProject] = useUpdateProjectMutation();
    const { allStatus, allProjectStatus } = useSelector((state) => state.addProjectSlice);
    const [dataArr, setDataArr] = React.useState(data?.data || []);
    const [pages, setPages] = useState([])

    const handleDeleteProject = async (id) => {
        // toast({
        //     title: "Are you sure?",
        //     description: "Do you want to delete this user?",
        //     action: <ToastAction
        //         altText="Delete"
        //         onClick={async () => {
        //             try {
        //                 // Optimistically update the UI by removing the project from the list

        //                 const { data } = await deleteProject(id);
        //                 setDataArr(prevDataArr => prevDataArr.filter(project => project._id !== id));

        //                 if (data?.success) {
        //                     toast({
        //                         title: "Project Deleted Successfully",
        //                     });
        //                 } else {
        //                     // If the deletion fails, refetch the data
        //                     refetch();
        //                     toast({
        //                         title: "Failed to delete project.",
        //                         description: "Please try again later.",
        //                     });
        //                 }
        //             } catch (error) {
        //                 console.error("Failed to delete project:", error);
        //                 refetch();
        //                 toast({
        //                     title: "Failed to delete project.",
        //                     description: "Please try again later.",
        //                 });
        //             }
        //         }}
        //         className="bg-thardary text-white px-3 py-1 rounded"
        //     >
        //         DELETE
        //     </ToastAction>,
        // });

        ToastConfirmation({
            title: "Are you sure?",
            description: "Do you want to delete this project?",
            confirmText: "DELETE",
            onConfirm: async () => {
                // Optimistically update the UI
                const { data } = await deleteProject(id);
                setDataArr(prevDataArr => prevDataArr.filter(project => project._id !== id));

                if (!data?.success) {
                    refetch();  // Refetch the data if deletion fails
                }
                return data
            },

        });

    };

    const handleUpdateProject = async (body) => {
        try {
            // Optimistically update the UI
            setDataArr(prevDataArr => prevDataArr.map(project =>
                project._id === body.id ? { ...project, settings: { ...project.settings, ...body.data.settings } } : project
            ));

            const { data } = await updateProject(body);

            if (data?.success) {
                toast({
                    title: "Project Updated Successfully",
                });
            } else {
                toast({
                    title: "Failed to update project.",
                    description: "Please try again later.",
                });
            }
        } catch (error) {
            console.error("Failed to update project:", error);
            toast({
                title: "Failed to update project.",
                description: "Please try again later.",
            });
        }
    };

    const handleDetailsButton = (id) => {
        dispatch(openModal('ProjectDetailsModal'));
    };

    React.useEffect(() => {
        if (data?.data?.length > 0) {
            setDataArr(data?.data);
            const page = [...Array(Math.ceil(data?.count / itemsPerPage)).keys()]?.map(i => i + 1)
            setPages(page)
        }
    }, [data]);
    React.useEffect(() => {
        if (data?.data?.length > 0) {
            refetch()
        }
    }, [selectedPage, itemsPerPage]);


    if (isLoading) {
        return <Loading />;
    }

    return (
        <div className='flex flex-col relative  h-full gap-5'>
            <CustomModal id={'ProjectDetailsModal'} content={<p>Details Modal Coming Soon</p>} />
            <SearchBar
                data={data?.data || []}
                setData={setDataArr}
                searchTypes={[
                    { label: 'name', value: 'project_name' },
                    { label: 'Sub Sector', value: 'sub_sector' },
                    { label: 'Client Name', value: 'client?.name' },
                    { label: 'Client Number', value: 'client?.number' },
                    { label: 'Project Status', value: 'settings?.project_status' },
                    { label: 'status', value: 'settings?.status' },
                ]}
                placeholder="Service Name"
            />
            <div className="overflow-x-auto flex-grow">
                <div className='grid grid-cols-10 w-full font-medium text-base items-center min-w-[1300px] gap-3 p-3 bg-primary mt-2 rounded-lg text-white'>
                    <div className='flex gap-2 ml-10 col-span-2'>
                        <h2>Name</h2>
                    </div>
                    <p>Service Name</p>
                    <p>Sub Sector</p>
                    <p>Client Name</p>
                    <p>Client Number</p>
                    <p>Project Status</p>
                    <p>Status</p>
                    <div className='flex col-span-2 justify-center'>
                        <p>Action</p>
                    </div>
                </div>
                {dataArr?.map(({ project_name, service, settings, thumbnail, sub_sector, client, _id }) => (
                    <div className='min-w-[1300px] grid gap-3 grid-cols-10 w-full font-medium text-base items-center justify-between p-2 bg-muted mt-2 rounded-lg' key={_id}>
                        <div className='flex gap-2 items-center col-span-2'>
                            <LazyImage src={ConvertToImgLink(thumbnail)} className='h-10 w-10 rounded-md border-primary border-2 shadow-md' />
                            <h2 className='font-medium text-base' title={project_name}>{project_name.length > 20 ? project_name?.slice(0, 20) + '...' : project_name}</h2>
                        </div>
                        <p>{service?.title?.length > 15 ? service?.title?.slice(0, 15) + '...' : service?.title}</p>
                        <p>{sub_sector}</p>
                        <p onClick={() => handleCopy(client?.name)}>{client?.name?.length > 15 ? client?.name?.slice(0, 15) + '...' : client?.name}</p>
                        <p>{client?.number}</p>
                        <select
                            defaultValue={settings?.project_status}
                            className='outline-none'
                            onChange={(e) => handleUpdateProject({ id: _id, data: { settings: { ...settings, project_status: e.target.value } } })}
                        >
                            {allProjectStatus?.map(status => <option key={status} value={status}>{status}</option>)}
                        </select>
                        <select
                            defaultValue={settings?.status}
                            className='outline-none'
                            onChange={(e) => handleUpdateProject({ id: _id, data: { settings: { ...settings, status: e.target.value } } })}
                        >
                            {allStatus?.map(status => <option key={status} value={status}>{status}</option>)}
                        </select>
                        <div className='flex gap-5 col-span-2 items-center justify-evenly w-full text-right mr-auto'>
                            <button
                                onClick={() => handleUpdateProject({ id: _id, data: { settings: { ...settings, isFeatured: !(settings?.isFeatured) } } })}
                                className="text-2xl"
                            >
                                {settings?.isFeatured ? <RiMagicFill title="Featured || click to disable" className="text-primary" /> : <RiMagicLine title="Featured || click to Enable" className="text-thardary" />}
                            </button>
                            <button
                                onClick={() => handleUpdateProject({ id: _id, data: { settings: { ...settings, isHeroSlider: !(settings?.isHeroSlider) } } })}
                                className="text-2xl"
                            >
                                {settings?.isHeroSlider ? <RiSlideshowFill title="Hero Slider || click to disable" className="text-primary" /> : <RiSlideshowLine title="Hero Slider || click to Enable" className="text-thardary" />}
                            </button>
                            <button onClick={() => navigate("/projects/" + _id)} className="text-2xl text-blue-600" title="Project Link">
                                <RiExternalLinkLine />
                            </button>
                            <button onClick={() => navigate("update/" + _id)} className="text-2xl" title="Update">
                                <RxUpdate />
                            </button>
                            <button onClick={() => handleDeleteProject(_id)} className="text-2xl text-red-600" title="Delete">
                                <MdDeleteForever />
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            <div className='flex-grow' />
            {(itemsPerPage === 5 && data?.count > 5 || data?.count > 10) && <div className='mt-auto'>
                <CPagination dataLength={data?.count} itemsPerPage={itemsPerPage} setItemsPerPage={setItemsPerPage} selectedPage={selectedPage} setSelectedPage={setSelectedPage} pages={pages} setPages={setPages} />
            </div>}
        </div>
    );
};

export default EditProjects;
