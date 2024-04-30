const mongoose = require("mongoose")
const bcrypt = require('bcrypt');
const jwt = require("jsonwebtoken")

const users = require("../db/users.json");
const People = require("../schemas/userSchema");
const User = People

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
      console.log(userDataToSend)
      const token = jwt.sign(userDataToSend, process.env.PRIVATE_CRYPTO_CODE, { expiresIn: '3h' });

      
      res.status(200).send({ message: "Login Successful 😊", access_token : token });
    } else {
      res.status(401).send({ error: "Authentication Error!!!" });
    }
  } catch (error) {
    res.status(500).send({ error: "Internal Server Error" });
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
    
    console.log(newUser);
    await newUser.save();
    res.status(200).send({ message: "Signup was Successful" });
  } catch (error) {
    res.status(500).send({ error: "There was a server side error to post user" });
  }
};


exports.putUsers = (req, res) => {
  res.send(req.body)
  console.log(req.body)
};
