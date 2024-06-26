
const Project = require("../schemas/projectSchema");

exports.getProjects = async(req, res) => {
 res.send('hello')
};
exports.postProjects = async(req, res) => {
  try {
    const data = req.body
    const newProject = new Project(data)  
  const result = await newProject.save()
console.log(result)
res.send({success:true, message:"data inserted successfully"})
  } catch (error) {
    res.status(501).send({error:"server error" , errorDetails:error})
  }
};
exports.putProjects = async(req, res) => {
  const { id, data } = req.body;

  // Validate presence of required fields
  if (!id || !data) {
    return res.status(400).send({ success: false, message: "Missing required fields: id or data" });
  }

  try {
    
    const result = await Project.findByIdAndUpdate(id, data, { new: true });
    if (!result) {
      return res.status(404).send({ success: false, message: "Project not found" });
    }
    console.log(result);
res.status(200).send({ success: true, data: result });
  } catch (error) {
     console.error(error);
    res.status(500).send({ success: false, message: "Internal Server Error" });
  }
};



// single project
exports.getSingleProject= async(req, res)=>{
  try{
    const {id} = req.params
    const result = await Project.findById(id)
    console.log(result)
    if(result === null || !result){
      res.status(404).send({ success:false, data: {}, message: `item dose not Exist` });
    }else{
      res.send({ success:true, data: result, message: "Data Founded Successfully" });
    }
   }catch(err){
    res.status(501).send({ error:"server error", errorDetails: err,  });
   }
};