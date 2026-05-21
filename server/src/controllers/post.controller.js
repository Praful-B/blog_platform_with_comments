import { listPosts, createPost, addComment } from '../services/post.service.js'
import { success } from '../utils/ApiResponse.js'
import asyncHandler from '../utils/asyncHandler.js'

export const getPosts = asyncHandler(async (req, res) => {
  const posts = await listPosts()
  success(res, posts, 'Posts loaded')
})

export const createNewPost = asyncHandler(async (req, res) => {
  const { title, body } = req.body
  if (!title || !body) {
    return res.status(400).json({ success: false, message: 'Title and body are required' })
  }

  const post = await createPost(title, body, req.user.id)
  success(res, post, 'Post created', 201)
})

export const postComment = asyncHandler(async (req, res) => {
  const { text } = req.body
  if (!text) {
    return res.status(400).json({ success: false, message: 'Comment text is required' })
  }

  const post = await addComment(req.params.id, req.user.username, text)
  success(res, post, 'Comment added', 201)
})
