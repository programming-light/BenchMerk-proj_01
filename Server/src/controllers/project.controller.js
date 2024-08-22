
const Project = require("../schemas/projectSchema");
const Service = require("../schemas/serviceSchema");

exports.getClients = async (req, res) => {
  try {
    const clients = await Project.find().select({
      client: 1,
      _id: 1,
      project_name: 1,
      createdAt: 1
    });
    console.log("🚀 ~ clients ~ clients:", clients)

    if (!clients || clients.length === 0) {
      return res.status(404).send({ success: false, message: "No projects found" });
    }

    // Map over each client and spread the client object properties, excluding the original client object
    const updatedClients = clients.map(client => {
      const { client: clientData, ...rest } = client.toObject();
      return { ...rest, ...clientData };
    });

    res.status(200).send({ success: true, message: "Gathered all Data", data: updatedClients });
  } catch (error) {
    console.error(error);
    res.status(500).send({ success: false, message: "An error occurred when getting projects", error });
  }
};


exports.getProjects = async (req, res) => {
  try {
    const projects = await Project.find();

    if (!projects || projects.length === 0) {
      return res.status(404).send({ success: false, message: "No projects found" });
    }

    const updatedProjects = await Promise.all(
      projects.map(async (project) => {
        const serviceId = project?.service;

        if (!serviceId) {
          return project.toObject();
        }

        const service = await Service.findById(serviceId).select({ _id: 1, title: 1 });

        if (!service) {
          return project.toObject();
        }

        return { ...project.toObject(), service };
      })
    );

    res.status(200).send({ success: true, message: "Gathered all Data", data: updatedProjects });
  } catch (error) {
    console.error(error);
    res.status(500).send({ success: false, message: "An error occurred when6 getting projects", error });
  }
};
exports.postProjects = async (req, res) => {
  try {
    const data = req.body
    const newProject = new Project(data)
    const result = await newProject.save()
    res.send({ success: true, message: "data inserted successfully" })
  } catch (error) {
    res.status(501).send({ error: "server error", errorDetails: error })
  }
};
exports.putProjects = async (req, res) => {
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
    res.status(200).send({ success: true, message: "Project Updated" });
  } catch (error) {
    console.error(error);
    res.status(500).send({ success: false, message: "Internal Server Error" });
  }
};



// single project
exports.getSingleProject = async (req, res) => {
  try {
    const { id } = req.params
    const result = await Project.findById(id)
    console.log("🚀 ~ exports.getSingleProject= ~ result:", result)

    // const serviceId = result?.data?.service
    // const service = await Service.findById(serviceId).select({ _id: 1, title: 1 });



    // return { ...project.toObject(), service };

    if (result === null || !result) {
      res.status(404).send({ success: false, data: {}, message: `item dose not Exist` });
    } else {
      res.send({ success: true, data: result, message: "Data Founded Successfully" });
    }
  } catch (err) {
    res.status(501).send({ error: "server error", errorDetails: err, });
  }
};


// delete project
exports.deleteProject = async (req, res) => {
  try {
    const { id } = req.params
    const result = await Project.findByIdAndDelete(id)
    if (result === null || !result) {
      res.status(404).send({ success: false, data: {}, message: `item dose not Exist` });
    } else {
      res.send({ success: true, data: result, message: "Data Deleted Successfully" });
    }
  } catch (err) {
    res.status(501).send({ error: "server error", errorDetails: err, });
  }
};