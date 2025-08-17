import "./App.css";
import axios from "axios";
import { toast } from "react-toastify";

import React, { useState } from "react";
import { RiLogoutCircleRLine } from "react-icons/ri";
import { useNavigate } from "react-router-dom";

import InputField from "./components/InputField";
import AddButton from "./components/AddButton";
import List from "./components/List";

function App() {
  const navigate = useNavigate();
  const [newTitle, setNewTitle] = useState("");
  const [newDescription, setNewDescription] = useState("");
  const [isCompleteScreen, setIsCompleteScreen] = useState(false);
  // Inside App()
  const [refreshList, setRefreshList] = useState(false);

  const user = JSON.parse(localStorage.getItem("user"));
  const token = localStorage.getItem("token");

  const updateTitle = (title) => {
    setNewTitle(title);
  };

  const updateDescription = (title) => {
    setNewDescription(title);
  };

  const updateIsCompleteScreen = (status) => {
    setIsCompleteScreen(status);
  };

  const triggerRefresh = () => {
    setRefreshList((prev) => !prev); // flip value to trigger useEffect in List
  };

  const handleDelete = async (id) => {
    try {
      // const response =
      await axios.put(`http://localhost:3000/api/deleteTask/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      // console.log("delete message", response.data.message); // "Task updated successfully"
    } catch (error) {
      console.error("Error deleting task:", error);
      // Continue with local storage even if API fails
      console.log("Continuing with local storage only");
    }
  };

  const handleComplete = async (id) => {
    try {
      // const response =
      await axios.put(`http://localhost:3000/api/completeTask/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      await axios.post("http://localhost:3000/api/task-history", {
        task_id: id,
        user_id: user?.id,
        description: "Completed",
      });
      // console.log(response.data.message); // "Task updated successfully"
    } catch (error) {
      console.error("Error completing task:", error);
      // Continue with local storage even if API fails
      console.log("Continuing with local storage only");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    toast.warning("Logged Out!");
    navigate("/");
  };

  return (
    <>
      <div className="App">
        <h1>My Tasks</h1>
        <div className="name">
          {user?.fname} {user?.lname}
          <RiLogoutCircleRLine
            className="remove-icon"
            title="Logout?"
            onClick={() => handleLogout()}
          />
        </div>
        {/* <div class="container">
          <div class="middle"></div>
        </div> */}

        <div className="todo-wrapper">
          <div className="todo-input">
            <div className="todo-input-item input-field">
              <InputField
                id="task"
                type="text"
                value="TASK"
                placeholder="Add the task here..."
                newValue={newTitle}
                changeValue={updateTitle}
              />
            </div>

            <div className="todo-input-item input-field">
              <InputField
                id="description"
                type="text"
                value="DESCRIPTION "
                placeholder="Details (optional)"
                newValue={newDescription}
                changeValue={updateDescription}
              />
            </div>

            <div className="todo-input-item button-field">
              <AddButton
                title={newTitle}
                description={newDescription}
                changeValue={updateTitle}
                changeDescription={updateDescription}
                // onclick ={addtodo}, re render the list component
                onTaskAdded={triggerRefresh} //pass function to tell App to refresh list
              />
            </div>
          </div>

          <List
            user_id={user?.id}
            isCompleteScreen={isCompleteScreen}
            changeIsCompleteScreen={updateIsCompleteScreen}
            handleDelete={handleDelete}
            handleComplete={handleComplete}
            refreshTrigger={refreshList} // 👈 pass flag to List
          />
        </div>
      </div>
    </>
  );
}

export default App;
