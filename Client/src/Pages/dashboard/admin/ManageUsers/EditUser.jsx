import { HiClipboardCopy } from "react-icons/hi";
import { RiShieldUserFill, RiShieldUserLine } from "react-icons/ri";
import { MdAdminPanelSettings, MdDeleteForever } from "react-icons/md";
import { TbListDetails } from "react-icons/tb";
import { RxUpdate } from "react-icons/rx";
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from "react-redux";
import { useDeleteUserMutation, useGetAllUsersQuery, useUpdateUserMutation } from '@/redux/features/auth/authApi';
import { openModal } from "@/redux/features/tabsAndModal/modalSlice";
import { toast } from "@/components/ui/use-toast";
import CustomModal from "@/component/modal/CustomModal";
import SearchBar from "@/component/searchBar/searchBar";
import LazyImage from "@/component/LazyLoader/LazyImage";
import Loading from '@/component/Loading/Loading';
import useHandleCopy from "@/utility/handleCopy";
import { ToastAction } from "@radix-ui/react-toast";

const EditUser = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { handleCopy } = useHandleCopy();

  // Fetch all users from the API
  const { data: allUsers = [], isLoading } = useGetAllUsersQuery();
  console.log("🚀 ~ EditUser ~ allUsers:", allUsers)
  const [updateUser, { isLoading: updateLoading }] = useUpdateUserMutation();
  const [deleteUser, { isLoading: deleteLoading }] = useDeleteUserMutation();

  // Local state to manage users
  const [users, setUsers] = useState(allUsers?.data || []);

  const statusOptions = ["active", "inactive"];

  // Handle displaying the user details modal
  const handleDetailsButton = (id) => {
    dispatch(openModal('userDetailsModal'));
  };

  // Display toast messages based on success or failure
  const handleToast = (variant, msg) => {
    if (msg) {
      toast({
        variant: variant ? 'default' : 'destructive',
        title: msg
      });
    }
  };

  // Delete a user by ID
  const handleDeleteUser = async (id) => {
    toast({
      title: "Are you sure?",
      description: "Do you want to delete this user?",
      action: <ToastAction
        altText="Delete"
        onClick={async () => {
          try {
            const result = await deleteUser(id).unwrap();
            toast.dismiss();
            if (result.success || !result?.success) handleToast(result.success, result.message);
          } catch (error) {
            console.error("Failed to delete user:", error);
          }
        }}
        className="bg-thardary text-white px-3 py-1 rounded"
      >
        DELETE
      </ToastAction>,
    });
  };

  // Copy all specified fields to the clipboard
  const handleCopyAllItem = (field) => {
    const allFields = users?.map(user => user?.[field]);
    const structuredData = allFields?.filter(Boolean).join(', ');
    navigator.clipboard.writeText(structuredData);
    toast({ title: "Copied all " + field + 's', description: structuredData });
  };

  // Handle context menu actions for email and phone number links
  const handleContextMenu = (url) => {
    window.location.href = url;
  };

  // Update user role or status
  const handleUpdateUser = async (id, body) => {
    try {
      const result = await updateUser({ id, body }).unwrap();
      const field = Object.keys(body)[0];
      const value = body[field];
      if (result?.success) {
        toast({
          title: <p>User <span className="text-primary">{field}</span> updated to <span className="text-primary">{value}</span> successfully</p>
        });
      }
    } catch (error) {
      console.error("Failed to update user:", error);
    }
  };

  // Update users' state when new data is fetched
  useEffect(() => {
    setUsers(allUsers?.data);
  }, [allUsers]);

  // Display loading state if necessary
  if (isLoading || updateLoading) {
    return <Loading />;
  }

  return (
    <div>
      {/* Modal for displaying user details */}
      <CustomModal id={'userDetailsModal'} content={<p>Details Modal Coming Soon</p>} />

      {/* Search bar for filtering users */}
      <SearchBar
        data={allUsers?.data || []}
        setData={setUsers}
        searchTypes={['email', 'number', 'name', 'role', 'status']}
        placeholder="Name, Email, Number, Role or Status"
      />

      <div className="overflow-x-auto">
        {/* Header row for the user table */}
        <div className='grid grid-cols-9 gap-3 min-w-[1200px] overflow-x-auto w-full font-medium text-base items-center p-3 bg-primary mt-2 rounded-lg text-white'>
          <div className='col-span-2 cursor min-w-[1000px]'>
            <h2>Name</h2>
          </div>
          <p>Designation</p>
          <p title="Click to Copy All Emails" className="cursor-pointer flex gap-1 items-center" onClick={() => handleCopyAllItem('email')}><HiClipboardCopy size={16} /> Email</p>
          <p title="Click to Copy All Numbers" className="cursor-pointer flex gap-1 items-center" onClick={() => handleCopyAllItem('number')}><HiClipboardCopy size={16} /> Number</p>
          <p>Membership Date</p>
          <p>Status</p>
          <p className="min-w-[145px]">Role</p>

          <div className='col-span-1 flex justify-center'>
            <p>Action</p>
          </div>
        </div>

        {/* User rows */}
        {users?.map((user) => {
          const { name, avatar, job, email, phone, description, role, _id, status, createdAt } = user;
          return (
            <div
              className='grid grid-cols-9 min-w-[1200px] overflow-x-auto gap-3 w-full font-medium text-base items-center justify-between p-1 bg-muted mt-2 rounded-lg'
              key={_id}
            >
              {/* User's name and avatar */}
              <div className='flex gap-2 items-center col-span-2'>
                <LazyImage
                  src={avatar || 'https://i.ibb.co/c8n7mZL/1623060744486.jpg'}
                  height={100}
                  width={100}
                  className='h-10 w-10 overflow-hidden rounded-full border-primary border-2 shadow-md'
                  alt={name}
                />
                <h2
                  className='font-medium text-base cursor-pointer'
                  onClick={() => handleCopy(name)}
                  title={name}
                >
                  {name?.length > 20 ? name.slice(0, 20) + '...' : name}
                </h2>
              </div>

              {/* User's job title */}
              <p className={job?.length > 15 && "text-xs"}>{job}</p>

              {/* User's email with copy and context menu options */}
              <p
                className="text-xs cursor-pointer"
                onClick={() => handleCopy(email)}
                onContextMenu={() => handleContextMenu(`mailto:${email}?subject=${encodeURIComponent("Type your Subject")}&body=${encodeURIComponent("Type email body")}`)}
                title={email}
              >
                {email?.length > 16 ? email.slice(0, 16) + '...' : email}
              </p>

              {/* User's phone number with copy and context menu options */}
              <p
                className="text-xs cursor-pointer"
                onClick={() => handleCopy(phone)}
                onContextMenu={() => handleContextMenu(`tel:${phone}`)}
              >
                {phone}
              </p>

              {/* Membership date */}
              <p>{new Date(createdAt).toDateString()}</p>

              {/* Status dropdown */}
              <select
                defaultValue={status}
                className='outline-none capitalize'
                onChange={(e) => handleUpdateUser(_id, { status: e.target.value })}
              >
                {statusOptions.map((statusOption) => (
                  <option key={statusOption} value={statusOption}>{statusOption}</option>
                ))}
              </select>

              {/* Role update buttons */}
              <div className='rounded-md flex overflow-hidden min-w-[145px] w-full'>
                <button
                  onClick={() => handleUpdateUser(_id, { role: 'admin' })}
                  className={`bg-fourth px-2 py-1 text-[10px] border-r-2 border-muted flex gap-1 items-center ${role === "admin" && 'bg-primary text-fourth'}`}
                >
                  <RiShieldUserFill /> Admin
                </button>
                <button
                  onClick={() => handleUpdateUser(_id, { role: 'moderator' })}
                  className={`bg-fourth px-2 py-1 text-[10px] rounded-r-md flex gap-1 items-center ${role === "moderator" && 'bg-primary text-fourth'}`}
                >
                  <RiShieldUserLine /> Moderator
                </button>
              </div>

              {/* Action buttons for user details and deletion */}
              <div className='flex gap-5 col-span-1 items-center justify-evenly w-full text-right mr-auto'>
                <button
                  onClick={() => handleDetailsButton(_id)}
                  className="text-2xl"
                  title="Details"
                >
                  <TbListDetails />
                </button>
                <button
                  onClick={() => handleDeleteUser(_id)}
                  className="text-[22px] text-red-600"
                  title="Delete User"
                >
                  <MdDeleteForever />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default EditUser;
