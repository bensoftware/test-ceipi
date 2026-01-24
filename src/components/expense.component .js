import React, { Component } from "react";
import Form from "react-validation/build/form";
import Input from "react-validation/build/input";
import CheckButton from "react-validation/build/button";
import { connect } from "react-redux";
import Expense from "../services/expense.service";

const required = (value) => {
  if (!value) {
    return (
      <div className="alert alert-danger" role="alert">
        This field is required!
      </div>
    );
  }
};

const vamount = (value) => {
  if (value <= 0) {
    return (
      <div className="alert alert-danger" role="alert">
        The amount must be greater than 0.
      </div>
    );
  }
};

const description = (value) => {
  if (value.length < 10 || value.length > 255) {
    return (
      <div className="alert alert-danger" role="alert">
        The description must be between 10 and 255 characters.
      </div>
    );
  }
};


export  class expense extends Component {
  constructor(props) { 
    super(props);

    this.state = {
      amount: "",
      category: "",
      date: new Date().toISOString().split('T')[0],
      description: "",
      successful: false,
      message: ""
    };
  }

  onChangeAmount = (e) => {
    this.setState({
      amount: e.target.value,
    });
  };

  onChangeCategory = (e) => {
    this.setState({
      category: e.target.value,
    });
  };

  onChangeDate = (e) => {
    this.setState({
      date: e.target.value,
    });
  };

  onChangeDescription = (e) => {
    this.setState({
      description: e.target.value,
    });
  };

  handleAddExpense = (e) => {
    e.preventDefault();

    this.setState({
      message: "",
      successful: false,
    });

    this.form.validateAll();

        const { dispatch, history } = this.props;

    // Manual validation for select and textarea
    let errors = [];
    if (!this.state.category) {
      errors.push("Catégorie est requise");
    }
    if (!this.state.description || this.state.description.length < 10 || this.state.description.length > 255) {
      errors.push("La description doit contenir entre 10 et 255 caractères");
    }
    if (this.state.amount <= 0) {
      errors.push("Le montant doit être supérieur à 0");
    }

    if (errors.length > 0) {
      this.setState({
        message: errors.join(", "),
        successful: false,
      });
      return;
    }

    if (this.checkBtn.context._errors.length === 0) {
      Expense.create(
        this.state.category,
        this.state.date,
        this.state.description,
        this.state.amount,
      ).then(
         history.push("/expense/list"),
          window.location.reload(),
        (error) => {
          const resMessage =
            (error.response &&
              error.response.data &&
              error.response.data.message) ||
            error.message ||
            error.toString();

          this.setState({
            successful: false,
            message: resMessage,
          });
        }
      );
    }
  };

  render() {
    return (
      <div className="col-md-12">
        <div className="card card-container">
          <Form
            onSubmit={this.handleAddExpense}
            ref={(c) => {
              this.form = c;
            }}
          >
            {!this.state.successful && (
              <div>
                <div className="form-group">
                  <label htmlFor="amount">Montant</label>
                  <Input
                    type="number"
                    step="0.01"
                    className="form-control"
                    name="amount"
                    value={this.state.amount}
                    onChange={this.onChangeAmount}
                    validations={[required, vamount]}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="category">Catégorie</label>
                  <select
                    className="form-control"
                    name="category"
                    value={this.state.category}
                    onChange={this.onChangeCategory}
                  >
                    <option value="">Sélectionnez une catégorie</option>
                    <option value="Alimentation">Alimentation</option>
                    <option value="Transport">Transport</option>
                    <option value="Logement">Logement</option>
                    <option value="Loisirs">Loisirs</option>
                    <option value="Santé">Santé</option>
                    <option value="Éducation">Éducation</option>
                    <option value="Autres">Autres</option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="date">Date</label>
                  <input
                    type="date"
                    className="form-control"
                    name="date"
                    value={this.state.date}
                    onChange={this.onChangeDate}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="description">Description</label>
                  <textarea
                    className="form-control"
                    name="description"
                    value={this.state.description}
                    onChange={this.onChangeDescription}
                  />
                </div>

                <div className="form-group">
                  <button className="btn btn-primary btn-block">Ajouter Dépense</button>
                </div>
              </div>
            )}

            {this.state.message && (
              <div className="form-group">
                <div
                  className={
                    this.state.successful
                      ? "alert alert-success"
                      : "alert alert-danger"
                  }
                  role="alert"
                >
                  {this.state.message}
                </div>
              </div>
            )}
            <CheckButton
              style={{ display: "none" }}
              ref={(c) => {
                this.checkBtn = c;
              }}
            />
          </Form>
        </div>
      </div>
    );
  }
}

function mapStateToProps(state) {
  return {
    message: state.message ? state.message.message : null,
  };
}

export default connect(mapStateToProps)(expense);
