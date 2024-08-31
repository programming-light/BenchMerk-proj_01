const mongoose = require('mongoose');
const moment = require('moment');

// Define the schema for attendees
const attendeeSchema = new mongoose.Schema({
    date: {
        type: String,
        required: true,
        default: () => moment().utcOffset('+06:00').format('YYYY-MM-DD'), // Set the date with the correct timezone
    },
    presents: [
        {
            user_id: {
                type: mongoose.Schema.Types.ObjectId,
                ref: 'User',
                required: true,
                unique: true,
            },
            entry_time: {
                type: String,
                default: () => moment().utcOffset('+06:00').format('hh:mm A') // Set the time with the correct timezone
            }
        }
    ],
    absents: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true,
            unique: true,
        }
    ]
}, { timestamps: true });

// Function to add a present with the current time and date
async function addPresent(attendeeId, userId) {
    try {
        const attendee = await Attendee.findById(attendeeId);
        if (attendee) {
            attendee.presents.push({
                user_id: userId,
                entry_time: moment().utcOffset('+06:00').format('hh:mm A')
            });
            await attendee.save();
        }
    } catch (error) {
        console.error('Error adding present:', error);
    }
}

// Create and export the model
const Attendee = mongoose.model('Attendance', attendeeSchema);
module.exports = Attendee;
