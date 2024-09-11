const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const config = require('../config/configs');

const peopleSchema = mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Name is required'],
    trim: true,
    minlength: [3, 'Name must be at least 3 characters long']
  },
  email: {
    type: String,
    required: [true, 'Email is required'],
    unique: true,
    trim: true,
    lowercase: true,
    match: [/.+\@.+\..+/, 'Please fill a valid email address']
  },
  phone: {
    type: String,
    unique: true,
    trim: true,
    sparse: true,
    minlength: [10, "Phone number must be at least 10 characters long"]
  },
  isShowPhone: { type: Boolean, default: false },
  isShowEmail: { type: Boolean, default: false },
  job: {
    type: String,
    required: true,
    trim: true,
  },
  biography: {
    type: String,
    maxlength: [500, 'Biography must be at most 500 characters long']
  },
  education: {
    type: [{ name: String, passingYear: String }],
  },
  avatar: {
    type: String,
    default: ""
  },
  status: {
    type: String,
    enum: {
      values: ['active', 'inactive'],
      message: 'Status must be either "active" or "inactive"'
    },
    default: 'active'
  },
  role: {
    type: String,
    enum: {
      values: ['admin', 'moderator'],
      message: 'Role must be either "admin" or "user"'
    },
    default: 'moderator'
  },
  password: {
    type: String,
    required: true,
    minlength: [6, 'Temporary password must be at least 6 characters long']
  },
  tempPassword: {
    type: String,
    minlength: [6, 'Temporary password must be at least 6 characters long']
  },
  resetPasswordToken: {
    type: String,
    default: null,
  },
  resetPasswordExpires: {
    type: Date,
    default: null,
  }
}, { timestamps: true });

peopleSchema.pre('save', async function (next) {
  if (this.isModified('password') || this.isNew()) {
    try {
      const salt = await bcrypt.genSalt(config?.salt)
      this.password = await bcrypt.hash(this.password.trim(), salt)
      next()
    } catch (error) {
      next(error)
    }
  } else {
    next()
  }
})


const User = mongoose.model('User', peopleSchema);
module.exports = User;
