import { RiMessage3Fill } from "react-icons/ri";
import React, { useState, useEffect } from 'react';
import { useCheckIsWeekendMutation, useGetIsWeekendQuery, useRequestForAttendanceMutation } from "@/redux/features/attendance/attendanceApi";
import { toast } from "@/components/ui/use-toast";
import { decryptDataFromStore, encryptDataAndStore } from "@/utility/encryptAnDycript";

// Sample Quranic verses for different scenarios
const weekendVerses = [
    "And He has made the night for rest, and the day for giving sight. [Quran, 25:47]",
    "And We made your sleep for rest. [Quran, 78:9]",
    "So eat and drink and be grateful to Allah. [Quran, 16:114]",
    "Verily, in the heavens and the earth are signs for those who believe. [Quran, 45:3]",
    "It is He who created for you all that is on earth. [Quran, 2:29]",
    "And remember Allah much so that you may be successful. [Quran, 62:10]",
    "And We have made for you therein means of living. [Quran, 15:20]",
    "Indeed, your Lord is Allah, who created the heavens and the earth in six days. [Quran, 7:54]",
    "He created the sun, moon, and stars, all subjected to His command. [Quran, 16:12]",
    "So, take time to relax and reflect upon His signs. [Quran, 51:47]",
    "And of His signs is that He created for you from yourselves mates that you may find tranquility in them. [Quran, 30:21]",
    "And We created you in pairs. [Quran, 78:8]",
    "Travel through the land and observe how He began creation. [Quran, 29:20]",
    "He it is Who enables you to travel through land and sea. [Quran, 10:22]",
    "Indeed, in the remembrance of Allah do hearts find rest. [Quran, 13:28]",
    "And when you have completed your prayer, remember Allah. [Quran, 4:103]",
    "He gives wisdom to whom He wills, and whoever has been given wisdom has certainly been given much good. [Quran, 2:269]",
    "Say, 'Travel through the earth and observe the end of those who came before.' [Quran, 30:42]",
    "And Allah has made for you from your homes a place of rest. [Quran, 16:80]",
    "So be patient. Indeed, the promise of Allah is truth. [Quran, 30:60]"
];

const absentVerses = [
    "Indeed, with hardship comes ease. [Quran, 94:6]",
    "And seek help through patience and prayer. [Quran, 2:45]",
    "Do not lose hope, nor be sad. [Quran, 3:139]",
    "Verily, Allah is with those who are patient. [Quran, 2:153]",
    "So be patient. Indeed, the promise of Allah is truth. [Quran, 30:60]",
    "Allah does not burden a soul beyond that it can bear. [Quran, 2:286]",
    "And whoever fears Allah – He will make for him a way out. [Quran, 65:2]",
    "And Allah is the best of providers. [Quran, 62:11]",
    "Surely, Allah loves those who are patient. [Quran, 3:146]",
    "Say, 'Nothing will happen to us except what Allah has decreed for us.' [Quran, 9:51]"
];

const presentVerses = [
    "So whoever does an atom’s weight of good will see it. [Quran, 99:7]",
    "Whoever does righteousness, it is for his own soul. [Quran, 41:46]",
    "And He found you lost and guided [you]. [Quran, 93:7]",
    "And do good; indeed, Allah loves the doers of good. [Quran, 2:195]",
    "For indeed, it is We who guide. [Quran, 92:12]",
    "And whoever strives only strives for himself. [Quran, 29:6]",
    "And establish prayer and give zakat. [Quran, 2:43]"
];

// Utility function to randomly pick a verse from an array
const getRandomVerse = (verses, previousVerse) => {
    let randomVerse;
    do {
        randomVerse = verses[Math.floor(Math.random() * verses.length)];
    } while (randomVerse === previousVerse); // Ensure it doesn't repeat the same verse consecutively
    return randomVerse;
};

const AttendanceBanner = ({ todaysReport, user, isAdmin }) => {
    const { data: isWeekendChecking } = useGetIsWeekendQuery();
    console.log("🚀 ~ AttendanceBanner ~ isWeekendChecking:", isWeekendChecking?.data?.isWeekend)
    const [requestForAttendance] = useRequestForAttendanceMutation();
    const [weekend, setWeekend] = useState(null);
    const { present } = todaysReport;
    const [verse, setVerse] = useState('');
    console.log("🚀 ~ AttendanceBanner ~ weekend:", weekend)
    const today = new Date()
    const [isSameDate, setIsSameDate] = useState(false)


    // Set relevant verse based on the attendance status
    const handleDynamicVerse = () => {
        let selectedVerse;
        if (weekend) {
            selectedVerse = getRandomVerse(weekendVerses, verse);
        } else if (!present) {
            selectedVerse = getRandomVerse(absentVerses, verse);
        } else {
            selectedVerse = getRandomVerse(presentVerses, verse);
        }
        setVerse(selectedVerse);
    };



    const handleRequest = async () => {
        if (user?._id && !isSameDate) {
            const result = await requestForAttendance({ user_id: user?._id }).unwrap()
            if (result?.success) {
                encryptDataAndStore('requestAt', result?.data)
                setIsSameDate(true)
                toast({ title: 'Entry Time: ' + result?.data?.entry_time, description: result?.message })
            } else {
                toast({ variant: 'destructive', title: result?.message })
            }
        }

    }


    // Detect if today is the weekend (Saturday or Sunday)
    const getWeekend = async () => {
        const isWeekend = isWeekendChecking?.data?.isWeekend
        if (isWeekend) {
            setWeekend(isWeekend)
            toast({ className: 'bg-blue-500 text-white', title: isWeekendChecking?.message })
        } else {
            setWeekend(isWeekend)
            toast({ variant: 'destructive', title: isWeekendChecking?.message })
        }
    }
    useEffect(() => {
        if (isWeekendChecking) {
            setWeekend(isWeekendChecking?.data?.isWeekend)
            console.log("weekend: ", weekend, isWeekendChecking?.data?.isWeekend)
        }
        const day = today.getDay(); // 0 = Sunday, 6 = Saturday
        if (Object.keys(todaysReport).length === 0) {
            const req = decryptDataFromStore('requestAt') || {}
            if (req?.date) setIsSameDate(new Date(req?.date).toISOString().split('T')[0] === today.toISOString().split('T')[0])
            else localStorage.removeItem('requestAt')

            if (weekend !== null && !isSameDate) getWeekend();
        }
        if (day === 5) {
            setWeekend(true);
        } else {
            setWeekend(false);
        }

    }, [todaysReport, isWeekendChecking]);

    useEffect(() => {
        if (isWeekendChecking && weekend !== isWeekendChecking?.data?.isWeekend) {
            setWeekend(isWeekendChecking?.data?.isWeekend);
        }
    }, [isWeekendChecking]);

    useEffect(() => {
        if (!verse) {
            handleDynamicVerse();
        }
    }, [weekend, present]);

    return (
        <div
            className={`w-full mx-auto p-4 rounded-lg shadow-lg ${weekend ? 'bg-blue-100' : present ? 'bg-green-100' : 'bg-red-100'
                } flex flex-col gap-4 lg:flex-row items-center justify-between`}
        >
            <div className="flex flex-col">
                <h2 className={`text-lg font-bold ${weekend ? 'text-blue-800' : present ? 'text-green-800' : 'text-red-800'}`}>
                    Hey {user?.name || "User"}, {weekend ? 'It’s the weekend!' : present ? 'You are present today!' : 'You are absent today!'}
                </h2>

                {weekend ? (
                    <>
                        <p className="text-gray-700">
                            Enjoy your weekend! Take time to relax, recharge, and spend time with your family.
                        </p>
                        <p className="text-gray-600 italic mt-2">
                            {verse}
                        </p>
                    </>
                ) : present ? (
                    <>
                        <p className="text-gray-700">
                            Good job! Keep up the consistent attendance.
                        </p>
                        <p className="text-gray-600 italic mt-2">
                            {verse}
                        </p>
                    </>
                ) : (
                    <>
                        <p className="text-gray-700">
                            You have been marked absent today. Please ensure you notify your supervisor if needed.
                        </p>
                        <p className="text-gray-600 italic mt-2">
                            {verse}
                        </p>
                    </>
                )}
            </div>

            {(!weekend && !present && !isAdmin) && (
                <button
                    className={` ml-auto lg:ml-4  iconButton  text-nowrap  rounded-lg shadow transition duration-300 ${isSameDate ? 'bg-muted border-thardary text-gray-500' : 'btn-primary'} `}
                    onClick={() => handleRequest()}
                    disabled={isSameDate && !present}
                >
                    <RiMessage3Fill />
                    {isSameDate ? 'Request Pending' : 'Request Attendance'}
                </button>
            )}
        </div>
    );
};

export default AttendanceBanner;
