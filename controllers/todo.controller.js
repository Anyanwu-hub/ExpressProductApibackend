const axios = require('axios');
const Todo = require('../models/todo.model');

const fetchAndSaveTodo = async (req, res) => {
  try {
    const response = await axios.get('https://jsonplaceholder.typicode.com/todos/1');
    const todo = await Todo.create(response.data);
    res.json(todo);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { fetchAndSaveTodo };

