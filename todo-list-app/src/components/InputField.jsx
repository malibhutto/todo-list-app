import React from "react";
import "../App.css";

const InputField = (props) => {
  return (
    <>
      {/* <label>{props.value}</label> */}
      <input
        id={props.id}
        type={props.type}
        value={props.newValue}
        placeholder={props.placeholder}
        onChange={(e) => props.changeValue(e.target.value)}
      />
    </>
  );
};

export default InputField;
