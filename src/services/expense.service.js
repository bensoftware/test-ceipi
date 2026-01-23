import api from './api';

class ExpenseService {

  getAllExpenses() {
    return api.get('/auth/all');
  }

   create(category,date,description,amount) {
    return api
      .post("/auth/create", {
        description,
        category,
        amount,
        date
      })
      .then(response => {
        return response.data;
      });
  }

  
}

export default new ExpenseService();
