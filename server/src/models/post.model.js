import mongoose from 'mongoose'

const commentSchema = new mongoose.Schema(
  {
    author: { type: String, required: true },
    text: { type: String, required: true, trim: true }
  },
  { timestamps: true }
)

const postSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    body: { type: String, required: true, trim: true },
    author: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    comments: [commentSchema]
  },
  { timestamps: true }
)

export default mongoose.model('Post', postSchema)
