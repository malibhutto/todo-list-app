import React from "react";
import InputField from "./InputField";
import SignUpBtn from "./SignUpBtn";
import axios from "axios";
import "../App.css";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const SignUp = () => {
  const [newFName, setNewFname] = React.useState("");
  const [newLName, setNewLname] = React.useState("");
  const [newEmail, setNewEmail] = React.useState("");
  const [newPassword, setNewPassword] = React.useState("");
  const [newConfirmPassword, setNewConfirmPassword] = React.useState("");
  const navigate = useNavigate();

  const updateFName = (fname) => {
    setNewFname(fname);
  };
  const updateLName = (lname) => {
    setNewLname(lname);
  };
  const updateEmail = (email) => {
    setNewEmail(email);
  };
  const updatePassword = (password) => {
    setNewPassword(password);
  };
  const updateConfirmPassword = (confirmPassword) => {
    setNewConfirmPassword(confirmPassword);
  };

  const handleSignUp = async () => {
    if (
      !newFName ||
      !newLName ||
      !newEmail ||
      !newPassword ||
      !newConfirmPassword
    ) {
      toast.error("Please enter complete info.");
      return;
    }

    if (newPassword !== newConfirmPassword) {
      toast.error("Passwords do not match");
      return;
    }

    if (newPassword.length < 6) {
      toast.error("Password must be at least 6 characters long.");
      return;
    }

    const newUser = {
      fname: newFName,
      lname: newLName,
      email: newEmail,
      password: newPassword,
    };

    try {
      // const response =
      await axios.post("http://localhost:3000/api/users", newUser);
      // console.log("Data sent successfully:", response.data);
      toast.success("Account created successfully!");
      navigate("/"); // Redirect to login page
    } catch (error) {
      console.error("Error sending data:", error);
      toast.error("Failed to create account. Please try again.");
      // Continue with local storage even if API fails
      console.log("Continuing with local storage only");
    }
  };

  return (
    <>
      <h1>Sign Up</h1>

      <div className="signup-wrapper">
        <div className="signup-name">
          <div className="signup-input-item">
            <InputField
              id="first_name"
              type="text"
              // value="FIRST NAME "
              placeholder="First Name"
              newValue={newFName}
              changeValue={updateFName}
            />
          </div>

          <div className="signup-input-item">
            <InputField
              id="last_name"
              type="text"
              // value="LAST NAME "
              placeholder="Last Name"
              newValue={newLName}
              changeValue={updateLName}
            />
          </div>
        </div>

        <div className="signup-input">
          <div className="signup-input-item">
            <InputField
              id="email"
              type="email"
              // value="EMAIL"
              placeholder="Email"
              newValue={newEmail}
              changeValue={updateEmail}
            />
          </div>

          <div className="signup-input-item">
            <InputField
              id="password"
              type="password"
              // value="PASSWORD "
              placeholder="Password"
              newValue={newPassword}
              changeValue={updatePassword}
            />
          </div>

          <div className="signup-input-item">
            <InputField
              id="confirm_password"
              type="password"
              // value="PASSWORD "
              placeholder="Confirm Password"
              newValue={newConfirmPassword}
              changeValue={updateConfirmPassword}
            />
          </div>
        </div>
        <SignUpBtn handleSignUp={handleSignUp} text="Sign Up" />
      </div>
      <div className="signup-link-container">
        <Link to="/" className="signup-link">
          Already have an account? Log In
        </Link>
      </div>
    </>
  );
};

export default SignUp;
