const mongoose = require('mongoose');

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
  number: {
    type: String || Number,
    unique: true,
    trim: true,
    minlength: [10, "Number Must be at least 11 characters"]
  },
  password: {
    type: String,
    required: [true, 'Password is required'],
    minlength: [6, 'Password must be at least 6 characters long']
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
      values: ['admin', 'user'],
      message: 'Role must be either "admin" or "user"'
    },
    default: 'user'
  },
  number: {
    type: Number,
    validate: {
      validator: function(v) {
        return /\d{10}/.test(v);
      },
      message: props => `${props.value} is not a valid 10-digit number!`
    }
  },
  biography: {
    type: String,
    maxlength: [500, 'Biography must be at most 500 characters long']
  },
  passingYear: {
    type: Number,
    min: [1900, 'Passing year cannot be before 1900'],
    max: [new Date().getFullYear(), 'Passing year cannot be in the future']
  },
  avatar: {
    type: String,
    default: ""
  },
  tempPassword: {
    type: String,
    minlength: [6, 'Temporary password must be at least 6 characters long']
  }
}, { timestamps: true });

const User = mongoose.model('User', peopleSchema);
module.exports = User;
