import { MdDelete } from "react-icons/md";
import { useGetAllUsersQuery } from '@/redux/features/auth/authApi';
import React, { useEffect, useState } from 'react';

import { useDispatch } from 'react-redux';
import SearchBar from "@/component/searchBar/searchBar";
import { useDeleteAttendeeMutation, useGetAllUserMonthlyAttendanceQuery, usePostAttendeeMutation, useUpdateAttendeeMutation } from "@/redux/features/attendance/attendanceApi";
import Loading from "@/component/Loading/Loading";
import { toast } from "@/components/ui/use-toast";
import useHandleCopy from "@/utility/handleCopy";
import { Link } from "react-router-dom";
import DeviderText from '@/component/Devider/DeviderText';
import LazyImage from '@/component/LazyLoader/LazyImage';
import { AiFillPlusCircle } from "react-icons/ai";

const MonthlyPresents = () => {
    const { handleCopy } = useHandleCopy()
    const today = new Date().toISOString().split('T')[0]
    const [date, setDate] = useState(undefined);
    const { data: tAttendees = [], isLoading, refetch } = useGetAllUserMonthlyAttendanceQuery(date || '');
    console.log("🚀 ~ MonthlyPresents ~ tAttendees:", tAttendees)
    const [postAttendance] = usePostAttendeeMutation()
    const [updateAttendance] = useUpdateAttendeeMutation()
    const [deleteAttendance] = useDeleteAttendeeMutation()

    const [allAttendees, setAllAttendees] = useState(tAttendees?.data || [])

    const [presentsTypes, setPresentsType] = useState('presents')
    const [all, setAll] = useState([])
    const timeoutRef = React.useRef(null);
    const [isEditing, setIsEditing] = useState(false);




    const handleToast = (variant, msg) => {
        if (msg) toast({
            variant: variant ? 'default' : 'destructive',
            title: msg
        })
    }

    const handlePostAttendance = async (data, date) => {

        const body = data?.map(u => ({ user_id: u?._id }))
        const result = await postAttendance({ date, body })
        if (result?.data?.success || !result?.data?.success) {
            refetch()
            setPresentsType('presents')
        }
    }

    const handleDelete = async (date, user_id) => {

        const result = await deleteAttendance({ date, user_id }).unwrap()
        if (result?.success || !result?.success) handleToast(result?.success, result?.message)

    }


    const handleDoubleClick = (id, date) => {
        setIsEditing({ id, date });
    };

    const handleBlur = async (text, dbTime, id, date) => {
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

    useEffect(() => {
        if ((!tAttendees?.success || tAttendees?.success) && tAttendees?.message) if (Array.isArray(tAttendees?.data)) handleToast(tAttendees?.success, tAttendees?.message)
        if (Array.isArray(tAttendees?.data)) {
            setAllAttendees(tAttendees?.data)
        }
    }, [tAttendees])

    if (isLoading) return <Loading />

    return (
        <div>

            <div className='flex flex-wrap gap-2 md:gap-4 justify-end mb-3'>
                <Link to={'./../'}
                    className="text-xs iconButton text-primary p-3 rounded-md bg-muted"
                >
                    Attendance by Date
                </Link>

                <input
                    // onChange={handleData}
                    type="month"
                    onChange={(e) => setDate(e.target.value)}
                    className="text-xs iconButton text-primary p-3 rounded-md bg-muted "
                    defaultValue={today.slice(0, 7)}
                    max={today.slice(0, 7)}
                    min="2024-01"
                />



                <select defaultChecked={presentsTypes} onChange={(e) => setPresentsType(e.target.value)} type="button" className=" text-xs iconButton text-primary p-3 rounded-md bg-muted capitalize">
                    <option value="presents">presents</option>
                    <option value="absents">absents</option>
                </select>


            </div>

            <SearchBar data={all || []} placeholder={['Name', ' job']} setData={setAllAttendees} searchTypes={['name', 'job']} />

            <div className="w-full dark:bg-gray-800  mt-2 rounded-md pb-1 relative overflow-x-auto">
                <div className="grid grid-cols-6 mb-6 gap-3 min-w-[900px] font-medium justify-between rounded-md text-base items-center p-3 bg-primary text-white">
                    <p className="col-span-2">Name</p>
                    <p>Designation</p>
                    <p>{presentsTypes === 'presents' ? 'Entry Time' : 'Number'}</p>
                    <p>Status</p>
                    <p className="ml-auto pr-2">Action</p>
                </div>

                {allAttendees?.map(({ date, presents, absents }, idx) => (
                    <React.Fragment key={idx} >
                        <DeviderText text={date} outSideBorder={"mt-9 text-primary"} />
                        {(presentsTypes === 'presents' ? presents : absents).map(({ _id, avatar, name, job, presents, number, entry_time }, index) => (
                            <div className={`grid grid-cols-6  gap-3 min-w-[900px] font-medium text-base items-center justify-between px-2  mt-1 rounded-sm ${presents ? 'bg-green-50' : 'bg-red-50'}`} key={index}>
                                <div className="flex gap-2 items-center col-span-2">
                                    <LazyImage
                                        src={avatar || 'https://i.ibb.co/c8n7mZL/1623060744486.jpg'}
                                        className="h-10 w-10 rounded-md border-primary border-2 shadow-md"
                                    />
                                    <h2 className="font-medium text-base">{name}</h2>
                                </div>

                                <p className={job?.length > 15 ? 'text-xs' : ''}>{job}</p>
                                <p>{entry_time ?

                                    <span className="flex gap-2 justify-between ">
                                        {/* <b>Entry Time:</b> */}
                                        <span
                                            contentEditable={isEditing?.id === _id && isEditing?.date === date}
                                            onDoubleClick={() => handleDoubleClick(_id, date)}
                                            onBlur={(e) => handleBlur(e.target.textContent, entry_time, _id, date)}
                                            suppressContentEditableWarning={true}
                                            title={(isEditing?.id !== _id && isEditing?.date !== date) && "Double Click to update entry time"}
                                            className={(isEditing.id === _id && isEditing?.date === date) ? 'border border-thardary focus:outline-thardary px-2 rounded ' : ''}
                                        >
                                            {entry_time}
                                        </span>
                                    </span>

                                    : <a href={"tel:" + number} onClick={() => handleCopy(number)}>{number}</a>}</p>
                                <p>{presents ? 'Present' : 'Absent'}</p>
                                {presents ? <MdDelete onClick={() => handleDelete(date, _id)} className="ml-auto pr-2 text-2xl text-red-600 cursor-pointer" /> : <AiFillPlusCircle onClick={() => handlePostAttendance([{ _id }], date)} className="text-primary ml-auto pr-2 text-2xl cursor-pointer" />}
                            </div>
                        ))}

                        {(presentsTypes === 'presents' ? presents : absents).length === 0 && 'No data found in ' + date}
                    </React.Fragment>
                ))}

                {tAttendees?.data?.length > 0 ? '' : "There is no Data Found !!!"}
            </div>



        </div >
    );
};

export default MonthlyPresents;