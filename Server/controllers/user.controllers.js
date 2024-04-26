const users = require("../db/users.json")
exports.getUsers = (req, res) => {
  res.status(200).send(users);
};
exports.postUsers = (req, res) => {};
exports.putUsers = (req, res) => {};
