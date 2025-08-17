const express = require("express");
const { addUser } = require("../controller/userController");
const {
  addTask,
  addTaskHistory,
  getTasks,
  completeTask,
  deleteTask,
} = require("../controller/taskController");
const { addStatus } = require("../controller/statusController");
const { addPriority } = require("../controller/priorityController");
const { login } = require("../controller/authController");
const authenticateToken = require("../middleware/authMiddleware");

const router = express.Router();

// router.post("/adduser", addUser);
// router.post("/addtask", addTask);
// router.post("/addtaskhistory", addTaskHistory);
// router.post("/addstatus", addStatus);
// router.post("/addpriority", addPriority);

// REST-style endpoints as documented in README
router.post("/api/users", addUser);
router.post("/api/statuses", addStatus);
router.post("/api/priorities", addPriority);
router.post("/api/task-history", addTaskHistory);

router.post("/api/tasks", authenticateToken, addTask);
router.get("/api/getTasks/:user_id/:status_id", authenticateToken, getTasks);
router.put("/api/completeTask/:task_id", completeTask);
router.put("/api/deleteTask/:task_id", deleteTask);

router.post("/api/login", login);

module.exports = router;
