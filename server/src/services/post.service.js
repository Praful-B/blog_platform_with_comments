import Post from '../models/post.model.js'
import User from '../models/user.model.js'
import ApiError from '../utils/ApiError.js'

export const listPosts = async () => {
  return Post.find().sort({ createdAt: -1 }).populate('author', 'username')
}

export const createPost = async (title, body, userId) => {
  const user = await User.findById(userId)
  if (!user) {
    throw new ApiError(404, 'User not found')
  }

  const post = await Post.create({ title, body, author: userId })
  return post
}

export const addComment = async (postId, author, text) => {
  const post = await Post.findById(postId)
  if (!post) {
    throw new ApiError(404, 'Post not found')
  }

  post.comments.push({ author, text })
  await post.save()
  return post
}
