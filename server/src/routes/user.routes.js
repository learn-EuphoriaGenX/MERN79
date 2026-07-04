let express = require('express');
const { register, login, getProfile, updateProfile, deleteProfile } = require('../controllers/user.controllers');
const authMiddleware = require('../middleware/auth.middleware');
let router = express.Router();

// CRUD -> CREATE, READ, UPDATE, DELETE
router.post('/register', register) // register [POST] -> CREATE
router.post('/login', login) // login [POST] -> READ
router.get('/profile', authMiddleware, getProfile) // profile [GET] -> READ
router.patch('/profile', authMiddleware, updateProfile) // profile update [PATCH] -> UPDATE
router.delete('/profile', authMiddleware, deleteProfile) // profile delete [DELETE] -> DELETE




module.exports = router
