const mongoose = require("mongoose")
const bcrypt = require('bcrypt');
const jwt = require("jsonwebtoken")
const nodemailer = require("nodemailer");
const fs = require('fs');
const path = require('path');

// internal Imports
const User = require('../schemas/userSchema');
const config = require("../config/configs");
const Project = require("../schemas/projectSchema");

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



exports.getUsers = async (req, res) => {
  try {
    const users = await User.find().select({
      __v: 0,
      passingYear: 0,
      password: 0,
      tempPassword: 0
    })
    res.status(200).send({ success: true, message: "All Users List is here...", data: users });
  } catch (error) {
    res.status(500).send({ success: false, message: "Users data gathering failed", error });

  }
};



exports.loginUser = async (req, res) => {
  const { email, password } = req.body;

  try {
    // Find the user by email and ensure password is included in the result
    const findUser = await User.findOne({ email });


    // If the user is not found or password is missing, return an error
    if (!findUser || !findUser.password) {
      return res.status(404).send({ success: false, error: "User not found or password is missing" });
    }

    // Compare the provided password with the hashed password
    const validPassword = await bcrypt.compare(password, findUser.password);

    // If the password is invalid, return an authentication error
    if (!validPassword) {
      return res.status(401).send({ success: false, error: "Invalid credentials" });
    }

    // Remove the password from the user data before sending it back
    const userDataToSend = { ...findUser.toObject() };
    delete userDataToSend.password;

    // Generate a JWT token for the user
    const token = jwt.sign(userDataToSend, config.jwt.secret, { expiresIn: '15d' });

    // Send the successful response
    return res.status(200).json({ success: true, message: "Login Successful 😊", token, user: userDataToSend });
  } catch (err) {
    console.error("🚀 ~ exports.loginUser= ~ Internal Server Error:", err);
    res.status(500).send({ success: false, error: "Internal Server Error", errorDetails: err });
  }
};



exports.postUsers = async (req, res) => {
  try {
    const { name, email, password, job } = req.body;

    if (email) {
      try {
        // Check if the user already exists
        const exist = await User.findOne({ email });
        if (!exist) {
          // Create a new user instance with the plain text password
          const newUser = new User({
            name,
            email,
            job,
            password, // No need to hash manually; the pre-save middleware will handle it
            tempPassword: password, // Store the plain text password if needed
          });

          // Save the new user to the database
          const result = await newUser.save();

          if (result) {
            // Replace placeholders in the email template with actual data
            htmlTemplate = htmlTemplate.replace('{{name}}', name)
              .replace('{{name}}', name)
              .replace('{{email}}', email)
              .replace('{{password}}', password);

            // Send a confirmation email to the user
            try {
              const info = await transporter.sendMail({
                from: `"Benchmark Mail Test 👻" <${config.gmail.id}>`, // sender address
                to: email, // list of receivers
                subject: "Benchmark User Auth", // Subject line
                text: "Assalamualaikum " + name, // plain text body
                html: htmlTemplate, // html body
              });

              if (info.messageId) {
                res.status(200).send({ success: true, message: "Signup was successful" });
              }
            } catch (emailError) {
              console.error("Error sending email:", emailError);
              return res.status(500).send({ success: false, error: "Failed to send email", details: emailError });
            }
          }
        } else {
          res.status(400).send({ success: false, error: "Email already exists" });
        }
      } catch (err) {
        console.error("Error checking user existence:", err);
        res.status(500).send({ success: false, error: "Please recheck your email and password", details: err });
      }
    } else {
      res.status(400).send({ success: false, error: "Please enter your email" });
    }
  } catch (error) {
    console.error("Server error:", error);
    res.status(500).send({ success: false, error: "There was a server-side error when posting the user", details: error });
  }
};



exports.putUsers = async (req, res) => {
  try {

    const { id, body } = req.body
    let result;
    if (body?.password) {
      const password = await bcrypt.hash(body?.password, parseInt(config.salt));
      result = await User.findByIdAndUpdate(id, { ...body, password, $unset: { tempPassword: "" } }, { new: true, select: { password: 0, tempPassword: 0 } })
    } else {
      result = await User.findByIdAndUpdate(id, body, { new: true, select: { password: 0, tempPassword: 0 } })
    }
    res.send({ success: true, message: "user updated successfully", data: result })
  } catch (error) {
    res.status(500).send({ success: false, message: "user updated failed", error })
  }

};


exports.deleteUser = async (req, res) => {
  try {
    const { id } = req.params;

    if (!id) {
      return res.status(400).send({ success: false, message: "User ID is required" });
    }

    const result = await User.findByIdAndDelete(id);

    if (!result) {
      return res.status(200).send({ success: false, message: "User not found" });
    }

    res.send({ success: true, message: "User deleted successfully", data: result });
  } catch (error) {
    res.status(500).send({ success: false, message: "User deletion failed", error });
  }
};












// get LeaderBoard Data
exports.getLeaderBoard = async (req, res) => {
  const leaderboardPipeline = [
    {
      $match: {
        ...(startDate && endDate ? { createdAt: { $gte: startDate, $lte: endDate } } : {})
      }
    },
    {
      $addFields: {
        contributors: {
          $map: {
            input: "$contributors",
            as: "contributor",
            in: { $toObjectId: "$$contributor" }
          }
        }
      }
    },
    { $unwind: "$contributors" },
    {
      $group: {
        _id: "$contributors",
        totalProjects: { $sum: 1 },
        lastCompletedDate: { $max: "$about_project.year_completed" },
        lastCompletedProject: {
          $first: {
            $cond: {
              if: { $eq: ["$about_project.year_completed", { $max: "$about_project.year_completed" }] },
              then: {
                id: "$_id",
                name: "$project_name"
              },
              else: null
            }
          }
        }
      }
    },
    { $sort: { totalProjects: -1, lastCompletedDate: -1 } },
    {
      $lookup: {
        from: "users",
        localField: "_id",
        foreignField: "_id",
        as: "contributorDetails"
      }
    },
    { $unwind: "$contributorDetails" },
    {
      $setWindowFields: {
        partitionBy: null,
        sortBy: { totalProjects: -1 },
        output: {
          rank: { $rank: {} }
        }
      }
    },
    {
      $project: {
        _id: 0,
        rank: 1,
        name: "$contributorDetails.name",
        image: "$contributorDetails.avatar",
        designation: "$contributorDetails.job",
        totalProjects: 1,
        lastCompletedDate: 1,
        lastCompletedProject: {
          id: "$lastCompletedProject.id",
          name: "$lastCompletedProject.name"
        }
      }
    }
  ];

  const leaderboard = await Project.aggregate(leaderboardPipeline);
}