import React from "react";

const SignUpBtn = (props) => {
  return (
    <>
      <div className="signup-btn-area">
        <button
          type="submit"
          onClick={props.handleSignUp}
          className="sign-up-btn"
        >
          {props.text}
        </button>
      </div>
    </>
  );
};

export default SignUpBtn;
