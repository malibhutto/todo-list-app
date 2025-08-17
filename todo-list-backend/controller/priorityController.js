const { Priority } = require("../model/priorityModel");

const addPriority = async (req, res) => {
  try {
    const payload = {
      name: req.body.name,
    };

    const createdPriority = await Priority.create(payload);
    return res.status(201).json({
      message: "Priority created successfully",
      Priority: createdPriority,
    });
  } catch (error) {
    console.error("Error creating Priority:", error);
    return res
      .status(500)
      .json({ message: "Failed to create Priority", error: error.message });
  }
};

module.exports = { addPriority };
