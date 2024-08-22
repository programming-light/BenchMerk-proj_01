import { HiClipboardCopy } from "react-icons/hi";
import { RiShieldUserFill } from "react-icons/ri";
import { RiShieldUserLine } from "react-icons/ri";
import { MdAdminPanelSettings } from "react-icons/md";
import Loading from '@/component/Loading/Loading';
import { useGetAllUsersQuery, useUpdateUserMutation } from '@/redux/features/auth/authApi';
import React, { useState } from 'react';
import { MdDeleteForever } from 'react-icons/md';
import { RxUpdate } from 'react-icons/rx';
import { TbListDetails } from 'react-icons/tb';
import { useNavigate } from 'react-router-dom';
import { openModal } from "@/redux/features/tabsAndModal/modalSlice";
import { useDispatch } from "react-redux";
import CustomModal from "@/component/modal/CustomModal";
import SearchBar from "@/component/searchBar/searchBar";
import { toast } from "@/components/ui/use-toast";
import LazyImage from "@/component/LazyLoader/LazyImage";
import useHandleCopy from "@/utility/handleCopy";

const EditUser = () => {
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const { handleCopy } = useHandleCopy()
  const { data: allUsers = [], isLoading } = useGetAllUsersQuery()
  const [updateUser, { isLoading: updateLoading }] = useUpdateUserMutation()
  const [users, setUsers] = useState(allUsers?.data || [])

  const statusOptions = ["active", "inactive"]


  const handleDetailsButton = (id) => {

    // setPId(id)
    dispatch(openModal('userDetailsModal'))

  }
  // const handleDeleteUser =()=>{

  // }
  const handleDeleteUser = () => {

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


  const handleUpdateUser = async (id, body) => {
    if (id, body) {
      const result = await updateUser({ id, body }).unwrap()
      const field = Object.keys(body)[0];
      const value = body[field];
      if (result?.success) toast({ title: <p>User <span className="text-primary">{field}</span> updated to <span className="text-primary">{value}</span> successfully</p> });
    }
  }

  React.useEffect(() => {
    setUsers(allUsers?.data)
  }, [allUsers])


  if (isLoading && updateLoading) {
    return <Loading />
  }


  return (
    <div>
      <CustomModal id={'userDetailsModal'} content={<p>Details Modal Coming Soon</p>} />

      <SearchBar
        data={allUsers?.data || []}
        setData={setUsers}
        searchTypes={['email', 'number', 'name', 'role', 'status']}
        placeholder="Name, Email, Number, Role or Status"
      />

      <div className='grid grid-cols-9 gap-3 w-full font-medium text-base items-center p-3 bg-primary mt-2 rounded-lg text-white'>
        <div className='col-span-2 cursor'>
          <h2>Name</h2>
        </div>
        <p>Designation</p>
        <p title="Click to Copy All Emails" className="cursor-pointer flex gap-1 items-center" onClick={() => handleCopyAllItem('email')}><HiClipboardCopy size={16} /> Email</p>
        <p title="Click to Copy All Numbers" className="cursor-pointer flex gap-1 items-center" onClick={() => handleCopyAllItem('number')}><HiClipboardCopy size={16} /> Number</p>
        <p>Membership Date</p>
        <p>Status</p>
        <p>Role</p>

        <div className='col-span-1 flex justify-center'>
          <p>Action</p>
        </div>
      </div>


      {users?.map((user) => {
        const { name, avatar, job, email, number, description, role, _id, status, createdAt } = user
        return <div className='grid grid-cols-9 gap-3 w-full font-medium text-base items-center justify-between p-1 bg-muted mt-2 rounded-lg' key={_id}>
          <div className='flex gap-2 items-center col-span-2'>
            <LazyImage src={avatar || 'https://i.ibb.co/c8n7mZL/1623060744486.jpg'} height={100} width={100} className='h-10 w-10 overflow-hidden rounded-full border-primary border-2 shadow-md' alt={name} />
            <h2 className='font-medium text-base' onClick={() => handleCopy(name)} title={name}>{name?.length > 20 ? name.slice(0, 20) + '...' : name}</h2>
          </div>
          <p className={job?.length > 15 && "text-xs"}>{job}</p>

          <p className="text-xs" onClick={() => handleCopy(email)} onContextMenu={() => handleContextMenu(`mailto:${email}?subject=${encodeURIComponent("Type your Subject")}&body=${encodeURIComponent("Type email body")}`)} title={email}>{email?.length > 16 ? email.slice(0, 16) + '...' : email}</p>
          <p className="text-xs" onClick={() => handleCopy(number)} onContextMenu={() => handleContextMenu(`tel:${number}`)}>{number && number}</p>
          <p>{new Date(createdAt).toDateString()}</p>

          <select defaultValue={status} className='outline-none capitalize' onChange={(e) => handleUpdateUser(_id, { status: e.target.value })}>
            {statusOptions.map((statusOption) => (
              <option key={statusOption} defaultValue={status} value={statusOption}>{statusOption}</option>
            ))}
          </select>
          <div className='rounded-md flex overflow-hidden w-full'>
            <button onClick={() => handleUpdateUser(_id, { role: 'admin' })} className={`bg-fourth px-2 py-1 text-[10px] border-r-2 border-muted flex gap-1 items-center ${role === "admin" && 'bg-primary text-fourth'}`}><RiShieldUserFill /> Admin</button>
            <button onClick={() => handleUpdateUser(_id, { role: 'moderator' })} className={`bg-fourth px-2 py-1 text-[10px] rounded-r-md flex gap-1 items-center ${role === "moderator" && 'bg-primary text-fourth'}`}><RiShieldUserLine /> Moderator</button>
          </div>
          <div className='flex gap-5 col-span-1 items-center justify-evenly w-full text-right mr-auto'>
            <button onClick={() => handleDetailsButton(_id)} className="text-2xl" title="Details"><TbListDetails /></button>
            {/* <button onClick={() => navigate("update/" + _id)} className="text-2xl" title="Update"><RxUpdate /></button> */}
            <button onClick={() => handleDeleteUser(_id)} className="text-2xl text-red-600" title="Delete"><MdDeleteForever /></button>
          </div>
        </div>
      })}

    </div >
  );
};

export default EditUser;