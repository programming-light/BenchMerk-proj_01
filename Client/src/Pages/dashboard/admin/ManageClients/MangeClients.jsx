import { RiExternalLinkLine } from "react-icons/ri";
import { HiClipboardCopy } from "react-icons/hi";
import Loading from '@/component/Loading/Loading';

import React, { useState } from 'react';
import { MdDeleteForever } from 'react-icons/md';
import { RxUpdate } from 'react-icons/rx';
import { useNavigate } from 'react-router-dom';
import { openModal } from "@/redux/features/tabsAndModal/modalSlice";
import { useDispatch } from "react-redux";
import CustomModal from "@/component/modal/CustomModal";
import SearchBar from "@/component/searchBar/searchBar";
import { toast } from "@/components/ui/use-toast";
import { useGetAllClientsQuery } from "@/redux/features/addProject/addProjectApi";

const statusOptions = ["active", "deactive"]
const MangeClients = () => {
    const navigate = useNavigate()
    const dispatch = useDispatch()
    const { data: allClients = [], isLoading } = useGetAllClientsQuery()
    const [users, setUsers] = useState(allClients?.data || [])
    console.log("🚀 ~ MangeClients ~ users:", users)
    // {
    //         _id: '6690c9d1b7ba1980a899a97d',
    //         name: 'Sayed Atiqur Rahman',
    //         email: 'atik@gmail.com',
    //         status: 'active',
    //         role: 'user',
    //         avatar: '',
    //         createdAt: '2024-07-12T06:14:41.489Z',
    //         updatedAt: '2024-07-12T06:14:41.489Z'
    //       },


    const handleDetailsButton = (id) => {

        // setPId(id)
        dispatch(openModal('userDetailsModal'))

    }
    // const handleDeleteUser =()=>{

    // }
    const handleDeleteUser = () => {

    }

    const handleCopy = (selectedText) => {
        navigator.clipboard.writeText(selectedText)
        toast({ title: "Copied " + selectedText, description: "Now, you can past " + selectedText })
    }
    const handleCopyAllItem = (field) => {
        const allFields = users?.map(user => user?.[field])
        console.log("🚀 ~ handleCopyAllItem ~ field:", field)
        console.log("🚀 ~ handleCopyAllItem ~ allFields:", allFields)
        const structuredData = allFields?.filter(Boolean).join(', ');
        navigator.clipboard.writeText(structuredData)
        toast({ title: "Copied all " + field + 's', description: structuredData })
    }
    const handleContextMenu = (url) => {
        console.log(url)
        window.location.href = url
    }



    React.useEffect(() => {
        setUsers(allClients?.data)
    }, [allClients])


    if (isLoading) {
        return <Loading />
    }


    return (
        <div>
            <CustomModal id={'userDetailsModal'} content={<p>Details Modal Coming Soon</p>} />

            <SearchBar
                data={allClients?.data || []}
                setData={setUsers}
                searchTypes={['number', 'name', 'title', { label: 'project Name', value: 'project_name' }]}
                placeholder="Name, Designation, Number or Project Name"
            />

            <div className='grid grid-cols-6 gap-3 w-full font-medium text-base items-center p-3 bg-primary mt-2 rounded-lg text-white'>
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
                const { name, title, number, project_name, _id, createdAt } = user
                return <div className='grid grid-cols-6 gap-3 w-full font-medium text-base items-center justify-between p-3 bg-muted mt-2 rounded-lg' key={_id}>
                    <div className='flex gap-2 items-center col-span-1'>
                        <h2 className='font-medium text-base' onClick={() => handleCopy(name)} title={name}>{name?.length > 14 ? name.slice(0, 14) + '...' : name}</h2>
                    </div>

                    <p title="Designation">{title?.length > 14 ? title.slice(0, 14) + '...' : title}</p>
                    <p className="cursor-pointer" onClick={() => handleCopy(number)} onContextMenu={() => handleContextMenu(`tel:${number}`)}>{number && number}</p>
                    <p>{project_name}</p>
                    <p>{new Date(createdAt).toLocaleString()}</p>


                    <div className='flex gap-5 col-span-1 items-center justify-evenly w-full text-right mr-auto'>
                        <button onClick={() => navigate("/projects/" + _id)} className="text-2xl text-blue-600" title="Project Link"><RiExternalLinkLine /></button>
                        <button onClick={() => navigate("../manage-projects/tabManageProject/update/" + _id)} className="text-2xl " title="Update"><RxUpdate /></button>
                        <button onClick={() => handleDeleteUser(_id)} className="text-2xl text-red-600" title="Delete"><MdDeleteForever /></button>
                    </div>
                </div>
            })}

        </div>
    );
};

export default MangeClients;