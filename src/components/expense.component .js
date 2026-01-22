import React, { Component } from "react";

import UserService from "../services/expense.service";

export default class expense extends Component {
  constructor(props) {
    super(props);

    this.state = {
      content: ""
    };
  }

}
