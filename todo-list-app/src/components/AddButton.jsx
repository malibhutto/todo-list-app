import React from "react";
import "../App.css";
import axios from "axios";

import { MdAddCircleOutline } from "react-icons/md";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const AddButton = (props) => {
  const user = JSON.parse(localStorage.getItem("user"));
  const token = localStorage.getItem("token");
  const navigate = useNavigate();

  const handleAddToDo = async () => {
    if (!props.title.trim()) {
      toast.warning("Please enter a task title");
      return;
    }

    try {
      const response = await axios.post(
        "http://localhost:3000/api/tasks",
        {
          user_id: user?.id,
          priority_id: 1,
          name: props.title.trim(),
          description: props.description.trim(),
          due_date: "2026-10-31",
          status_id: 1,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const createdTask = response.data.Task;
      await axios.post("http://localhost:3000/api/task-history", {
        task_id: createdTask.id,
        user_id: user?.id,
        description: "Created",
      });
      toast.success("Task Added!");

      // Clear input fields after successful addition
      if (props.changeValue) props.changeValue("");
      if (props.changeDescription) props.changeDescription("");
      props.onTaskAdded(); // 👈 tell App to refresh
    } catch (error) {
      if (error.response) {
        // console.log('error.res.status:',error.response.status );

        // Check if token is invalid
        if (
          error.response.status === 401 ||
          error.response.data.message === "InvalidToken"
        ) {
          toast.error("Your session is invalid. Please log in again.");

          localStorage.removeItem("token");
          localStorage.removeItem("user");
          // window.location.href = "/"; // redirect to login
          navigate("/"); // Go to home page
        }
      } else {
        console.error("Error sending data:", error);
        // Continue with local storage even if API fails
        console.log("Continuing with local storage only");
      }
    }
  };
  return (
    <div>
      <button type="button" onClick={handleAddToDo} className="primaryBtn">
        <MdAddCircleOutline className="add-icon" />
      </button>
    </div>
  );
};

export default AddButton;
