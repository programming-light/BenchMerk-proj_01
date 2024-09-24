const mongoose = require('mongoose');
const Attendee = require("../schemas/attendanceSchema");
const moment = require("moment");
const User = require("../schemas/userSchema");
const cron = require('node-cron');
// gate routes
exports.getAttendees = async (req, res) => {
    const { cDate } = req.query;
    const date = cDate ? moment(cDate).format('YYYY-MM-DD') : moment().format('YYYY-MM-DD');

    try {
        // Find today's attendance record and populate the fields
        const attendance = await Attendee.findOne({ date })
            .populate({
                path: 'presents.user_id',
                match: { status: 'active' },
                select: '-password -tempPassword -resetPasswordToken -resetPasswordExpires'
            })
            .populate({
                path: 'absents',
                match: { job: { $exists: true }, status: 'active' },
                select: '-password -tempPassword -resetPasswordToken -resetPasswordExpires'
            })
            .populate({
                path: 'requests.user_id',
                match: { status: 'active' },
                select: '-password -tempPassword -resetPasswordToken -resetPasswordExpires'
            });

        if (!attendance) {
            return res.status(200).send({ success: false, message: "No Attendance Sheet found for " + date, presents: [], absents: [], requests: [] });
        }

        console.log("Populated attendance:", JSON.stringify(attendance, null, 2));
        console.log("🚀 ~ exports.getAttendees= ~ attendance:", attendance.toObject());

        const presents = attendance.presents
            .map(entry => ({
                ...entry.user_id.toObject(),
                entry_time: entry.entry_time,
                presents: true
            }))
            .sort((a, b) => new Date(b.entry_time) - new Date(a.entry_time));

        const requests = attendance.requests
            .map(entry => ({
                ...entry.user_id.toObject(),
                entry_time: entry.entry_time,
                request: true
            }))
            .sort((a, b) => new Date(b.entry_time) - new Date(a.entry_time));

        const absents = attendance.absents;

        res.status(200).send({ success: true, message: 'Found Attendance Data...', presents, absents, requests });
    } catch (error) {
        console.error(error);
        res.status(500).send({ error: "Internal server error" });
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
                match: { job: { $exists: true }, status: 'active' },
                select: '-password -tempPassword -resetPasswordToken -resetPasswordExpires'
            })
            .populate({
                path: 'absents',
                match: { job: { $exists: true }, status: 'active' },
                select: '-password -tempPassword -resetPasswordToken -resetPasswordExpires'
            });

        if (!attendanceRecords || !attendanceRecords.length) {
            return res.status(200).send({ success: false, message: `No Attendance Sheets found for ${moment(date).format('MMMM')}-${date.slice(0, 4)}`, data: [] });
        }

        const data = attendanceRecords.map(attendance => ({
            date: attendance?.date || '',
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
            }).filter(entry => entry !== null) // Filter out any null entries
                .sort((a, b) => new Date(b.entry_time) - new Date(a.entry_time)),
            absents: attendance?.absents || [] // Ensure absents is always an array
        }));

        // Sort by date (descending order)
        data.sort((a, b) => new Date(b.date) - new Date(a.date));

        res.status(200).send({ success: true, message: 'Found Attendance Data for the month', data });

    } catch (error) {
        console.error(error);
        res.status(500).send({ error: "Internal server error" });
    }
};



exports.getSingleUserMonthlyAttendance = async (req, res) => {
    const { date: qDate, id } = req.query;

    const date = qDate ? moment(qDate).format('YYYY-MM-DD') : moment().format('YYYY-MM-DD');
    console.log("🚀 ~ exports.getSingleUserMonthlyAttendance= ~ date:", date);

    const startDate = moment(date).startOf('month').format('YYYY-MM-DD');
    const endDate = moment(date).endOf('month').format('YYYY-MM-DD');

    try {
        // Find attendance records for the user within the specified month
        const attendanceRecords = await Attendee.find({
            date: { $gte: startDate, $lte: endDate }
        })
            .populate({
                path: 'presents.user_id absents',
                match: { _id: id, job: { $exists: true }, status: 'active' },
                select: '_id avatar name job'
            })
            .sort({ date: -1 });

        if (attendanceRecords.length < 1 || attendanceRecords.length === 0) {
            return res.status(200).send({
                success: false,
                message: `No Attendance Records found for ${moment(date).format('MMMM')}-${date.slice(0, 4)}`,
                data: []
            });
        }

        // Prepare the array of attendance objects for the user
        const records = attendanceRecords.map(attendance => {
            const presentUser = attendance.presents.find(entry => entry.user_id && entry.user_id._id.toString() === id);
            const absentUser = attendance.absents.find(absent => absent && absent._id.toString() === id);

            if (presentUser) {
                return {
                    _id: presentUser.user_id._id,
                    avatar: presentUser.user_id.avatar,
                    name: presentUser.user_id.name,
                    job: presentUser.user_id.job,
                    date: attendance.date,
                    entry_time: presentUser.entry_time || 'Unknown',
                    status: 'present',
                    present: true
                };
            } else if (absentUser) {
                return {
                    _id: absentUser._id,
                    avatar: absentUser.avatar,
                    name: absentUser.name,
                    job: absentUser.job,
                    date: attendance.date,
                    entry_time: 'Absent',
                    status: 'absent',
                    present: false
                };
            }

            return null;
        }).filter(record => record !== null);

        if (records?.length === 0) {
            res.status(200).send({
                success: false,
                message: `No Attendance Records found for ${moment(date).format('MMMM')}-${date.slice(0, 4)}`,
                data: []
            });
        } else {
            res.status(200).send({
                success: true,
                message: 'Found User Attendance Data for the month',
                data: records
            });
        }

    } catch (error) {
        console.error(error);
        res.status(500).send({ error: "Internal server error" });
    }
};

// get isweekend date
exports.getIsWeekend = async (req, res) => {
    // Get today's date in 'YYYY-MM-DD' format
    const { date } = req.query
    console.log("🚀 ~ exports.getIsWeekend= ~ date:", date)
    const today = date ? moment().utcOffset('+06:00').format('YYYY-MM-DD') : moment().utcOffset('+06:00').format('YYYY-MM-DD');

    try {
        // Find attendance record for today
        const attendance = await Attendee.findOne({
            weekendDays: { $in: [today] }
        });

        if (attendance) {
            return res.status(200).send({
                success: true,
                message: `Today (${today}) is a weekend day.`,
                data: { isWeekend: true, date: today }
            });
        } else {
            return res.status(200).send({
                success: false,
                message: `Today (${today}) is not a weekend day.`,
                data: { isWeekend: false }
            });
        }
    } catch (error) {
        console.error('Error checking if today is a weekend day:', error);
        res.status(500).send({
            success: false,
            message: 'Internal server error'
        });
    }
}



// posts routes

// Route to create a request
exports.requestForAttendance = async (req, res) => {
    const { user_id } = req.body;

    // Make sure the user_id is valid and provided
    if (!user_id) {
        return res.status(400).send({ success: false, message: 'User ID is required.' });
    }

    const dateToday = moment().format('YYYY-MM-DD');

    try {
        // Check if an attendee document exists for today
        let attendee = await Attendee.findOne({ date: dateToday });

        if (attendee) {
            // Check if user has already made a request for today
            const existingRequest = attendee.requests.find(request => request.user_id.toString() === user_id);

            if (existingRequest) {
                // Return a proper validation message
                return res.status(200).send({ success: false, message: 'Request already exists for today.' });
            } else {
                // Add the new request
                attendee = await Attendee.findOneAndUpdate(
                    { date: dateToday },
                    {
                        $push: { requests: { user_id } },
                        $pull: { absents: user_id }
                    }, // Add user_id to requests
                    { new: true }
                );
            }
        } else {
            // Create new attendee document with the request array
            const newAttendee = new Attendee({
                date: dateToday,
                requests: [{ user_id }] // Initialize requests array with user_id
            });

            await newAttendee.save();
            attendee = newAttendee; // Set the new attendee to return
        }

        const data = { date: attendee?.date, entry_time: attendee?.requests?.find(u => u?.user_id.toString() === user_id.toString())?.entry_time }
        res.status(200).send({ success: true, message: 'Request submitted successfully.', data });
    } catch (error) {
        console.error('Error creating/updating attendance:', error);
        res.status(500).send({ message: 'Internal server error', error });
    }
};



// create routes
exports.createAttendee = async (req, res) => {
    let reqBody = req.body;
    let body = reqBody.body || reqBody; // Adjust to handle body field

    console.log("🚀 ~ exports.createAttendee= ~ body:", body);

    // Extract user_ids and entry_times from body if they are in objects
    const userEntries = body.map(entry => ({
        user_id: new mongoose.Types.ObjectId(entry.user_id || entry),
    }));

    const dateToday = reqBody?.date ? moment(reqBody?.date).format('YYYY-MM-DD') : moment().format('YYYY-MM-DD');
    let message = "Today's attendance created successfully";

    try {
        // Fetch all users from the database
        const allUsers = await User.find({ status: 'active', job: { $exists: true } }, '_id'); // Only fetch the user IDs

        // Find the existing attendee document for today
        let attendee = await Attendee.findOne({ date: dateToday });

        if (attendee) {
            const updates = {
                $push: { presents: [] },
                $pull: { absents: [], requests: {} },
                $set: {}
            };

            // Arrays to manage user updates and removals
            const pendingUpdates = [];
            const newEntries = [];

            userEntries.forEach(entry => {
                // Check if user is already in presents
                const existingPresentIndex = attendee.presents.findIndex(
                    present => present.user_id.toString() === entry.user_id.toString()
                );

                if (existingPresentIndex !== -1) {
                    // If user is already present, skip adding them to presents
                    return;
                }

                // Check if user exists in requests
                const requestIndex = attendee.requests.findIndex(
                    request => request.user_id.toString() === entry.user_id.toString()
                );

                if (requestIndex !== -1) {
                    // If the user exists in requests, take the entry_time from the request
                    const requestEntry = attendee.requests[requestIndex];
                    updates.$push.presents.push({
                        user_id: entry.user_id,
                        entry_time: requestEntry.entry_time, // Use entry_time from requests
                        status: 'approved'
                    });
                    message = "Insert user from requested list";
                    // Remove from requests
                    updates.$pull.requests = { user_id: entry.user_id };
                } else {
                    // Add user with provided entry_time from body
                    newEntries.push({
                        user_id: entry.user_id,
                        status: 'approved'
                    });
                }

                // Remove user from absents if they are present there
                updates.$pull.absents = { $in: [entry.user_id] };
            });

            // Add new entries to presents if there are any
            if (newEntries.length > 0) {
                updates.$push.presents.push(...newEntries);
            }

            // If there are updates, apply them to the document
            if (updates.$push.presents.length > 0 || Object.keys(updates.$set).length > 0) {
                attendee = await Attendee.findOneAndUpdate(
                    { date: dateToday },
                    updates,
                    { new: true } // Returns the updated document
                );
                message = "Updated attendance successfully";
            } else {
                // If no updates, return a message that the user(s) are already present
                return res.status(400).json({ success: false, message: "One or more users are already present." });
            }

        } else {
            // If no document exists for today, create a new one

            // Calculate absents by excluding presents from all users
            const allUserIds = allUsers.map(user => user._id.toString());
            const presents = userEntries.map(entry => ({
                user_id: entry.user_id,
                entry_time: entry.entry_time,
                status: 'approved'
            }));
            const absents = allUserIds.filter(userId => !presents.some(present => present.user_id.toString() === userId));

            attendee = new Attendee({
                date: dateToday,
                presents: presents,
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



// update routes
// update requests
exports.updateAttendanceReq = async (req, res) => {
    const { requestId } = req.params;
    const { status } = req.body;
    const validStatuses = ['approved', 'pending', 'denied', 'delete'];

    if (!validStatuses.includes(status)) {
        return res.status(400).send({ success: false, message: 'Invalid status' });
    }

    try {
        const dateToday = moment().format('YYYY-MM-DD');
        let attendee = await Attendee.findOne({ date: dateToday });

        if (!attendee) {
            return res.status(404).send({ success: false, message: 'No attendance record found for today.' });
        }

        // Find the request to update
        const requestIndex = attendee.requests.findIndex(req => req._id.toString() === requestId);
        if (requestIndex === -1) {
            return res.status(404).send({ success: false, message: 'Request not found.' });
        }

        if (status === 'delete') {
            // Delete the request
            attendee.requests.splice(requestIndex, 1);
        } else {
            // Update the request status
            attendee.requests[requestIndex].status = status;

            if (status === 'approved') {
                // Move to presents
                attendee.presents.push({
                    user_id: attendee.requests[requestIndex].user_id,
                    entry_time: attendee.requests[requestIndex].entry_time
                });

                // Remove from requests
                attendee.requests.splice(requestIndex, 1);

                // Ensure the user is not in absents
                attendee.absents = attendee.absents.filter(userId => userId.toString() !== attendee.requests[requestIndex].user_id.toString());
            } else if (status === 'denied') {
                // Move to absents
                attendee.absents.push(attendee.requests[requestIndex].user_id);

                // Remove from requests
                attendee.requests.splice(requestIndex, 1);
            }
        }

        await attendee.save();
        res.status(200).send({ success: true, message: 'Request updated successfully.' });
    } catch (error) {
        console.error(error);
        res.status(500).send({ error: 'Internal server error' });
    }
};

// update attendance
exports.updateAttendance = async (req, res) => {
    const { id, text, cDate } = req.body;
    const date = cDate ? moment(cDate).format('YYYY-MM-DD') : moment().format('YYYY-MM-DD');

    try {
        // Find the attendee document for the given date
        let attendee = await Attendee.findOne({ date });

        if (!attendee) {
            return res.status(404).send({ success: false, message: 'Attendance record not found for today.' });
        }

        // Check if the user is in the requests array with status 'pending'
        const pendingRequest = attendee.requests.find(req => req.user_id.toString() === id.toString() && req.status === 'pending');

        if (pendingRequest) {
            // If there is a pending request, update the entry time from the request
            const entryTime = pendingRequest.entry_time;
            attendee = await Attendee.findOneAndUpdate(
                { date, 'presents.user_id': id },
                { $set: { 'presents.$.entry_time': entryTime } },
                { new: true } // Return the updated document
            );

            // Remove the request after updating the entry time
            attendee.requests = attendee.requests.filter(req => req._id.toString() !== req.body.requestId);
            await attendee.save();

            res.status(200).send({ success: true, message: 'Entry time updated from pending request successfully', attendee });
        } else {
            // If no pending request, proceed with the usual update or handle other status as needed
            attendee = await Attendee.findOneAndUpdate(
                { date, 'presents.user_id': id },
                { $set: { 'presents.$.entry_time': text } },
                { new: true } // Return the updated document
            );

            if (!attendee) {
                return res.status(200).send({ success: false, message: 'Something went wrong! Please try again later...' });
            }

            res.status(200).send({ success: true, message: 'Entry time updated successfully', attendee });
        }
    } catch (error) {
        console.error("Error updating entry time:", error);
        res.status(500).send({ error: 'Internal server error' });
    }
};


// delete a single user attendance and make him absent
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

        res.status(200).send({ success, message });
    } catch (error) {
        console.error(error);
        res.status(500).send({ error: "Internal server error" });
    }
};

// set weekend
exports.setSingleDateWeekend = async (req, res) => {
    const { date, method } = req.body;  // Expects date in 'YYYY-MM-DD' format
    console.log("🚀 ~ exports.setSingleDateWeekend= ~ req.body:", req.body)

    try {
        // Validate the date format
        const formattedDate = date ? moment(date).format('YYYY-MM-DD') : moment().format('YYYY-MM-DD');

        let attendance = await Attendee.findOne({ date: formattedDate });

        if (!attendance) {
            attendance = new Attendee({ date: formattedDate });
        }

        if (method === 'delete') {
            attendance.weekendDays.pull(formattedDate);
            await attendance.save();
            return res.status(200).send({ success: true, message: `Weekend day Deleted successfully: ${formattedDate}.`, data: { date: formattedDate, isWeekend: false } });
        }

        // Check if the date is already in weekendDays
        if (attendance.weekendDays.includes(formattedDate) && method !== 'delete') {
            return res.status(200).send({ success: false, message: 'This date is already marked as a weekend' });
        }

        if (method !== "delete") {
            // Add the weekend day
            attendance.weekendDays.push(formattedDate);
            attendance.presents = [];
            attendance.absents = [];

            await attendance.save();
            res.status(200).send({ success: true, message: `Weekend day set successfully. Weekend Day: ${formattedDate}`, data: { date: formattedDate, isWeekend: true } });
        }

    } catch (error) {
        console.error('Error setting weekend day:', error);
        res.status(500).send('Internal server error');
    }
};

// Route to delete a weekend day manually
exports.deleteSingleDateWeekend = async (req, res) => {
    const queryDate = req.query.date; // Optional query parameter
    const formattedDate = queryDate ? moment(queryDate, 'YYYY-MM-DD').format('YYYY-MM-DD') : moment().format('YYYY-MM-DD'); // Default to today if no date provided

    try {
        // Find attendance record for today or the provided date
        let attendance = await Attendee.findOne({
            weekendDays: { $in: [formattedDate] }
        });

        if (attendance) {
            // Remove the date from the weekendDays array
            attendance.weekendDays = attendance.weekendDays.filter(day => day !== formattedDate);
            await attendance.save();

            return res.send({
                success: true,
                message: `Weekend day ${formattedDate} successfully deleted.`,
                data: attendance
            });
        } else {
            return res.send({
                success: false,
                message: `No weekend day found for ${formattedDate}.`
            });
        }
    } catch (error) {
        console.error('Error deleting weekend day:', error);
        return res.status(500).send({
            success: false,
            message: 'Internal server error'
        });
    }
};


// Route to delete attendance sheet of the entire day
exports.deleteSingleDateAttendanceSheet = async (req, res) => {
    const { date } = req.body;  // Expects date in 'YYYY-MM-DD' format
    const formattedDate = moment(date, 'YYYY-MM-DD').format('YYYY-MM-DD');  // Convert for querying

    try {
        const attendance = await Attendee.findOneAndDelete({ date: formattedDate });

        if (!attendance) {
            return res.status(404).send({ success: false, message: 'No attendance found for the specified date' });
        }

        res.status(200).send({ success: true, message: 'Attendance sheet deleted successfully' });
    } catch (error) {
        console.error('Error deleting attendance:', error);
        res.status(500).send('Internal server error');
    }
};

exports.delete2YearsOldAttendance = async (req, res) => {
    const { startDate, endDate } = req.query; // Expects dates in 'YYYY-MM-DD' format

    // Validate and format dates
    const formattedStartDate = startDate ? moment(startDate, 'YYYY-MM-DD').format('YYYY-MM-DD') : null;
    const formattedEndDate = endDate ? moment(endDate, 'YYYY-MM-DD').format('YYYY-MM-DD') : null;

    if (!formattedStartDate || !formattedEndDate) {
        return res.status(400).send('Both startDate and endDate are required in YYYY-MM-DD format');
    }

    try {
        // Delete records between startDate and endDate (inclusive)
        const result = await Attendee.deleteMany({
            date: {
                $gte: formattedStartDate,
                $lte: formattedEndDate
            }
        });

        if (result.deletedCount > 0) {
            console.log(`Deleted ${result.deletedCount} attendance records between ${formattedStartDate} and ${formattedEndDate}.`);
            return res.status(200).send(`Old attendance records between ${formattedStartDate} and ${formattedEndDate} deleted successfully.`);
        } else {
            return res.status(404).send(`No attendance records found between ${formattedStartDate} and ${formattedEndDate}.`);
        }
    } catch (error) {
        console.error('Error during deletion of old attendance records:', error);
        res.status(500).send('Internal server error');
    }
}


// automation
// auto check the attendance has created or not
cron.schedule('0 23 * * *', async () => {
    const formattedDate = moment().format('YYYY-MM-DD'); // Format for weekend
    const dateToday = moment().format('YYYY-MM-DD'); // Use same format for consistency

    try {
        let attendance = await Attendee.findOne({ date: dateToday });

        if (!attendance) {
            attendance = new Attendee({ date: dateToday });
        }

        // If no attendance is recorded, mark it as a weekend
        if (!attendance.presents.length && !attendance.absents.length) {
            if (!attendance.weekendDays.includes(formattedDate)) {
                attendance.weekendDays.push(formattedDate);
                await attendance.save();
                console.log('No attendance found for today. Marked as a weekend.');
            }
        } else {
            console.log('Attendance already exists for today.');
        }
    } catch (error) {
        console.error('Error during automated weekend check:', error);
    }
});

// auto check friday as a weekend day
cron.schedule('0 1 * * 5', async () => {
    const formattedDate = moment().format('YYYY-MM-DD'); // Format for weekend
    const dateToday = moment().format('YYYY-MM-DD'); // Use same format for consistency

    try {
        let attendance = await Attendee.findOne({ date: dateToday });

        // Create attendance entry for today if not already created
        if (!attendance) {
            attendance = new Attendee({ date: dateToday });
        }

        // Since it's already Friday, just mark it as a weekend day
        if (!attendance.weekendDays.includes(formattedDate)) {
            attendance.weekendDays.push(formattedDate);
            await attendance.save();
            console.log(`Marked ${formattedDate} as a weekend (Friday).`);
        } else {
            console.log(`${formattedDate} is already marked as a weekend.`);
        }
    } catch (error) {
        console.error('Error during automatic Friday weekend marking:', error);
    }
});

// Scheduled job to delete attendance records older than 2 years or 1 year and 6 months
cron.schedule('0 0 1 * *', async () => { // This will run at midnight on the 1st of every month
    const twoYearsAgo = moment().subtract(2, 'years').format('YYYY-MM-DD');
    // const oneYearSixMonthsAgo = moment().subtract(1, 'years').subtract(6, 'months').format('YYYY-MM-DD');

    try {
        // Delete records older than 2 years
        await Attendee.deleteMany({ date: { $lte: twoYearsAgo } });
        console.log('Deleted attendance records older than 2 years.');
        // Delete records older than 1 year and 6 months
        // await Attendee.deleteMany({ date: { $lte: oneYearSixMonthsAgo } });
        // console.log('Deleted attendance records older than 1 year and 6 months.');
    } catch (error) {
        console.error('Error during automated deletion of old attendance records:', error);
    }
});
