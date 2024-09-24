const Service = require("../schemas/serviceSchema")
const { parseObjectStringValueToInt } = require("../utils/parseObjectStringValueToInt")

exports.getServices = async (req, res) => {
    const result = await Service.find().sort({ _id: -1 })
    res.status(200).send({ success: true, message: 'All Service List is here...', data: result })
}
exports.getServicesTitleAndID = async (req, res) => {
    const result = await Service.find()?.select({
        _id: 1,
        title: 1,
    })
    res.status(200).send({ success: true, message: 'All Service List is here...', data: result })
}

exports.postService = async (req, res) => {
    const body = req.body
    console.log("🚀 ~ exports.postService= ~ body:", body)
    try {
        if (body) {
            const newService = new Service(body)
            const result = await newService.save()
            console.log("🚀 ~ exports.postService= ~ result:", result)
            res.status(200).send({ success: true, message: 'Service Inserted Successfully', data: result })
        }
    } catch (error) {
        console.log("error: ", error)
        res.status(500).send({ success: false, message: "Service Inserting Occurred", error })
    }

}
exports.updateService = async (req, res) => {
    try {
        const { id, body } = req.body
        let result = await Service.findByIdAndUpdate(id, body, { new: true })
        res.send({ success: true, message: "service updated successfully", data: result })
    } catch (error) {
        res.status(500).send({ success: false, message: "service updated failed", error })
    }

}

exports.deleteService = async (req, res) => {
    try {
        const { id } = req.params
        if (id) {
            const result = await Service.findByIdAndDelete(id, { new: true })
            res.status(200).send({ success: true, message: 'Service deleted Successfully', data: result })
        }
    } catch (error) {
        res.status(500).send({ success: false, message: "service deletion failed", error })
    }
}


exports.getSingleService = async (req, res) => {
    const { id } = req.params;

    try {
        const service = await Service.findById(id);
        if (!service) {
            return res.status(404).json({ message: 'Service not found' });
        }
        res.status(200).send({ success: true, message: 'Get service successfully', data: service })
    } catch (error) {
        res.status(500).json({ message: 'Failed to retrieve service', error });
    }
};