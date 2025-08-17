import { useState } from "react";
import InputField from "./InputField";
import SignUpBtn from "./SignUpBtn";
import "../App.css";

import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const LogIn = () => {
  const navigate = useNavigate();
  // const user = JSON.parse(localStorage.getItem("user"));
  // if (user) {
  //   navigate("/");
  // }
  const [newEmail, setNewEmail] = useState("");
  const [newPassword, setNewPassword] = useState("");

  const updateEmail = (email) => {
    setNewEmail(email);
  };
  const updatePassword = (password) => {
    setNewPassword(password);
  };

  const handleLogIn = async () => {
    const userLogin = {
      email: newEmail,
      password: newPassword,
    };

    try {
      const res = await axios.post(
        "http://localhost:3000/api/login",
        userLogin
      );

      console.log(res);

      if (res.data.success) {
        localStorage.setItem("token", res.data.token);
        localStorage.setItem("user", JSON.stringify(res.data.user));
        // localStorage.setItem("fname", res.data.fname);

        toast.success("Logged in successfully!");
        navigate("/home"); // Go to home page
      } else {
        // toast.error("Invalid credentials!");
        console.error("res.data.success is false");
        return;
      }

      // console.log("logged in successfully:", res.data);
    } catch (error) {
      if (error.response && error.response.status === 401) {
        // console.error("Invalid email or password");
      } else {
        console.error("Login error:", error.message);
      }
      toast.error("Login failed. Please check your credentials.");
      // Continue with local storage even if API fails
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault(); // Prevent page refresh
    // console.log(
    //   `email: ${newEmail} ${newEmail.length} pass: ${newPassword} ${newPassword.length}`
    // );
    if (!newEmail.length || !newPassword.length) {
      toast.error("Please enter both email and password.");
      return;
    }
    handleLogIn();
  };

  return (
    <>
      <h1>Log In</h1>

      {/* <div className="signup-wrapper"> */}
      <form id="login-form" onSubmit={handleSubmit} className="signup-wrapper">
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
        </div>
        <SignUpBtn handleSignUp={handleSubmit} text="Log In" />
        {/* </div> */}
      </form>
      <div className="signup-link-container">
        <Link to="/signup" className="signup-link">
          Don't have an account? Sign Up
        </Link>
      </div>
    </>
  );
};

export default LogIn;
