const mongoose = require('mongoose');
const moment = require('moment');

const attendeeSchema = new mongoose.Schema({
    date: {
        type: String,
        required: true,
        default: () => moment().utcOffset('+06:00').format('YYYY-MM-DD'),
    },
    presents: [
        {
            user_id: {
                type: mongoose.Schema.Types.ObjectId,
                unique: true,
                ref: 'User',
                required: true
            },
            entry_time: {
                type: String,
                default: () => moment().utcOffset('+06:00').format('hh:mm A'),
            }
        }
    ],
    absents: [
        {
            type: mongoose.Schema.Types.ObjectId,
            unique: true,
            ref: 'User',
            required: true
        }
    ],
    weekendDays: [
        {
            type: String,
            unique: true,
            required: true
        }
    ],
    requests: [
        {
            user_id: {
                type: mongoose.Schema.Types.ObjectId,
                unique: true,
                ref: 'User',
                required: true
            },
            entry_time: {
                type: String,
                default: () => moment().utcOffset('+06:00').format('hh:mm A'),
            },
            status: {
                type: String,
                enum: ['approved', 'pending', 'denied'],
                default: 'pending',
            }
        }
    ]
}, { timestamps: true });

const Attendee = mongoose.model('Attendance', attendeeSchema);
module.exports = Attendee;
