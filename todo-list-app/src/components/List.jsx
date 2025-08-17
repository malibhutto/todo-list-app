import React from "react";
import { MdRemoveCircleOutline } from "react-icons/md";
import { PiCheckCircleBold } from "react-icons/pi";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

import "../App.css";
import axios from "axios";
import dayjs from "dayjs";
import { toast } from "react-toastify";

const List = (props) => {
  const navigate = useNavigate();

  const [todo, setToDo] = useState([]);
  const [done, setDone] = useState([]);
  const [loading, setLoading] = useState(false);

  const user = JSON.parse(localStorage.getItem("user"));
  const token = localStorage.getItem("token");

  const fetchTodo = async () => {
    setLoading(true);
    try {
      const response = await axios.get(
        `http://localhost:3000/api/getTasks/${user.id}/1`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setToDo(response.data); // Store tasks in state
    } catch (error) {
      if (error.response) {
        // Check if token is invalid
        if (
          error.response.status === 401 ||
          error.response.data.message === "InvalidToken"
        ) {
          toast.error("Your session is invalid. Please log in again.");
          localStorage.removeItem("token");
          localStorage.removeItem("user");
          // window.location.href = "/"; // redirect to login
          navigate("/");
        }
      } else {
        console.error("Error fetching tasks:", error.message);
      }
    } finally {
      setLoading(false);
    }
  };

  const fetchDone = async () => {
    setLoading(true);
    try {
      const response = await axios.get(
        `http://localhost:3000/api/getTasks/${user.id}/3`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      setDone(response.data); // Store tasks in state
    } catch (error) {
      if (error.response) {
        // Check if token is invalid
        if (
          error.response.status === 401 ||
          error.response.data.message === "InvalidToken"
        ) {
          toast.error("Your session is invalid. Please log in again.");
          localStorage.removeItem("token");
          localStorage.removeItem("user");
          // window.location.href = "/"; // redirect to login
          navigate("/");
        }
      } else {
        console.error("Error fetching tasks:", error.message);
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!props.isCompleteScreen) {
      fetchTodo();
    } else {
      fetchDone();
    }
  }, [props.refreshTrigger, props.isCompleteScreen]);

  // Optimized handlers that update UI immediately without re-fetching
  const handleComplete = async (id) => {
    // Remove from todo list immediately for better UX
    setToDo((prev) => prev.filter((task) => task.id !== id));

    try {
      await props.handleComplete(id);
      // Refresh the lists after successful API call
      fetchTodo();
      fetchDone();
      toast.success("Task Completed!");
    } catch (error) {
      // If API fails, revert the UI change
      fetchTodo();
      console.error("Failed to complete task:", error);
    }
  };

  const handleDelete = async (id) => {
    // Remove from current list immediately for better UX
    if (!props.isCompleteScreen) {
      setToDo((prev) => prev.filter((task) => task.id !== id));
    } else {
      setDone((prev) => prev.filter((task) => task.id !== id));
    }

    try {
      await props.handleDelete(id);
      // Refresh the lists after successful API call

      toast.warning("Task Deleted!");
      fetchTodo();
      fetchDone();
    } catch (error) {
      // If API fails, revert the UI change
      fetchTodo();
      fetchDone();
      console.error("Failed to delete task:", error);
    }
  };

  return (
    <>
      <div className="btn-area">
        <button
          className={`secondaryBtn ${
            props.isCompleteScreen === false && "active"
          }`}
          onClick={() => {
            fetchDone();
            props.changeIsCompleteScreen(false);
          }}
          disabled={loading}
        >
          To Do
        </button>
        <button
          className={`secondaryBtn ${
            props.isCompleteScreen === true && "active"
          }`}
          onClick={() => {
            fetchTodo();
            props.changeIsCompleteScreen(true);
          }}
          disabled={loading}
        >
          Done
        </button>
      </div>

      {loading && (
        <div className="loading-message">
          <p>Loading tasks...</p>
        </div>
      )}

      <div className="todo-list">
        {!props.isCompleteScreen &&
          todo.map((item, index) => (
            <div className="todo-list-item" key={index}>
              <div>
                <h3>{item.name}</h3> {/* If your DB field is 'name' */}
                <p>{item.description}</p>
              </div>
              <div>
                <PiCheckCircleBold
                  className="done-icon"
                  title="Complete?"
                  onClick={() => handleComplete(item.id)}
                />
                <MdRemoveCircleOutline
                  className="remove-icon"
                  title="Delete?"
                  onClick={() => handleDelete(item.id)}
                />
              </div>
            </div>
          ))}

        {props.isCompleteScreen &&
          done.map((item, index) => (
            <div className="todo-list-item" key={index}>
              <div>
                <h3>{item.name}</h3> {/* If your DB field is 'name' */}
                <p>{item.description}</p>
                <p>
                  <small>
                    Created On:{" "}
                    {dayjs(item.createdAt).format("DD MMM YYYY, hh:mm A")}
                    <br />
                    Completed On:{" "}
                    {dayjs(item.updatedAt).format("DD MMM YYYY, hh:mm A")}
                  </small>
                </p>
              </div>
              <div>
                <MdRemoveCircleOutline
                  className="remove-icon"
                  title="Delete?"
                  onClick={() => handleDelete(item.id)}
                />
              </div>
            </div>
          ))}
      </div>
    </>
  );
};

export default List;
