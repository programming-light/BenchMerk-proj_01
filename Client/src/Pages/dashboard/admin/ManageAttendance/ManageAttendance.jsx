import { MdAutoDelete } from "react-icons/md";
import { FaCalendarAlt } from "react-icons/fa";
import { IoToday } from "react-icons/io5";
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
import { useCheckIsWeekendMutation, useDeleteAttendanceSheetMutation, useDeleteAttendeeMutation, useGetAllAttendeeQuery, useGetIsWeekendQuery, usePostAttendeeMutation, useSetTodayWeekendMutation, useUpdateAttendeeMutation } from "@/redux/features/attendance/attendanceApi";
import Loading from "@/component/Loading/Loading";
import { toast } from "@/components/ui/use-toast";
import useHandleCopy from "@/utility/handleCopy";
import { Link } from "react-router-dom";
import DeviderText from "@/component/Devider/DeviderText";
import AttendanceBanner from "../../shared/SelfAttendance/AttendanceBanner";
import ToastConfirmation from "@/component/confirmToast/ToastConfirm";

const ManageAttendance = () => {
    const dispatch = useDispatch()
    const { user: maintenance } = useSelector((state) => state.authSlice);
    const { handleCopy } = useHandleCopy()
    const { data: user = [] } = useGetAllUsersQuery()
    const [setWeekendToday] = useSetTodayWeekendMutation()
    const [date, setDate] = useState(undefined);
    const { data: isWeekendChecking } = useGetIsWeekendQuery(date);
    const { data: tAttendees = [], isLoading, refetch } = useGetAllAttendeeQuery(date || '');
    const [postAttendance] = usePostAttendeeMutation()
    const [deleteAttendanceSheet] = useDeleteAttendanceSheetMutation()
    const [updateAttendance] = useUpdateAttendeeMutation()
    const [deleteAttendance] = useDeleteAttendeeMutation()
    const members = user?.data
        ?.filter((u) => u?.job)
        ?.map((u) => ({
            _id: u?._id,
            name: u?.name,
            avatar: u?.avatar || 'https://i.ibb.co/GR2MfXf/vecteezy-hand-drawnman-avatar-profile-icon-for-social-networks.jpg',
        }));

    const { attended, checkedAttended } = useSelector((state) => state.attendance);
    const [allAttendees, setAllAttendees] = useState(tAttendees?.presents || [])
    const [maintenancePresent, setMaintenancePresent] = useState(tAttendees?.presents?.find(u => u?._id === maintenance?._id) || {})

    const [isWeekend, setIsWeekend] = useState(isWeekendChecking?.data?.isWeekend || null)
    const [presentsType, setPresentsType] = useState('presents')
    const [all, setAll] = useState([])
    const today = new Date().toISOString().split('T')[0]
    const timeoutRef = React.useRef(null);
    const [isEditing, setIsEditing] = useState(false);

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
            case 'requests':
                setAllAttendees(tAttendees?.requests);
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
        setIsEditing(false);
        if (text.toLowerCase().trim() !== dbTime.toLowerCase().trim()) {
            const result = await updateAttendance({
                id, text, ...(date && { cDate: date })
            }).unwrap()
            if (result?.success || !result?.success) {
                handleToast(result?.success, result?.message)
            }

        }

    };

    const handleSetWeekend = async () => {
        ToastConfirmation({
            title: "Are you sure?",
            description: isWeekend ? 'Remove this date from weekends? 🤔' : "Set this date as a weekend? 🤔 , Setting as weekend will delete all attendance data.",
            confirmText: isWeekend ? "DELETE" : 'CONFIRM',
            onConfirm: async () => {
                const result = await setWeekendToday((date || today) && { date: date || today, method: isWeekend ? 'delete' : 'add' }).unwrap()
                if (result?.success) {
                    setIsWeekend(result?.data?.isWeekend)
                    toast({ title: result?.message })
                } else toast({ variant: 'destructive', title: result?.message })

                return result
            },

        });
    };
    const handleDeleteAttendanceSheet = async () => {
        ToastConfirmation({
            title: "Are you sure?",
            description: 'Delete Attendance Sheet ? 🤔',
            confirmText: "DELETE",
            onConfirm: async () => {
                const result = await deleteAttendanceSheet((date || today) && { date: date || today }).unwrap()
                if (result?.success) {
                    toast({ title: result?.message })
                } else toast({ variant: 'destructive', title: result?.message })

                return result
            },

        });
    };



    useEffect(() => {
        if ((!tAttendees?.success || tAttendees?.success) && tAttendees?.message) if (Array.isArray(tAttendees?.presents)) handleToast(tAttendees?.success, tAttendees?.message)
        if (Array.isArray(tAttendees?.presents)) {
            setAllAttendees(tAttendees?.presents, ...(tAttendees?.requests || []))
            setMaintenancePresent(tAttendees?.presents?.find(u => u?._id === maintenance?._id))
            console.log("maintenancePresent: ", tAttendees?.presents?.find(u => u?._id === maintenance?._id))
            setAll([...tAttendees?.presents, ...tAttendees?.absents, ...(tAttendees?.requests || [])])
        }
    }, [tAttendees])

    const handleCheckIsWeekend = async () => {

        if (isWeekend === null || (isWeekend?.date && new Date(isWeekend?.date).toISOString().split('T')[0] !== date)) {
            const checkIsWeekend = isWeekendChecking?.data?.isWeekend
            if (checkIsWeekend) {
                setIsWeekend(isWeekendChecking?.data)
                if (new Date(result?.data?.date)?.toISOString().split('T')[0] === (date?.toISOString().split('T')[0] || today)) {
                    toast({ className: 'bg-blue-500 text-white', title: isWeekendChecking?.message })
                }
            } else {
                if (isWeekendChecking?.message?.includes('not a weekend day')) setIsWeekend(false)

                toast({ variant: 'destructive', title: isWeekendChecking?.message })
            }
        }
    }
    useEffect(() => {
        if (isWeekend === null) {
            handleCheckIsWeekend()
        }
    }, [date, today, isWeekendChecking])

    console.log("object", maintenancePresent)

    if (isLoading) return <Loading />
    return (
        <div>
            {(date === today || date === undefined) && <AttendanceBanner user={user} todaysReport={maintenancePresent} isAdmin={true} />}
            <div className="overflow-x-auto showCompScroll my-3 px-4 pt-4 shadow-md lg:shadow-none rounded-md">
                <div className='flex  flex-wrap   gap-4 justify-center lg:justify-end mb-3'>

                    <button title="Delete Attendance Sheet of Entire Day !!!" onClick={handleDeleteAttendanceSheet}
                        className="text-xs iconButton text-thardary border-thardary p-3 rounded-md bg-muted shadow-md"
                    ><MdAutoDelete /> Delete</button>
                    <button onClick={handleSetWeekend}
                        className="text-xs iconButton text-primary p-3 rounded-md bg-muted shadow-md"
                    >
                        <IoToday />  {isWeekend ? 'Remove' : 'Set'} weekend
                    </button>
                    <Link to={'monthly'}
                        className="text-xs shadow-md iconButton text-primary p-3 rounded-md bg-muted"
                    >
                        <FaCalendarAlt />  Attendance Monthly
                    </Link>
                    <CustomModal title={<p className="mr-7">Add Attendee</p>} id={"attendanceModal"} triggerText={<><span className=" text-xs iconButton text-primary p-3 rounded-md bg-muted shadow-md"><FaUserPlus />  Add Attendee</span></>}
                        content={<div className="max-h-[500px] overflow-y-auto compScroll rounded-md">
                            <div className="flex justify-between mb-2 w-full">
                                {checkedAttended?.length > 0 && (
                                    <button
                                        type="button"
                                        onClick={() => {
                                            const update = checkedAttended?.filter((checked) => !attended?.some((attend) => attend?._id === checked?._id));
                                            dispatch(setAttendanceAll([...attended, ...update]));
                                            handlePostAttendance([...attended, ...update])
                                        }}
                                        className="btn-primary shadow-md"
                                    >
                                        Add Checked
                                    </button>
                                )}
                                {members?.length > 0 ? <button
                                    type="button"
                                    onClick={() => {
                                        dispatch(setAttendanceAll(members));
                                        handlePostAttendance(members)
                                    }}
                                    className="btn-primary ml-auto"
                                >
                                    Select All
                                </button> : 'No Members list found'}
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
                        className="text-xs iconButton text-primary p-3 rounded-md bg-muted shadow-md"
                        defaultValue={today}
                        max={today}
                        min={"2024-01-01"}
                    />


                    <select
                        value={presentsType}
                        onChange={handleUsersPresents}
                        className="text-xs iconButton text-primary p-3 rounded-md bg-muted capitalize shadow-md"
                    >
                        <option value="presents">presents</option>
                        <option value="absents">absents</option>
                        <option value="requests">requests</option>
                        <option value="all">all</option>
                    </select>

                </div>
            </div>
            <SearchBar data={all || []} placeholder={['Name', ' job']} setData={setAllAttendees} searchTypes={['name', 'job']} />

            <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-2 mt-10">
                {allAttendees?.map((ta, idx) => <div key={idx} className={`bg-gray-100/50  relative rounded-sm  flex flex-col gap-3   min-w-52    w-full border-2 ${ta?.request ? 'border-amber-500' : !ta?.presents ? 'border-thardary' : ''}`} >
                    <div className="absolute right-1 top-1 cursor-pointer text-base z-10">
                        {ta?.presents ? <MdDelete onClick={() => handleDelete(date || today, ta?._id)} className="text-red-500" /> :
                            <AiFillPlusCircle onClick={() => handlePostAttendance([{ _id: ta?._id }])} className="text-primary" />
                        }
                    </div>
                    {ta?.request && <p className="-rotate-90 font-bold text-base text-amber-300 absolute  top-10 z-30 -left-7">REQUESTED</p>}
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
                            <b>Designation:</b> <span className={ta?.job ? ta?.job?.length > 20 && 'text-[10px]' : ''}>{ta?.job?.length > 20 ? ta?.job?.slice(0, 20) + '...' : ta?.job || "Employer"}</span>
                        </p>
                        <div className="px-2">
                            {(ta?.presents || ta?.request) ? (
                                <span className="flex gap-2 justify-between ">
                                    <b>Entry Time:</b>
                                    <span
                                        contentEditable={isEditing === ta?._id && !ta?.request}
                                        onDoubleClick={() => !ta?.request && handleDoubleClick(ta?._id)}
                                        onBlur={(e) => !ta?.request && handleBlur(e.target.textContent, ta?.entry_time, ta?._id)}
                                        suppressContentEditableWarning={!ta?.request && true}
                                        title={(isEditing !== ta?._id && !ta?.request) && "Double Click to update entry time"}
                                        className={isEditing === ta?._id ? 'border border-thardary focus:outline-thardary px-2 rounded ' : ' cursor-pointer'}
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





                {allAttendees?.length < 1 && <p>{tAttendees?.message || 'No attendance Sheet || Deleted Attendance'}</p>}
            </div >

            {tAttendees?.requests?.length > 0 && <DeviderText text={"Recent Requests"} outSideBorder={"mt-10"} />}

            {
                (presentsType !== 'all' || presentsType !== 'requests') && tAttendees?.requests?.map((ta, idx) => <div key={idx} className={`bg-gray-100/50  max-w-80 relative rounded-sm  flex flex-col gap-3   min-w-52    w-full border-2 ${ta?.request ? 'border-amber-500' : !ta?.presents ? 'border-thardary' : ''}`} >
                    <div className="absolute right-1 top-1 cursor-pointer text-base z-10">
                        <AiFillPlusCircle onClick={() => handlePostAttendance([{ _id: ta?._id }])} className="text-primary" />
                    </div>
                    {ta?.request && <p className="-rotate-90 font-bold text-base text-amber-300 absolute  top-10 z-30 -left-7">REQUESTED</p>}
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
                            <b>Designation:</b> <span className={ta?.job ? ta?.job?.length > 20 && 'text-[10px]' : ''}>{ta?.job?.length > 20 ? ta?.job?.slice(0, 20) + '...' : ta?.job || "Employer"}</span>
                        </p>
                        <div className="px-2">
                            {(ta?.presents || ta?.request) ? (
                                <span className="flex gap-2 justify-between ">
                                    <b>Entry Time:</b>
                                    <span>
                                        {ta?.entry_time}
                                    </span>
                                </span>
                            ) : (
                                <a className="flex justify-between gap-2">
                                    <b> Phone:</b> {ta?.number}
                                </a>
                            )}
                        </div>

                    </div>

                </div>)
            }

        </div >
    );
};

export default ManageAttendance;