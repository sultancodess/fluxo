import mongoose from 'mongoose'

const blogPostSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true,
    maxlength: 200
  },
  slug: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    lowercase: true
  },
  excerpt: {
    type: String,
    required: true,
    trim: true,
    maxlength: 500
  },
  content: {
    type: String,
    required: true
  },
  author: {
    type: String,
    required: true,
    default: 'Fluxo Team'
  },
  featuredImage: {
    type: String,
    trim: true
  },
  featuredAlt: {
    type: String,
    trim: true
  },
  date: {
    type: Date,
    default: Date.now
  },
  published: {
    type: Boolean,
    default: true
  },
  tags: [{
    type: String,
    trim: true
  }],
  seo: {
    metaTitle: String,
    metaDescription: String,
    keywords: [String]
  }
}, {
  timestamps: true
})

// Create index for text search
blogPostSchema.index({ 
  title: 'text', 
  excerpt: 'text', 
  content: 'text' 
})

// Create index for slug
blogPostSchema.index({ slug: 1 })

// Create index for published posts
blogPostSchema.index({ published: 1, date: -1 })

export default mongoose.model('BlogPost', blogPostSchema)