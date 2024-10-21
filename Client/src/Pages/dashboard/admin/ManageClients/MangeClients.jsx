import { RiExternalLinkLine } from "react-icons/ri";
import { HiClipboardCopy } from "react-icons/hi";
import Loading from '@/component/Loading/Loading';

import React, { useState } from 'react';
import { MdDeleteForever } from 'react-icons/md';
import { RxUpdate } from 'react-icons/rx';
import { useNavigate } from 'react-router-dom';
import { openModal } from "@/redux/features/tabsAndModal/modalSlice";
import { useDispatch, useSelector } from "react-redux";
import CustomModal from "@/component/modal/CustomModal";
import SearchBar from "@/component/searchBar/searchBar";
import { toast } from "@/components/ui/use-toast";
import { useGetAllClientsQuery, useGetAllProjectsQuery } from "@/redux/features/addProject/addProjectApi";
import CPagination from "@/component/paginations/CPagination";

const statusOptions = ["active", "deactive"]
const MangeClients = () => {
    const navigate = useNavigate()
    const dispatch = useDispatch()
    const { user } = useSelector((state) => state.authSlice);
    const [itemsPerPage, setItemsPerPage] = React.useState(10)
    const [selectedPage, setSelectedPage] = React.useState(1)
    const { isLoading, data: allClients = [], refetch } = useGetAllProjectsQuery({ page: (selectedPage - 1), size: itemsPerPage });
    const [pages, setPages] = React.useState([])
    // const { data: allClients = [], isLoading } = useGetAllClientsQuery()
    const [users, setUsers] = useState(allClients?.data || [])


    const handleCopy = (selectedText) => {
        navigator.clipboard.writeText(selectedText)
        toast({ title: "Copied " + selectedText, description: "Now, you can past " + selectedText })
    }
    const handleCopyAllItem = (field) => {
        const allFields = users?.map(user => user?.client?.[field])
        const structuredData = allFields?.filter(Boolean).join(', ');
        navigator.clipboard.writeText(structuredData)
        toast({ title: "Copied all " + field + 's', description: structuredData })
    }
    const handleContextMenu = (url) => {
        window.location.href = url
    }



    React.useEffect(() => {
        setUsers(allClients?.data)
    }, [allClients])

    React.useEffect(() => {
        if (allClients?.data?.length > 0) {
            refetch()
        }
    }, [selectedPage, itemsPerPage]);

    if (isLoading) return <Loading />



    return (
        <div>
            <CustomModal id={'userDetailsModal'} content={<p>Details Modal Coming Soon</p>} />

            <SearchBar
                data={allClients?.data || []}
                setData={setUsers}
                searchTypes={[{ label: 'name', value: 'client?.name' }, { label: 'number', value: 'client?.number' }, { label: 'title', value: 'client?.title' }, { label: 'project Name', value: 'project_name' }]}
                placeholder="Name, Designation, Number or Project Name"
            />

            <div className="overflow-x-auto">
                <div className='grid grid-cols-6 min-w-[1100px] gap-3 w-full font-medium text-base items-center p-3 bg-primary mt-2 rounded-lg text-white'>
                    <div className='col-span-1 cursor'>
                        <h2>Name</h2>
                    </div>
                    <h2>Designation</h2>

                    {/* <p title="Click to Copy All Emails" className="cursor-pointer flex gap-1 items-center" onClick={() => handleCopyAllItem('email')}><HiClipboardCopy size={16} /> Email</p> */}
                    <p title="Click to Copy All Numbers" className="cursor-pointer flex gap-1 items-center" onClick={() => handleCopyAllItem('number')}><HiClipboardCopy size={16} /> Number</p>
                    <p>Project Name</p>
                    <p>Project Date</p>

                    <div className='col-span-1 flex justify-center'>
                        <p>Action</p>
                    </div>
                </div>


                {users?.map((user) => {
                    const { client, project_name, _id, createdAt } = user
                    return <div className='grid grid-cols-6 min-w-[1100px] gap-3 w-full font-medium text-base items-center justify-between p-3 bg-muted mt-2 rounded-lg' key={_id}>
                        <div className='flex gap-2 items-center col-span-1'>
                            <h2 className='font-medium text-base cursor-pointer' onClick={() => handleCopy(client?.name)} title={client?.name}>{client?.name?.length > 14 ? client?.name.slice(0, 14) + '...' : client?.name}</h2>
                        </div>

                        <p title="Designation">{client?.title?.length > 14 ? client?.title.slice(0, 14) + '...' : client?.title}</p>
                        <p className="cursor-pointer" onClick={() => handleCopy(client?.number)} onContextMenu={() => handleContextMenu(`tel:${client?.number}`)}>{client?.number && client?.number}</p>
                        <p title={project_name}>{project_name?.length > 15 ? project_name?.slice(0, 15) + '...' : project_name}</p>
                        <p>{new Date(createdAt).toLocaleString()}</p>


                        <div className='flex gap-5 col-span-1 items-center justify-evenly w-full text-right mr-auto'>
                            <button onClick={() => navigate("/projects/" + _id)} className="text-2xl text-blue-600" title="Project Link"><RiExternalLinkLine /></button>
                            <button onClick={() => navigate("../manage-projects/tabManageProject/update/" + _id)} className="text-2xl " title="Update"><RxUpdate /></button>                        </div>
                    </div>
                })}
            </div>

            {allClients?.count > 10 && <div className='mt-16'>
                <CPagination dataLength={allClients?.count} itemsPerPage={itemsPerPage} setItemsPerPage={setItemsPerPage} selectedPage={selectedPage} setSelectedPage={setSelectedPage} pages={pages} setPages={setPages} />
            </div>}

        </div>
    );
};

export default MangeClients;