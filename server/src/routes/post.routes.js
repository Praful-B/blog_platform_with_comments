import express from 'express'
import auth from '../middlewares/auth.middleware.js'
import { getPosts, createNewPost, postComment } from '../controllers/post.controller.js'

const router = express.Router()
router.get('/', getPosts)
router.post('/', auth, createNewPost)
router.post('/:id/comments', auth, postComment)
export default router
