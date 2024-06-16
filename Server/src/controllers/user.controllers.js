const mongoose = require("mongoose")
const bcrypt = require('bcrypt');
const jwt = require("jsonwebtoken")

const users = require("../db/users.json");
const User = require('../schemas/userSchema');

exports.getUsers = (req, res) => {
  res.status(200).json(users);
};

exports.loginUser = async (req, res) => {
  try {
    const data = req.body;
    const findUser = await User.findOne({ email: data?.email }).select({
      __v: 0,
      _id: 0,
      role:0,
      passingYear: 0,
      tempPassword: 0 // Exclude tempPassword field from response
    });

    if (!findUser) {
      return res.status(404).send({ error: "User not found" });
    }

    const validPassword = await bcrypt.compare(data?.password, findUser?.password);
    if (validPassword) {
      // Create a copy of findUser and remove password and tempPassword properties
      const userDataToSend = { ...findUser.toObject() };
      delete userDataToSend.password;
      const token = jwt.sign(userDataToSend, process.env.JWT_SECRET, { expiresIn: '3h' });
      console.log(token)

      res.status(200).json({ message: "Login Successful 😊", access_token : token });
    } else {
      res.status(401).send({ error: "Authentication Error!!!" });
    }
  } catch (err) {
    res.status(500).send({ error: "Internal Server Error" , errorDetails: err});
  }
};


exports.postUsers = async (req, res) => {
  try {
    const data = req.body
    const hashPassword = await bcrypt.hash(data?.password, 10 )
    const newUser = new User({
      name:data?.name,
      email: data?.email,
      password: hashPassword,
      tempPassword: data?.password,
    });
    
    const result = await newUser.save();
    console.log(result)
    res.status(200).send({ message: "Signup was Successful" });
  } catch (error) {
    res.status(500).send({ error: "There was a server side error to post user" , details: error});
  }
};


exports.putUsers = (req, res) => {
  res.send(req.body)
  console.log(req.body)
};
