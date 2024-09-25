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
      tempPassword: 0,
      resetPasswordToken: 0, resetPasswordExpires: 0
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
    const findUser = await User.findOne({ email }).select({ tempPassword: 0, resetPasswordToken: 0, resetPasswordExpires: 0, __v: 0 });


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
            password,
            tempPassword: password,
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



// Generate reset token and save to the user schema
exports.requestPasswordReset = async (req, res) => {
  const { email } = req.body;

  // Check if the user exists
  const user = await User.findOne({ email }).select({ tempPassword: 0, password: 0, __v: 0 });
  if (!user) {
    return res.status(200).send({ message: 'User with this email does not exist' });
  }
  if (user?.status !== "active") {
    return res.status(200).send({ message: 'You are not currently staff of Benchmark' });
  }

  // Generate a reset token
  const resetToken = jwt.sign({ email }, config.jwt.secret, { expiresIn: '1h' });
  const resetTokenExpiration = Date.now() + (3600000 * 1); // 1 hour expiration

  // Update user with the reset token and expiration
  user.resetPasswordToken = resetToken;
  user.resetPasswordExpires = resetTokenExpiration;

  await User.findByIdAndUpdate({ _id: user?._id }, user);

  // Send email with reset link
  const resetUrl = `${config.client_url}/reset-password/${resetToken}?expires=${resetTokenExpiration}`;
  await sendResetEmail(user.email, user.name, resetUrl);

  res.status(200).send({ success: true, message: 'Password reset link has been sent to your email.', user });
};

// email template of reset password
const sendResetEmail = async (email, name, resetLink) => {
  const mailOptions = {
    from: '"Benchmark" <info@bconsbd.com>',
    to: email,
    subject: 'Password Reset Request',
    html: `
        <!DOCTYPE html>
        <html>
        <head>
            <style>
                body { font-family: Arial, sans-serif; }
                img {
                    display: block;
                    margin: auto;
                    width: 200px;
                }
                .container { 
                    max-width: 600px; 
                    margin: auto; 
                    padding: 20px; 
                    border: 1px solid #ddd; 
                    border-radius: 10px; 
                }
                .header { 
                    color: #333; 
                    text-align: center; 
                }
                .message { 
                    color: #333; 
                    margin-top: 20px; 
                }
                .button { 
                    display: inline-block; 
                    padding: 10px 20px; 
                    color: #fff !important; 
                    background: #378a00;
                    border-radius: 5px; 
                    text-decoration: none; 
                    text-align: center; 
                    margin-top: 20px;
                }
                .footer { 
                    margin-top: 20px; 
                    text-align: center; 
                    color: #666; 
                    font-size: 12px; 
                }
            </style>
        </head>
        <body>
            <div class="container">
            <img src="https://i.ibb.co/PNgs74p/logo-2.jpg" class="bLogo" alt="Benchmark Logo" width="200px"/>

                <h1 class="header">Reset Your Password</h1>
                <p>Assalamualaikum ${name},</p>
                <p>We received a request to reset your password for your account at Benchmark.</p>
                <p class="message">Please click the link below to reset your password. This link will expire in <strong>1 hour</strong>.</p>
                <p style="text-align: center;">
                    <a href="${resetLink}" class="button">Reset Password</a>
                </p>
                <p>If you did not request a password reset, please ignore this email and your password will remain unchanged.</p>
                <p>Thank you,<br/>Benchmark Team</p>
            </div>

            <div class="footer">
                <p>&copy; 2024 Benchmark, All Rights Reserved.</p>
            </div>
        </body>
        </html>
        `,
  };

  await transporter.sendMail(mailOptions);
};


exports.resetPassword = async (req, res) => {
  const { token } = req.params;
  const { newPassword } = req.body;

  // Find user with matching reset token and ensure it hasn't expired
  const user = await User.findOne({
    resetPasswordToken: token,
    resetPasswordExpires: { $gt: Date.now() }
  });

  if (!user) {
    return res.status(200).send({ success: false, message: 'Invalid or expired token' });
  }
  const salt = await bcrypt.genSalt(config?.salt);
  const password = await bcrypt.hash(newPassword.trim(), salt);
  const data = {
    password, $unset: {
      resetPasswordToken: '',
      resetPasswordExpires: '',
      tempPassword: ''
    }
  }
  const result = await User.findByIdAndUpdate({ _id: user?._id }, data, { new: true });
  res.status(200).json({ success: true, message: 'Password successfully updated' });
};




exports.putUsers = async (req, res) => {
  try {

    const { id, body } = req.body
    let result;
    if (body?.password) {
      const password = await bcrypt.hash(body?.password, parseInt(config.salt));
      result = await User.findByIdAndUpdate(id, { ...body, password, $unset: { tempPassword: "" } }, { new: true, select: { password: 0, tempPassword: 0, resetPasswordToken: 0, resetPasswordExpires: 0 } })
    } else {
      result = await User.findByIdAndUpdate(id, body, { new: true, select: { password: 0, tempPassword: 0, resetPasswordToken: 0, resetPasswordExpires: 0 } })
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
      $lookup: {
        from: "attendances",
        let: { contributorId: "$contributors" },
        pipeline: [
          {
            $match: {
              $expr: {
                $or: [
                  { $in: ["$$contributorId", "$presents.user_id"] },
                  { $in: ["$$contributorId", "$absents"] }
                ]
              }
            }
          },
          {
            $project: {
              _id: 0,
              presentCount: {
                $size: {
                  $filter: {
                    input: "$presents",
                    as: "present",
                    cond: { $eq: ["$$present.user_id", "$$contributorId"] }
                  }
                }
              },
              absentCount: {
                $size: {
                  $filter: {
                    input: "$absents",
                    as: "absent",
                    cond: { $eq: ["$$absent", "$$contributorId"] }
                  }
                }
              }
            }
          }
        ],
        as: "attendanceData"
      }
    },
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
        },
        totalPresentDay: { $sum: { $sum: "$attendanceData.presentCount" } },
        totalAbsentsDay: { $sum: { $sum: "$attendanceData.absentCount" } }
      }
    },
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
      $match: {
        "contributorDetails.status": "active",
        "contributorDetails.job": { $exists: true, $ne: null }
      }
    },
    {
      $setWindowFields: {
        partitionBy: null,
        sortBy: { totalProjects: -1 }, // Sort only by totalProjects for the initial rank
        output: {
          rank: { $rank: {} }
        }
      }
    },
    {
      $sort: { rank: 1, totalPresentDay: -1 } // Then sort by rank and totalPresentDay for tie-breaking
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
        },
        totalPresentDay: 1,
        totalAbsentsDay: 1
      }
    },
    { $limit: 15 }
  ];

  try {
    const leaderboard = await Project.aggregate(leaderboardPipeline);
    console.log("🚀 ~ exports.getLeaderBoard= ~ leaderboard:", leaderboard);
    res.status(200).send({
      success: true,
      message: 'Found data',
      data: leaderboard
    });
  } catch (error) {
    console.error('Error fetching leaderboard data:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch leaderboard data',
      error: error.message
    });
  }
};

