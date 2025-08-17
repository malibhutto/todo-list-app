const { sequelize } = require("../config/dbConnect");
const { DataTypes, Model } = require("sequelize");

class Status extends Model {}

Status.init(
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    name: {
      type: DataTypes.STRING(50),
      allowNull: false,
      unique: true,
      validate: {
        len: [1, 50],
        notEmpty: true,
        isIn: [["pending", "in_progress", "completed", "cancelled"]],
      },
    },
  },
  {
    sequelize,
    modelName: "Status",
    tableName: "statuses",
    timestamps: true,
    paranoid: true,
    indexes: [
      {
        unique: true,
        fields: ["name"],
      },
    ],
  }
);

module.exports = { Status };
