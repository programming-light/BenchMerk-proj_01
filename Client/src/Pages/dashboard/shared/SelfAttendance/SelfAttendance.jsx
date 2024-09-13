import { BsFillChatSquareQuoteFill } from "react-icons/bs";
import LazyImage from '@/component/LazyLoader/LazyImage';
import Loading from '@/component/Loading/Loading';
import { useFetchSingleUserMonthlyAttendanceMutation, useGetSingleUserMonthlyAttendanceQuery } from '@/redux/features/attendance/attendanceApi';
import React from 'react';
import { useSelector } from 'react-redux';
import AttendanceBanner from "./AttendanceBanner";
import { toast } from "@/components/ui/use-toast";

const SelfAttendance = () => {
    const { user } = useSelector((state) => state.authSlice);
    const date = new Date().toISOString()
    console.log("🚀 ~ SelfAttendance ~ date:", date)
    const [fetchData, { isLoading, data, error }] = useFetchSingleUserMonthlyAttendanceMutation();
    const [attendance, setAttendance] = React.useState(data?.data || [])
    const [todaysPresent, setTodaysPresent] = React.useState({})
    const [isEditing, setIsEditing] = React.useState(false);

    const fetchDataHelper = async () => {
        const result = await fetchData({ date, id: user?._id }).unwrap()
        console.log("🚀 ~ fetchDataHelper ~ result:", result)
        if (result?.success) {
            setAttendance(result?.data)
        } else {
            toast({ title: result?.message, variant: "destructive" })
        }
    }
    React.useEffect(() => {
        if (date && user?._id) {
            fetchDataHelper()
        }
    }, [user?._id]);

    React.useEffect(() => {
        setAttendance(data?.data)
        if (data?.data?.length > 0) {
            const todaysReport = data?.data?.find(u => u?.date === date?.split('T')[0]) || {}
            setTodaysPresent(todaysReport)
        }
    }, [data]);

    if (isLoading) return <Loading />

    return (<>
        <AttendanceBanner todaysReport={todaysPresent} user={user} />
        <div className="w-full dark:bg-gray-800 mt-2 rounded-md pb-1 relative overflow-x-auto">
            <div className="grid grid-cols-5 mb-6 gap-3 min-w-[900px] font-medium justify-between rounded-md text-base items-center p-3 bg-primary text-white">
                <p className="col-span-2">Name</p>
                <p>Date</p>
                <p>Entry Time</p>
                <p>Status</p>

            </div>



            {attendance?.map(({ _id, avatar, name, job, date, present, number, entry_time }, index) => (
                <div className={`grid grid-cols-5 gap-3 min-w-[900px] font-medium text-base items-center justify-between px-2  mt-1 rounded-sm ${present ? 'bg-green-50' : 'bg-red-50'}`} key={index}>
                    <div className="flex gap-2 items-center col-span-2">
                        <LazyImage
                            src={avatar || 'https://i.ibb.co/c8n7mZL/1623060744486.jpg'}
                            className="h-10 w-10 rounded-md border-primary border-2 shadow-md"
                        />
                        <h2 className="font-medium text-base">{name}</h2>
                    </div>

                    <p className={job?.length > 15 ? 'text-xs' : ''}>{date}</p>
                    <p>{entry_time &&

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
                        </span>}</p>
                    <p>{present ? 'Present' : 'Absent'}</p>
                    {/* {<BsFillChatSquareQuoteFill onClick={() => handlePostAttendance([{ _id }], date)} className="text-primary ml-auto pr-2 text-2xl cursor-pointer" />} */}
                </div>
            ))}

            {attendance?.length === 0 && 'No data found in ' + date}


        </div>
    </>);
};

export default SelfAttendance;
