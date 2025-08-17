const { sequelize } = require("../config/dbConnect");
const { DataTypes, Model } = require("sequelize");

class TaskHistory extends Model {}

TaskHistory.init(
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    task_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: "tasks",
        key: "id",
      },
    },
    user_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    // updated_at: {
    //   type: DataTypes.DATE,
    //   allowNull: false,
    // },
    description: {
      type: DataTypes.TEXT,
      allowNull: false,
      validate: {
        notEmpty: true,
      },
    },
  },
  {
    sequelize,
    modelName: "TaskHistory",
    tableName: "task_histories",
    timestamps: true,
    paranoid: true,
    indexes: [
      {
        fields: ["task_id"],
      },
      {
        fields: ["user_id"],
      },
    ],
  }
);

module.exports = { TaskHistory };
