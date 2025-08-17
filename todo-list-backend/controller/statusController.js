const { Status } = require("../model/statusModel");

const addStatus = async (req, res) => {
  try {
    const payload = {
      name: req.body.name,
    };

    const createdStatus = await Status.create(payload);
    return res
      .status(201)
      .json({ message: "Status created successfully", Status: createdStatus });
  } catch (error) {
    console.error("Error creating Status:", error);
    return res
      .status(500)
      .json({ message: "Failed to create Status", error: error.message });
  }
};

module.exports = { addStatus };
