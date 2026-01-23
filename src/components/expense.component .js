import React, { Component } from "react";
import Form from "react-validation/build/form";
import Input from "react-validation/build/input";
import CheckButton from "react-validation/build/button";
import { isEmail } from "validator";
import { connect } from "react-redux";
import UserService from "../services/expense.service";

const required = (value) => {
  if (!value) {
    return (
      <div className="alert alert-danger" role="alert">
        This field is required!
      </div>
    );
  }
};


const description = (value) => {
  if (value.length < 10 || value.length > 255) {
    return (
      <div className="alert alert-danger" role="alert">
        The description at least  15 characters.
      </div>
    );
  }
};


export default class expense extends Component {
  constructor(props) { 
    super(props);

    this.state = {
      content: ""
    };
  }

}
