const mongoose = require('mongoose');
const moment = require('moment');

// Define the schema for attendees
const attendeeSchema = new mongoose.Schema({
    date: {
        type: String,
        required: true,
        default: () => moment().format('YYYY-MM-DD'),
    },
    presents: [
        {
            user_id: {
                type: mongoose.Schema.Types.ObjectId,
                ref: 'User',
                required: true
            },
            entry_time: {
                type: String,
                default: () => moment().format('hh:mm A')
            }
        }
    ],
    absents: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true
        }
    ]
}, { timestamps: true }); // Timestamps automatically add createdAt and updatedAt
    
// Create and export the model
const Attendee = mongoose.model('Attendance', attendeeSchema);
module.exports = Attendee;
