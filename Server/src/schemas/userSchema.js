const mongoose = require('mongoose')


const peopleSchema = mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true,
    },
    email: {
        type: String,
        required: true,
        unique:true,
        trim:true,
        lowercase:true,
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
        enum: ['admin', 'user'],
        default: "user"
    },
    number: Number,

    biography: String,
    passingYear: Number,
    avatar:{
        type:String,
        default:""
    },
    tempPassword:String

}, { timestamps: true })

const People = mongoose.model('User', peopleSchema)
module.exports = People;