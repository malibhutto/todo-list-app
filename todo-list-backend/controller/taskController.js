const { Task } = require("../model/taskModel");
const { TaskHistory } = require("../model/taskHistoryModel");

const addTask = async (req, res) => {
  try {
    const payload = {
      user_id: req.body.user_id,
      priority_id: req.body.priority_id,
      name: req.body.name,
      description: req.body.description,
      due_date: req.body.due_date,
      status_id: req.body.status_id,
    };
    // console.log("before");
    const createdTask = await Task.create(payload);
    // console.log("created task", createdTask);
    // console.log("after");
    return res
      .status(201)
      .json({ message: "Task created successfully", Task: createdTask });
  } catch (error) {
    console.error("Error creating Task:", error);
    return res
      .status(500)
      .json({ message: "Failed to create Task", error: error.message });
  }
};

const getTasks = async (req, res) => {
  try {
    const { user_id, status_id } = req.params; // get id from URL

    const items = await Task.findAll({
      where: { user_id: user_id, status_id: status_id }, // assuming status_id 1 is for active tasks
    });

    if (!items || items.length === 0) {
      // return res.status(404).json({ message: "No records found" }); this is typing
      return res.status(200).json([]);
    }

    return res.status(200).json(items);
  } catch (error) {
    console.error("Error fetching records:", error);
    return res.status(500).json({ message: "Server error" });
  }
};

const completeTask = async (req, res) => {
  try {
    // const { status_id } = req.body; // attribute to update
    const { task_id } = req.params; // row ID
    console.log(task_id);

    const [updated] = await Task.update(
      { status_id: 3 }, // fields to update
      { where: { id: task_id } } // condition
    );

    if (updated === 0) {
      return res.status(404).json({ message: "Task not found" });
    }

    return res.json({ message: "Task updated successfully" });
  } catch (error) {
    console.error("Error updating task:", error);
    return res.status(500).json({ error: "Failed to update task" });
  }
};

const deleteTask = async (req, res) => {
  try {
    const { task_id } = req.params; // row ID
    console.log(task_id);

    await Task.destroy({
      where: { id: task_id },
    });
    return res.json({ message: "Task soft deleted" });
  } catch (error) {
    console.error("Error deleing task:", error);
    return res.status(500).json({ error: "Failed to delete task" });
  }
};

const addTaskHistory = async (req, res) => {
  try {
    const payload = {
      task_id: req.body.task_id,
      user_id: req.body.user_id,
      // updated_at: req.body.updated_at,
      description: req.body.description,
    };

    const createdTaskHistory = await TaskHistory.create(payload);
    return res.status(201).json({
      message: "Task History created successfully",
      TaskHistory: createdTaskHistory,
    });
  } catch (error) {
    console.error("Error creating Task History:", error);
    return res
      .status(500)
      .json({ message: "Failed to create Task History", error: error.message });
  }
};

module.exports = {
  addTask,
  getTasks,
  addTaskHistory,
  completeTask,
  deleteTask,
};
