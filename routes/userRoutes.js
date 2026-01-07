const express = require('express');
const router = express.Router();
const { createUser } = require('../controllers/userController');
const { getAllUsers, getUserById, updateUser, deleteUser} = require("../controllers/userController");

router.post("/add-user", createUser);
router.get('/', getAllUsers);
router.get('/:id', getUserById);
router.put('/:id', updateUser);
router.delete('/:id', deleteUser);

module.exports = router;