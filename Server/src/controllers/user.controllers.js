const mongoose = require("mongoose")
const bcrypt = require('bcrypt');
const jwt = require("jsonwebtoken")
const nodemailer = require("nodemailer");
const fs = require('fs');
const path = require('path');

// internal Imports
const users = require("../db/users.json");
const User = require('../schemas/userSchema');
const config = require("../config/configs");

// nodemailer config
const transporter = nodemailer.createTransport({
  service: 'gmail',
  port: 465,
  secure: true,
  auth: {
    user: config.gmail.id,
    pass: config.gmail.pass,
  },
});

// Load the email template
const templatePath = path.join(__dirname, './../models/emailTemplate.html');
let htmlTemplate = fs.readFileSync(templatePath, 'utf8');



exports.getUsers = (req, res) => {
  res.status(200).json(users);
};

exports.loginUser = async (req, res) => {
  try {
    const data = req.body;
    const findUser = await User.findOne({ email: data?.email }).select({
      __v: 0,
      _id: 0,
      role: 0,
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
      const token = jwt.sign(userDataToSend, config.jwt.secret, { expiresIn: '15d' });
      console.log(token)

     return res.status(200).json({success:true, message: "Login Successful 😊",  token, user: userDataToSend });
    } else {
     return res.status(401).send({ error: "Authentication Error!!!" });
    }
  } catch (err) {
    res.status(500).send({ error: "Internal Server Error", errorDetails: err });
  }
};


exports.postUsers = async (req, res) => {
  try {
    const data = req.body
    if (data?.email) {
      const name = data?.name
      const email = data?.email
      const pass = data?.password

      try {
        const exist = await User.findOne({ email })
        if (!exist) {
          const hashPassword = await bcrypt.hash(pass, parseInt(config.salt));

          const newUser = new User({
            name,
            email,
            password: hashPassword,
            tempPassword: pass,
          });


          const result = await newUser.save();

          if (result) {
            // Replace placeholders with actual data
            htmlTemplate = htmlTemplate.replace('{{name}}', name)
              .replace('{{name}}', name)
              .replace('{{email}}', email)
              .replace('{{password}}', pass);

            try {
              const info = await transporter.sendMail({
                from: `"Benchmark Mail Test 👻" <${config.gmail.id}>`, // sender address
                to: email, // list of receivers
                subject: "Benchmark User Auth", // Subject line
                text: "Assalamualaikum " + name, // plain text body
                html: htmlTemplate, // html body
              });
              console.log("Message sent: %s", info.messageId);
              if (info.messageId) {
                res.status(200).send({ success: true, message: "Signup was Successful" });
              }
            } catch (emailError) {
              console.error("Error sending email:", emailError);
              return res.status(500).send({ success: false, error: "Failed to send email", details: emailError });
            }
          }
        } else {
          res.status(500).send({ success: false, error: "Email Already Exist" })
        }

      } catch (err) {

        res.status(500).send({ success: false, error: "Please recheck your email and password", details: err });
      }
    } else {
      res.status(404).send({ success: false, error: "Please Enter Your Email" });

    }

  } catch (error) {
    res.status(500).send({ success: false, error: "There was a server side error to post user", details: error });
  }
};


exports.putUsers = (req, res) => {
  res.send(req.body)
  console.log(req.body)
};
