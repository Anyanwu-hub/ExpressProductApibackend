const express = require('express');
const router = express.Router();
const { fetchAndSaveTodo } = require('../controllers/todo.controller');

// GET /api/todo/fetch → calls external API, saves, returns
router.get('/fetch', fetchAndSaveTodo);

module.exports = router;
