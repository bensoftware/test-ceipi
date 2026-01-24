import api from './api';

class ExpenseService {

  getAllExpenses() {
    return api.get('/expenses/all');
  }

   create(category,date,description,amount) {
    return api
      .post("/expenses/create", {
        description,
        category,
        amount,
        date
      })
      .then(response => {
        return response.data;
      });
  }

  deleteExpense(id) {
    return api.delete(`/expenses/${id}`);
  }

  updateExpense(id, category, date, description, amount) {
    return api.put(`/expenses/${id}`, {
      category,
      date,
      description,
      amount
    });
  }

}

export default new ExpenseService();
