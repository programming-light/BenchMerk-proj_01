
const Project = require("../schemas/projectSchema");
const Service = require("../schemas/serviceSchema");
const User = require("../schemas/userSchema");

exports.getClients = async (req, res) => {
  try {
    const clients = await Project.find().select({
      client: 1,
      _id: 1,
      project_name: 1,
      createdAt: 1
    }).sort({ _id: -1 });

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

// getCarousel
exports.getCarousels = async (req, res) => {
  try {
    const carousels = await Project.find({ 'settings.isHeroSlider': true }).select({
      project_name: 1,
      thumbnail: 1,
      short_description: 1
    }).sort({ _id: -1 });

    if (!carousels || carousels.length === 0) {
      return res.status(404).send({ success: false, message: "No Carousels  found" });
    }

    const updatedCarousels = carousels.map(slide => {
      const { project_name: title, thumbnail: img, short_description: des } = slide.toObject();
      return { title, img, des };
    });

    res.status(200).send({ success: true, message: "Gathered all Data", data: updatedCarousels });
  } catch (error) {
    console.error(error);
    res.status(500).send({ success: false, message: "An error occurred when getting projects", error });
  }
};


exports.getRelatedProjects = async (req, res) => {
  const { service } = req.params
  try {
    const projects = await Project.find({ service }).select({ _id: 1, thumbnail: 1, project_name: 1 }).sort({ _id: -1 });

    if (!Array.isArray(projects)) {
      return res.status(404).send({ success: false, message: "No Related projects found" });
    }

    res.status(200).send({ success: true, message: "Gathered all Data", data: projects });
  } catch (error) {
    console.error(error);
    res.status(500).send({ success: false, message: "An error occurred when getting projects", error });
  }
};


exports.getProjects = async (req, res) => {
  const { size, page } = req.query
  const skip = parseInt(page) * parseInt(size)
  try {
    const projects = await Project.find().skip(skip).limit(parseInt(size)).sort({ _id: -1 });
    const count = await Project.estimatedDocumentCount()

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

    res.status(200).send({ success: true, message: "Gathered all Data", data: updatedProjects, count });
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
    const { id } = req.params;

    // Fetch the project by ID
    let result = await Project.findById(id);

    if (!result) {
      return res.status(404).send({ success: false, data: {}, message: `Item does not exist` });
    }

    // Convert result to a plain JavaScript object
    result = result.toObject();

    // Fetch contributors' details
    const contributors = await User.find(
      { _id: { $in: result.contributors } },
      '-password -tempPassword -__v -role -status -resetPasswordToken -resetPasswordExpires'
    );
    // Convert 'avatar' to 'profilePicture'
    const contributorsWithProfilePicture = contributors.map(user => ({
      profilePicture: user.avatar,
      ...user.toObject()
    }));

    // Replace the contributors' array with the detailed objects
    result.contributors = contributorsWithProfilePicture;

    // Send the response
    res.status(200).send({ success: true, data: result, message: "Data found successfully" });
  } catch (err) {
    console.error(err);
    res.status(501).send({ error: "Server error", errorDetails: err });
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