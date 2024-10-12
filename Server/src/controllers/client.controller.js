exports.getClient = (req, res) => {
  res.json({ message: "you are on clients route" });
};
exports.postClient = (req, res) => {};
exports.putClient = (req, res) => {
 const {id} = req.params
  res.json({message:`updated client successfully: ` + id})
};
