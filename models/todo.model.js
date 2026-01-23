const mongoose = require('mongoose');

const todoSchema = new mongoose.Schema(
  {
    userId: Number,
    id: Number,
    title: String,
    completed: Boolean
  },
  { timestamps: true }
);

module.exports = mongoose.model('Todo', todoSchema);
