const mongoose = require("mongoose")
const users = require("../db/users.json");
const userSchema = require("../../schemas/usersSchema/userschema");
const User = new mongoose.model("Users", userSchema)

exports.getUsers = (req, res) => {
  res.status(200).json(users);
};

exports.postUsers = async (req, res) => {
  try {
    const newUser = new User(req.body);
    console.log(newUser);
    await newUser.save();
    res.status(200).send({ message: "User Created Successfully" });
  } catch (error) {
    res.status(500).send({ error: "There was a server side error to post user" });
  }
};


exports.putUsers = (req, res) => {
  res.send(req.body)
  console.log(req.body)
};
