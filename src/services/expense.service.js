import api from './api';

class ExpenseService {
  getAllExpenses() {
    return api.get('/api/all');
  }

   createExpense() {
    return api.post('/api/create');
  }
}

export default new UserService();
