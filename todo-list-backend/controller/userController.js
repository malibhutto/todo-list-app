// import bcrypt from "bcrypt";
const bcrypt = require("bcrypt");
const { User } = require("../model/userModel");

const addUser = async (req, res) => {
  const saltRounds = 10;
  try {
    const payload = {
      fname: req.body.fname,
      lname: req.body.lname,
      email: req.body.email,
      password: "",
    };

    //encrypting password before storing in db
    payload.password = await bcrypt.hash(req.body.password, saltRounds);

    const createdUser = await User.create(payload);
    return res
      .status(201)
      .json({ message: "User created successfully", user: createdUser });
  } catch (error) {
    console.error("Error creating user:", error);
    return res
      .status(500)
      .json({ message: "Failed to create user", error: error.message });
  }
};

module.exports = { addUser };
