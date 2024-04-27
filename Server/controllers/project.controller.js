exports.getProjects = (req, res) => {
  res.json({ message: "you are on projects route" });
};
exports.postProjects = (req, res) => {};
exports.putProjects = (req, res) => {};


// single project
exports.getSingleProject=(req, res)=>{
const {id}= req.params
res.json({ message: "you  project updated successfully: "+ id })
};