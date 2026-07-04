let express = require('express');
const { createPost, allPosts, deletePost, postById, updatePost } = require('../controllers/post.controllers');
const authMiddleware = require('../middleware/auth.middleware');
let router = express.Router();



// CRUD -> CREATE, READ, UPDATE, DELETE
router.get('/', allPosts)
router.post('/', authMiddleware, createPost)
router.get('/:id', postById)
router.patch('/:id', authMiddleware, updatePost)
router.delete('/:id', authMiddleware, deletePost)







module.exports = router
