const mongoose = require('mongoose')


const userSchema = mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        required: true,
        unique:true
    },
    password: {
        type: String,
        required: true
    },
    status: {
        type: String,
        enum: ["active", "inactive"],
        default: "active"
    },
    role: {
        type: String,
        default: "member"
    },
    number: Number,

    biography: String,
    passingYear: Number,
    profilePicture:String
   

}, { timestamps: true })

module.exports = userSchema;