const { sequelize } = require("../config/dbConnect");
const { DataTypes, Model } = require("sequelize");

class Priority extends Model {}

Priority.init(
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
        isIn: [["low", "medium", "high", "urgent"]],
      },
    },
  },
  {
    sequelize,
    modelName: "Priority",
    tableName: "priorities",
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

module.exports = { Priority };
