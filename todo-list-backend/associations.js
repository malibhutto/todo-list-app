const { Priority } = require("./model/priorityModel");
const { Status } = require("./model/statusModel");
const { TaskHistory } = require("./model/taskHistoryModel");
const { Task } = require("./model/taskModel");
const { User } = require("./model/userModel");

User.hasMany(Task, {
  foreignKey: "user_id",
});
Task.belongsTo(User, { foreignKey: "user_id" });

User.hasMany(TaskHistory, {
  foreignKey: "user_id",
});
TaskHistory.belongsTo(User, { foreignKey: "user_id" });

Task.hasMany(TaskHistory, {
  foreignKey: "task_id",
});
TaskHistory.belongsTo(Task, { foreignKey: "task_id" });

Priority.hasMany(Task, {
  foreignKey: "priority_id",
});
Task.belongsTo(Priority, { foreignKey: "priority_id" });

Status.hasMany(Task, {
  foreignKey: "status_id",
});
Task.belongsTo(Status, { foreignKey: "status_id" });
