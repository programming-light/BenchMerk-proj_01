const Attendee = require("../schemas/attendanceSchema");
const moment = require("moment");
const User = require("../schemas/userSchema");

// gate routes
exports.getAttendees = async (req, res) => {
    const { cDate } = req.query;
    const date = cDate ? moment(cDate).format('YYYY-MM-DD') : moment().format('YYYY-MM-DD');

    try {
        // Find today's attendance record and populate the fields
        const attendance = await Attendee.findOne({ date })
            .populate({
                path: 'presents.user_id',
                match: { job: { $exists: true } },
                select: '-password -tempPassword'
            })
            .populate({
                path: 'absents',
                match: { job: { $exists: true } },
                select: '-password -tempPassword'
            });
        console.log("🚀 ~ exports.getAttendees= ~ attendance:", attendance)

        if (!attendance) {
            return res.status(200).json({ success: false, message: "No Attendance Sheet found for " + date, presents: [], absents: [] });
        }

        const presents = attendance.presents
            .map(entry => ({
                ...entry.user_id.toObject(),
                entry_time: entry.entry_time,
                presents: true
            }))
            .sort((a, b) => new Date(b.entry_time) - new Date(a.entry_time));

        const absents = attendance.absents;

        res.status(200).json({ success: true, message: 'Found Attendance Data...', presents, absents });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Internal server error" });
    }
};


exports.getAllUsersMonthlyAttendees = async (req, res) => {
    const { date } = req.query;
    const startDate = moment(date).startOf('month').format('YYYY-MM-DD');
    const endDate = moment(date).endOf('month').format('YYYY-MM-DD');

    try {
        const attendanceRecords = await Attendee.find({
            date: { $gte: startDate, $lte: endDate }
        })
            .populate({
                path: 'presents.user_id',
                match: { job: { $exists: true } },
                select: '-password -tempPassword'
            })
            .populate({
                path: 'absents',
                match: { job: { $exists: true } },
                select: '-password -tempPassword'
            });
        console.log("🚀 ~ exports.getAllUsersMonthlyAttendees= ~ attendanceRecords:", attendanceRecords)

        if (!attendanceRecords.length) {
            return res.status(200).json({ success: false, message: `No Attendance Sheets found for ${moment(date).format('MMMM')}-${date.slice(0, 4)}`, data: [] });
        }

        const data = attendanceRecords.map(attendance => ({
            date: attendance.date,
            presents: attendance?.presents?.map(entry => {
                // Check if user_id exists before trying to convert it to an object
                if (entry?.user_id) {
                    return {
                        ...entry.user_id.toObject(),
                        entry_time: entry?.entry_time || '',
                        presents: true
                    };
                }
                return null;
            }).filter(entry => entry !== null)
                .sort((a, b) => new Date(b.entry_time) - new Date(a.entry_time)),
            absents: attendance?.absents
        }));


        data.sort((a, b) => new Date(b.date) - new Date(a.date));

        res.status(200).json({ success: true, message: 'Found Attendance Data for the month', data });

    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Internal server error" });
    }
};




exports.getSingleUserMonthlyAttendance = async (req, res) => {
    const { date, id } = req.query;
    const startDate = moment(date).startOf('month').format('YYYY-MM-DD');
    const endDate = moment(date).endOf('month').format('YYYY-MM-DD');

    try {
        const attendanceRecords = await Attendee.find({
            date: { $gte: startDate, $lte: endDate },
            'presents.user_id': id
        })
            .populate({
                path: 'presents.user_id',
                match: { job: { $exists: true } },
                select: '-password -tempPassword'
            })
            .sort(-1);

        if (!attendanceRecords.length) {
            return res.status(200).json({ success: false, message: `No Attendance Records found for ${moment(date).format('MMMM')}-${date.slice(0, 4)}`, records: [] });
        }

        const records = attendanceRecords.map(attendance => {
            const userAttendance = attendance.presents.find(entry => entry.user_id._id.toString() === id);

            return {
                date: attendance.date,
                entry_time: userAttendance ? userAttendance.entry_time : 'Absent',
            };
        });

        res.status(200).json({ success: true, message: 'Found User Attendance Data for the month', records });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Internal server error" });
    }
};





// create routes
exports.createAttendee = async (req, res) => {
    let reqBody = req.body;
    let body = req.body
    if (!Array.isArray(reqBody)) body = reqBody?.body

    const dateToday = reqBody?.date ? moment(reqBody?.date).format('YYYY-MM-DD') : moment().format('YYYY-MM-DD');
    let message = "Today's attendance created successfully";

    try {
        // Fetch all users from the database
        const allUsers = await User.find({}, '_id'); // Only fetch the user IDs

        // Find the existing attendee document for today
        let attendee = await Attendee.findOne({ date: dateToday });

        if (attendee) {
            // Filter out any user_ids that are already in the presents array
            const newPresents = body.filter(
                (newPresent) => !attendee.presents.some((existingPresent) => existingPresent.user_id.toString() === newPresent.toString()));

            // If there are new presents to add, update the document
            if (newPresents.length > 0) {
                attendee = await Attendee.findOneAndUpdate(
                    { date: dateToday },
                    {
                        $push: { presents: { $each: newPresents } },
                        $pull: { absents: { $in: newPresents.map(p => p.user_id) } } // Remove from absents
                    },
                    { new: true } // Returns the updated document
                );
                message = "Updated attendance successfully";
            }

        } else {
            // If no document exists for today, create a new one

            // Calculate absents by excluding presents from all users
            const absents = allUsers
                .filter(user => user?.job)
                .map(user => user._id.toString())
                .filter(userId => !body.includes(userId));

            attendee = new Attendee({
                date: dateToday,
                presents: body,
                absents: absents
            });

            await attendee.save();
        }

        res.status(200).json({ success: true, message });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Internal server error" });
    }
};

// update
exports.updateAttendance = async (req, res) => {
    const { id, text, cDate } = req.body;
    const date = cDate ? moment(cDate).format('YYYY-MM-DD') : moment().format('YYYY-MM-DD');
    try {
        // Update the specific entry_time for the given presents._id
        const attendee = await Attendee.findOneAndUpdate(
            { date, 'presents.user_id': id },
            { $set: { 'presents.$.entry_time': text } },
            { new: true } // Return the updated document
        );

        if (!attendee) {
            return res.status(200).json({ success: false, message: 'something went wrong ! please try again later...' });
        }

        res.status(200).json({ success: true, message: 'Entry time updated successfully', attendee });
    } catch (error) {
        console.error("Error updating entry time:", error);
        res.status(500).json({ error: 'Internal server error' });
    }
};

// delete 
exports.deleteAttendee = async (req, res) => {
    let { date, user_id } = req.query;
    const dateToday = date ? moment(date).format('YYYY-MM-DD') : moment().format('YYYY-MM-DD');
    let message;
    let success = true

    try {
        let attendee = await Attendee.findOne({ date: dateToday });
        if (attendee) {
            attendee = await Attendee.findOneAndUpdate(
                { date: dateToday },
                {
                    $pull: { presents: { user_id } },
                    $addToSet: { absents: user_id }
                },
                { new: true }
            );
            message = "User deleted from presents list successfully";
        } else {
            success = false
            message = "This user doesn't exist in presents list  of " + dateToday
        }

        res.status(200).json({ success, message });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Internal server error" });
    }
};
