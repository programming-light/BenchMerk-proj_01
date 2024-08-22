import { AiTwotoneEdit } from "react-icons/ai";
import { MdDelete } from "react-icons/md";
import { BsCheckLg } from "react-icons/bs";
import LazyImage from '@/component/LazyLoader/LazyImage';
import CustomModal from '@/component/modal/CustomModal';
import { setAttendance, setAttendanceAll, setCheckedAttended } from '@/redux/features/attendance/attendanceSlice';
import { useGetAllUsersQuery } from '@/redux/features/auth/authApi';
import { closeModal } from '@/redux/features/tabsAndModal/modalSlice';
import React, { useEffect, useState } from 'react';
import { AiFillPlusCircle } from 'react-icons/ai';
import { FaUserPlus } from 'react-icons/fa';
import { useDispatch, useSelector } from 'react-redux';
import SearchBar from "@/component/searchBar/searchBar";
import { useDeleteAttendeeMutation, useGetAllAttendeeQuery, usePostAttendeeMutation, useUpdateAttendeeMutation } from "@/redux/features/attendance/attendanceApi";
import Loading from "@/component/Loading/Loading";
import { toast } from "@/components/ui/use-toast";
import useHandleCopy from "@/utility/handleCopy";
import { Link } from "react-router-dom";

const ManageAttendance = () => {
    const dispatch = useDispatch()
    const { handleCopy } = useHandleCopy()
    const { data: user = [] } = useGetAllUsersQuery()

    const [date, setDate] = useState(undefined);
    const { data: tAttendees = [], isLoading, refetch } = useGetAllAttendeeQuery(date || '');
    const [postAttendance] = usePostAttendeeMutation()
    const [updateAttendance] = useUpdateAttendeeMutation()
    const [deleteAttendance] = useDeleteAttendeeMutation()
    const members = user?.data?.map((u) => ({ _id: u?._id, name: u?.name, avatar: u?.avatar ? u?.avatar : 'https://i.ibb.co/GR2MfXf/vecteezy-hand-drawnman-avatar-profile-icon-for-social-networks.jpg' }))
    const { attended, checkedAttended } = useSelector((state) => state.attendance);
    const [allAttendees, setAllAttendees] = useState(tAttendees?.presents || [])
    const [presentsType, setPresentsType] = useState('presents')
    const [all, setAll] = useState([])
    const today = new Date().toISOString().split('T')[0]
    const timeoutRef = React.useRef(null);
    const [isEditing, setIsEditing] = useState(false);
    const [entryTime, setEntryTime] = useState('');

    const handleCheckBox = (e, data) => {
        const checked = e.target.checked
        const exist = checkedAttended?.find(v => v._id === data?._id)

        if (checked && !exist) dispatch(setCheckedAttended([...checkedAttended, data]))
        else if (!checked && exist) {
            const removed = checkedAttended?.filter(att => att?._id !== data?._id)
            dispatch(setCheckedAttended(removed))
        }
    }


    const handleToast = (variant, msg) => {
        if (msg) toast({
            variant: variant ? 'default' : 'destructive',
            title: msg
        })
    }
    const handleUsersPresents = (e) => {
        const selectedValue = e.target.value;

        switch (selectedValue) {
            case 'all':
                setAllAttendees(all);
                break;
            case 'absents':
                setAllAttendees(tAttendees?.absents);
                break;
            case 'presents':
                setAllAttendees(tAttendees?.presents);
                break;
            default:
                setAllAttendees(tAttendees?.presents);
                break;
        }

        setPresentsType(selectedValue);
    };

    const handleData = (e) => {
        const selectedDate = e.target.value;
        setDate(selectedDate);

        if (timeoutRef.current) {
            clearTimeout(timeoutRef.current);
        }

        timeoutRef.current = setTimeout(() => {
            refetch();
        }, 600);
    };
    const handlePostAttendance = async (data) => {
        const body = data?.map(u => ({ user_id: u?._id }))
        const conDate = date || today
        dispatch(closeModal("attendanceModal"));
        const result = await postAttendance({ date: conDate, body })
        if (result?.data?.success || !result?.data?.success) {
            refetch()
            dispatch(setCheckedAttended([]))
            setPresentsType('presents')
        }
    }
    const handleDelete = async (date, user_id) => {

        const result = await deleteAttendance({ date, user_id }).unwrap()
        if (result?.success || !result?.success) handleToast(result?.success, result?.message)

    }


    const handleDoubleClick = (id) => {
        setIsEditing(id);
    };

    const handleBlur = async (text, dbTime, id) => {
        console.log("🚀 ~ handleBlur ~ text, id:", text, id)
        setIsEditing(false);
        if (text.toLowerCase().trim() !== dbTime.toLowerCase().trim()) {
            const obj = {
                id, text, ...(date && { cDate: date })
            }
            console.log("🚀 ~ handleBlur ~ obj:", obj)
            const result = await updateAttendance({
                id, text, ...(date && { cDate: date })
            }).unwrap()
            if (result?.success || !result?.success) {
                handleToast(result?.success, result?.message)
            }
            console.log("🚀 ~ handleBlur ~ result:", result)

        }

    };

    useEffect(() => {
        if ((!tAttendees?.success || tAttendees?.success) && tAttendees?.message) if (Array.isArray(tAttendees?.presents)) handleToast(tAttendees?.success, tAttendees?.message)
        if (Array.isArray(tAttendees?.presents)) {
            setAllAttendees(tAttendees?.presents)
            setAll([...tAttendees?.presents, ...tAttendees?.absents])
        }
    }, [tAttendees])

    if (isLoading) return <Loading />

    return (
        <div>

            <div className='flex gap-4 justify-end mb-3'>
                <Link to={'monthly'}
                    className="text-xs iconButton text-primary p-3 rounded-md bg-muted"
                >
                    Attendance Monthly
                </Link>
                <CustomModal title={<p className="mr-7">Add Attendee</p>} id={"attendanceModal"} triggerText={<button type="button" className=" text-xs iconButton text-primary p-3 rounded-md bg-muted"><FaUserPlus />  Add Attendee</button>}
                    content={<div className="max-h-[500px] overflow-y-auto compScroll rounded-md">
                        <div className="flex justify-between mb-2 w-full">
                            {checkedAttended?.length > 0 && (
                                <button
                                    type="button"
                                    onClick={() => {
                                        const update = checkedAttended?.filter((checked) => !attended?.some((attend) => attend?._id === checked?._id));
                                        console.log("🚀 ~ ManageAttendance ~ update:", [...attended, ...update])
                                        dispatch(setAttendanceAll([...attended, ...update]));
                                        handlePostAttendance([...attended, ...update])
                                    }}
                                    className="btn-primary"
                                >
                                    Add Checked
                                </button>
                            )}
                            <button
                                type="button"
                                onClick={() => {
                                    dispatch(setAttendanceAll(members));
                                    handlePostAttendance(members)
                                }}
                                className="btn-primary ml-auto"
                            >
                                Select All
                            </button>
                        </div>

                        {members?.map(({ _id, name, avatar }) => <div key={_id} className="bg-muted rounded-md p-2 mb-2 flex gap-3 items-center">

                            <label className="flex items-center space-x-2 cursor-pointer">

                                <input type="checkbox" onChange={(e) => handleCheckBox(e, { _id, name, avatar })} className="hidden peer" />
                                <span className="w-5 h-5 inline-block border-2 border-gray-300 rounded-md peer-checked:bg-primary peer-checked:border-primary flex items-center justify-center">
                                    <BsCheckLg className="text-muted peer-checked:text-white transition-colors duration-200 ease-in-out" />
                                </span>
                            </label>



                            <LazyImage src={avatar} className="h-16 w-16 rounded-full border" />
                            <p className="text-sm font-medium">{name}</p>

                            <AiFillPlusCircle onClick={() => handlePostAttendance([{ _id }])} className="text-xl cursor-pointer text-primary ml-auto" />
                        </div>)}
                    </div>}
                />

                <input
                    onChange={handleData}
                    type="date"
                    className="text-xs iconButton text-primary p-3 rounded-md bg-muted"
                    defaultValue={today}
                    max={today}
                    min={"2024-01-01"}
                />


                <select
                    value={presentsType}
                    onChange={handleUsersPresents}
                    className="text-xs iconButton text-primary p-3 rounded-md bg-muted capitalize"
                >
                    <option value="presents">presents</option>
                    <option value="absents">absents</option>
                    <option value="all">all</option>
                </select>

            </div>

            <SearchBar data={all || []} placeholder={['Name', ' job']} setData={setAllAttendees} searchTypes={['name', 'job']} />

            <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-2 mt-10">
                {allAttendees?.map((ta, idx) => <div key={idx} className={`bg-gray-100/50  relative rounded-sm  flex flex-col gap-3   min-w-52    w-full border-2 ${!ta?.presents && 'border-thardary'}`} >
                    <div className="absolute right-1 top-1 cursor-pointer text-base z-10">
                        {ta?.presents ? <MdDelete onClick={() => handleDelete(date || today, ta?._id)} className="text-red-500" /> :
                            <AiFillPlusCircle onClick={() => handlePostAttendance([{ _id: ta?._id }])} className="text-primary" />
                        }
                    </div>
                    <div className="w-full flex justify-center relative">
                        <LazyImage
                            src={ta?.avatar || 'https://i.ibb.co/c8n7mZL/1623060744486.jpg'}
                            height={100}
                            width={100}
                            className="h-14 z-10 w-14 mt-2 relative  justify-items-center overflow-hidden rounded-full border-gray-300 border-2  bg-white "
                            alt={ta?.name}
                        />
                        <div className="border-y-2 py-[2px] top-1/2 border-gray-300 -translate-y-1/2 w-full absolute"></div>
                    </div>
                    <h1 className="text-sm font-semibold text-center text-gray-700">{ta?.name}</h1>


                    <div className="space-y-1 mb-2">
                        <p className="flex justify-between bg-white  px-2 border-y   gap-2">
                            <b>Designation:</b> <span className={ta?.job?.length > 20 && 'text-[10px]'}>{ta?.job?.length > 20 ? ta?.job?.slice(0, 20) + '...' : ta?.job || "Employer"}</span>
                        </p>
                        <div className="px-2">
                            {ta?.presents ? (
                                <span className="flex gap-2 justify-between ">
                                    <b>Entry Time:</b>
                                    <span
                                        contentEditable={isEditing === ta?._id}
                                        onDoubleClick={() => handleDoubleClick(ta?._id)}
                                        onBlur={(e) => handleBlur(e.target.textContent, ta?.entry_time, ta?._id)}
                                        suppressContentEditableWarning={true}
                                        className={isEditing === ta?._id ? 'border border-thardary focus:outline-thardary px-2 rounded ' : ''}
                                    >
                                        {ta?.entry_time}
                                    </span>
                                </span>
                            ) : (
                                <a
                                    className="flex justify-between gap-2"
                                    onClick={() => handleCopy(ta?.number)}
                                    href={"tel:" + ta?.number}
                                >
                                    <b>Phone:</b> {ta?.number}
                                </a>
                            )}
                        </div>

                    </div>

                </div>)}

                {allAttendees?.length < 1 && <p>{tAttendees?.message}</p>}
            </div>



        </div >
    );
};

export default ManageAttendance;