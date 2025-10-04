import express from 'express'
import { body, validationResult } from 'express-validator'
import BlogPost from '../models/BlogPost.js'
import { authenticateToken, requireAdmin } from '../middleware/auth.js'

const router = express.Router()

// @route   GET /api/posts
// @desc    Get all published blog posts
// @access  Public
router.get('/', async (req, res) => {
  try {
    const { page = 1, limit = 10, search } = req.query
    const query = { published: true }

    // Add search functionality
    if (search) {
      query.$text = { $search: search }
    }

    const posts = await BlogPost.find(query)
      .sort({ date: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .select('-content') // Exclude full content for list view

    const total = await BlogPost.countDocuments(query)

    res.json({
      posts,
      totalPages: Math.ceil(total / limit),
      currentPage: page,
      total
    })
  } catch (error) {
    console.error('Error fetching posts:', error)
    res.status(500).json({ message: 'Server error' })
  }
})

// @route   GET /api/posts/all
// @desc    Get all blog posts (including unpublished) - Admin only
// @access  Private (Admin)
router.get('/all', authenticateToken, requireAdmin, async (req, res) => {
  try {
    const posts = await BlogPost.find()
      .sort({ date: -1 })
      .select('-content') // Exclude full content for list view

    res.json(posts)
  } catch (error) {
    console.error('Error fetching all posts:', error)
    res.status(500).json({ message: 'Server error' })
  }
})

// @route   GET /api/posts/:identifier
// @desc    Get single blog post by ID or slug
// @access  Public
router.get('/:identifier', async (req, res) => {
  try {
    const { identifier } = req.params
    
    // Try to find by slug first, then by ID
    let post = await BlogPost.findOne({ 
      slug: identifier, 
      published: true 
    })
    
    if (!post && identifier.match(/^[0-9a-fA-F]{24}$/)) {
      // If identifier looks like MongoDB ObjectId, try finding by ID
      post = await BlogPost.findOne({ 
        _id: identifier, 
        published: true 
      })
    }

    if (!post) {
      return res.status(404).json({ message: 'Post not found' })
    }

    res.json(post)
  } catch (error) {
    console.error('Error fetching post:', error)
    res.status(500).json({ message: 'Server error' })
  }
})

// @route   POST /api/posts
// @desc    Create new blog post
// @access  Private (Admin)
router.post('/', [
  authenticateToken,
  requireAdmin,
  body('title').trim().notEmpty().withMessage('Title is required'),
  body('slug').trim().notEmpty().withMessage('Slug is required'),
  body('excerpt').trim().notEmpty().withMessage('Excerpt is required'),
  body('content').trim().notEmpty().withMessage('Content is required'),
  body('author').optional().trim()
], async (req, res) => {
  try {
    const errors = validationResult(req)
    if (!errors.isEmpty()) {
      return res.status(400).json({ 
        message: 'Validation failed',
        errors: errors.array()
      })
    }

    const postData = {
      ...req.body,
      author: req.body.author || 'Fluxo Team'
    }

    const post = new BlogPost(postData)
    await post.save()

    res.status(201).json({
      message: 'Post created successfully',
      post
    })
  } catch (error) {
    console.error('Error creating post:', error)
    if (error.code === 11000) {
      return res.status(400).json({ message: 'Slug already exists' })
    }
    res.status(500).json({ message: 'Server error' })
  }
})

// @route   PUT /api/posts/:id
// @desc    Update blog post
// @access  Private (Admin)
router.put('/:id', [
  authenticateToken,
  requireAdmin,
  body('title').optional().trim().notEmpty().withMessage('Title cannot be empty'),
  body('slug').optional().trim().notEmpty().withMessage('Slug cannot be empty'),
  body('excerpt').optional().trim().notEmpty().withMessage('Excerpt cannot be empty'),
  body('content').optional().trim().notEmpty().withMessage('Content cannot be empty')
], async (req, res) => {
  try {
    const errors = validationResult(req)
    if (!errors.isEmpty()) {
      return res.status(400).json({ 
        message: 'Validation failed',
        errors: errors.array()
      })
    }

    const post = await BlogPost.findByIdAndUpdate(
      req.params.id,
      { ...req.body, updatedAt: Date.now() },
      { new: true, runValidators: true }
    )

    if (!post) {
      return res.status(404).json({ message: 'Post not found' })
    }

    res.json({
      message: 'Post updated successfully',
      post
    })
  } catch (error) {
    console.error('Error updating post:', error)
    if (error.code === 11000) {
      return res.status(400).json({ message: 'Slug already exists' })
    }
    res.status(500).json({ message: 'Server error' })
  }
})

// @route   DELETE /api/posts/:id
// @desc    Delete blog post
// @access  Private (Admin)
router.delete('/:id', authenticateToken, requireAdmin, async (req, res) => {
  try {
    const post = await BlogPost.findByIdAndDelete(req.params.id)

    if (!post) {
      return res.status(404).json({ message: 'Post not found' })
    }

    res.json({ message: 'Post deleted successfully' })
  } catch (error) {
    console.error('Error deleting post:', error)
    res.status(500).json({ message: 'Server error' })
  }
})

export default router