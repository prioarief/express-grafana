const express = require('express');
const router = express.Router();
const logger = require('../utils/logger');

let users = [
  { id: 1, name: 'Alice', email: 'alice@example.com', createdAt: new Date().toISOString() },
  { id: 2, name: 'Bob', email: 'bob@example.com', createdAt: new Date().toISOString() },
  { id: 3, name: 'Charlie', email: 'charlie@example.com', createdAt: new Date().toISOString() }
];
let nextId = 4;

router.get('/', (req, res) => {
  logger.info('Fetching all users', { requestId: req.requestId, count: users.length });
  res.json({ success: true, data: users, total: users.length });
});

router.get('/:id', (req, res) => {
  const id = parseInt(req.params.id);
  if (isNaN(id)) {
    logger.warn('Invalid user ID format', { requestId: req.requestId, id: req.params.id });
    return res.status(400).json({ success: false, message: 'Invalid ID format' });
  }
  const user = users.find(u => u.id === id);
  if (!user) {
    logger.warn('User not found', { requestId: req.requestId, userId: id });
    return res.status(404).json({ success: false, message: `User with id ${id} not found` });
  }
  logger.info('Fetched user by ID', { requestId: req.requestId, userId: user.id });
  res.json({ success: true, data: user });
});

router.post('/', (req, res) => {
  const { name, email } = req.body;
  if (!name || !email) {
    logger.warn('Validation failed: missing name or email', { requestId: req.requestId, body: req.body });
    return res.status(400).json({ success: false, message: 'Name and email are required' });
  }
  const exists = users.find(u => u.email === email);
  if (exists) {
    logger.warn('Duplicate email on user creation', { requestId: req.requestId, email });
    return res.status(409).json({ success: false, message: `Email ${email} already exists` });
  }
  const newUser = { id: nextId++, name, email, createdAt: new Date().toISOString() };
  users.push(newUser);
  logger.info('User created successfully', { requestId: req.requestId, userId: newUser.id, email: newUser.email });
  res.status(201).json({ success: true, data: newUser });
});

router.put('/:id', (req, res) => {
  const id = parseInt(req.params.id);
  if (isNaN(id)) return res.status(400).json({ success: false, message: 'Invalid ID format' });
  const index = users.findIndex(u => u.id === id);
  if (index === -1) {
    logger.warn('User not found for update', { requestId: req.requestId, userId: id });
    return res.status(404).json({ success: false, message: `User with id ${id} not found` });
  }
  const { name, email } = req.body;
  if (!name && !email) {
    return res.status(400).json({ success: false, message: 'At least one field (name or email) is required' });
  }
  users[index] = {
    ...users[index],
    ...(name && { name }),
    ...(email && { email }),
    updatedAt: new Date().toISOString()
  };
  logger.info('User updated successfully', { requestId: req.requestId, userId: users[index].id });
  res.json({ success: true, data: users[index] });
});

router.delete('/:id', (req, res) => {
  const id = parseInt(req.params.id);
  if (isNaN(id)) return res.status(400).json({ success: false, message: 'Invalid ID format' });
  const index = users.findIndex(u => u.id === id);
  if (index === -1) {
    logger.warn('User not found for deletion', { requestId: req.requestId, userId: id });
    return res.status(404).json({ success: false, message: `User with id ${id} not found` });
  }
  const deleted = users.splice(index, 1)[0];
  logger.info('User deleted successfully', { requestId: req.requestId, userId: deleted.id, email: deleted.email });
  res.json({ success: true, message: `User ${deleted.id} deleted successfully` });
});

module.exports = router;
