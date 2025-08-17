const { sequelize } = require("../config/dbConnect");
const { DataTypes, Model } = require("sequelize");

class Task extends Model {}

Task.init(
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    user_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: "users",
        key: "id",
      },
    },
    priority_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: "priorities",
        key: "id",
      },
    },
    name: {
      type: DataTypes.STRING(100),
      allowNull: false,
      validate: {
        len: [1, 100],
        notEmpty: true,
      },
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: true,
      // validate: {
      //   notEmpty: false,
      // },
    },
    due_date: {
      type: DataTypes.DATE,
      allowNull: false,
      validate: {
        isDate: true,
        isAfterNow(value) {
          if (new Date(value) <= new Date()) {
            throw new Error("Due date must be in the future");
          }
        },
      },
    },
    status_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: "statuses",
        key: "id",
      },
    },
  },
  {
    sequelize,
    modelName: "Task",
    tableName: "tasks",
    timestamps: true,
    paranoid: true,
    indexes: [
      {
        fields: ["user_id"],
      },
      {
        fields: ["status_id"],
      },
      {
        fields: ["priority_id"],
      },
    ],
  }
);

module.exports = { Task };
