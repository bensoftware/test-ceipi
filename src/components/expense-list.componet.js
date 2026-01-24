import React, { Component } from "react";
import { connect } from "react-redux";
import Expense from "../services/expense.service";

class ExpenseList extends Component {
  constructor(props) {
    super(props);
    this.state = {
      expenses: [],
      loading: false,
      currentPage: 1,
      itemsPerPage: 2,
      editingExpense: null,
      showModal: false,
      successful: false,
      message:"",
      searchTerm: "",
      editForm: {
        category: "",
        amount: "",
        date: "",
        description: ""
      }
    };
  }



  componentDidMount() {
    this.fetchExpenses();
  }
  

  fetchExpenses = () => {
    this.setState({ loading: true });
    Expense.getAllExpenses()
      .then(response => {
        this.setState({ expenses: response.data, loading: false });
      })
      .catch(error => {
        console.error(error);
        this.setState({ loading: false });
      });
  };

  handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this expense?")) {
      Expense.deleteExpense(id)
        .then(() => {
          this.fetchExpenses();
        })
        .catch(error => {
          console.error(error);
        });
    }
  };

  handleEdit = (expense) => {
    this.setState({
      editingExpense: expense,
      showModal: true,
      editForm: {
        category: expense.category,
        amount: expense.amount,
        date: expense.date,
        description: expense.description
      }
    });
  };

  handleUpdate = (e) => {
    e.preventDefault();
    const { editingExpense, editForm } = this.state;
    Expense.updateExpense(editingExpense.id, editForm.category, editForm.date, editForm.description, editForm.amount)
      .then(() => {
        this.setState({ showModal: false, editingExpense: null });
        this.fetchExpenses();
      })
      .catch(error => {
          const resMessage =
            (error.response &&
              error.response.data &&
              error.response.data.message) ||
            error.message ||
            error.toString();
            console.error(error);
          this.setState({
            successful: false,
            message: resMessage,
          });
        });
  };

  handlePageChange = (page) => {
    this.setState({ currentPage: page });
  };

  render() {
    const { expenses, loading, currentPage, itemsPerPage, showModal, editForm, searchTerm } = this.state;
    const filteredExpenses = expenses.filter(expense => {
      const term = searchTerm.toLowerCase();
      return expense.category.toLowerCase().includes(term) ||
             expense.amount.toString().includes(term) ||
             expense.date.includes(term) ||
             expense.description.toLowerCase().includes(term);
    });
    const totalPages = Math.ceil(filteredExpenses.length / itemsPerPage);
    const startIndex = (currentPage - 1) * itemsPerPage;
    const currentExpenses = filteredExpenses.slice(startIndex, startIndex + itemsPerPage);

    return (
      <div className="container">
        <h2>Expense List</h2>
        <input
          type="text"
          placeholder="Search expenses..."
          value={this.state.searchTerm}
          onChange={(e) => this.setState({ searchTerm: e.target.value, currentPage: 1 })}
          className="form-control mb-3"
        />
        {loading ? (
          <p>Loading...</p>
        ) : (
          <>
            <table className="table table-striped">
              <thead>
                <tr>
                  <th>Category</th>
                  <th>Amount</th>
                  <th>Date</th>
                  <th>Description</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {currentExpenses.map(expense => (
                  <tr key={expense.id}>
                    <td>{expense.category}</td>
                    <td>{expense.amount}</td>
                    <td>{expense.date}</td>
                    <td>{expense.description}</td>
                    <td>
                      <button className="btn btn-sm btn-primary" onClick={() => this.handleEdit(expense)}>Edit</button>
                      <button className="btn btn-sm btn-danger ml-2" onClick={() => this.handleDelete(expense.id)}>Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p><strong>Total Amount: ${expenses.reduce((sum, expense) => sum + parseFloat(expense.amount || 0), 0).toFixed(2)}</strong></p>
            <nav>
              <ul className="pagination">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                  <li key={page} className={`page-item ${page === currentPage ? 'active' : ''}`}>
                    <button className="page-link" onClick={() => this.handlePageChange(page)}>{page}</button>
                  </li>
                ))}
              </ul>
            </nav>
          </>
        )}

        {showModal && (
          <div className="modal show d-block" tabIndex="-1">
            <div className="modal-dialog">
              <div className="modal-content">
                <div className="modal-header">
                  <h5 className="modal-title">Edit Expense</h5>
                  <button type="button" className="close" onClick={() => this.setState({ showModal: false })}>
                    <span>&times;</span>
                  </button>
                </div>
                <div className="modal-body">
                  <form onSubmit={this.handleUpdate}>
                    <div className="form-group">
                      <label>Category</label>
                      <select
                        className="form-control"
                        value={editForm.category}
                        onChange={(e) => this.setState({ editForm: { ...editForm, category: e.target.value } })}
                      >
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
                      <label>Amount</label>
                      <input
                        type="number"
                        step="0.01"
                        className="form-control"
                        value={editForm.amount}
                        onChange={(e) => this.setState({ editForm: { ...editForm, amount: e.target.value } })}
                      />
                    </div>
                    <div className="form-group">
                      <label>Date</label>
                      <input
                        type="date"
                        className="form-control"
                        value={editForm.date}
                        onChange={(e) => this.setState({ editForm: { ...editForm, date: e.target.value } })}
                      />
                    </div>
                    <div className="form-group">
                      <label>Description</label>
                      <textarea
                        className="form-control"
                        value={editForm.description}
                        onChange={(e) => this.setState({ editForm: { ...editForm, description: e.target.value } })}
                      />
                    </div>

                     {this.state.message && (
                        <div className="form-group">
                        <div className={this.state.successful
                             ? "alert alert-success"
                               : "alert alert-danger"}
                             role="alert" >
                     {this.state.message}
                </div>
              </div>
            )}
                    <button type="submit" className="btn btn-primary">Update</button>
                  </form>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }
}

function mapStateToProps(state) {
  return {
    message: state.message ? state.message.message : null,
  };
}

export default connect(mapStateToProps)(ExpenseList);