// src/components/Blog.jsx
import {
  Box,
  Typography,
  Paper,
  Stack,
  Divider,
  TextField,
  Button,
  Container,
} from '@mui/material'
import { useDispatch, useSelector } from 'react-redux'
import { updateBlog, deleteBlog, addComment } from '../reducers/blogreducer'
import { useParams } from 'react-router-dom'
import { useState } from 'react'

const Blog = () => {
  const [comment, setComment] = useState('')
  const { id } = useParams()
  const dispatch = useDispatch()
  const user = useSelector((state) => state.user)
  const blog = useSelector((state) => state.blogs.find((b) => b.id === id))

  if (!blog) return <Typography>Loading blog...</Typography>

  const handleLike = () =>
    dispatch(updateBlog({ ...blog, likes: blog.likes + 1 }))
  const handleDelete = () => {
    if (window.confirm(`Remove blog ${blog.title}?`))
      dispatch(deleteBlog(blog.id))
  }
  const handleComment = (e) => {
    e.preventDefault()
    dispatch(addComment({ content: comment }, id))
    setComment('')
  }

  return (
    <Container maxWidth="md" sx={{ py: 8 }}>
      <Paper sx={{ p: 5, borderRadius: 3 }}>
        <Typography variant="h3" sx={{ fontWeight: 700, mb: 1 }}>
          {blog.title}
        </Typography>
        <Typography variant="subtitle1" sx={{ mb: 3, color: 'text.secondary' }}>
          by {blog.author}
        </Typography>

        <Typography variant="body1" sx={{ mb: 3 }}>
          <a
            href={
              blog.url.startsWith('http') ? blog.url : `https://${blog.url}`
            }
            target="_blank"
            rel="noopener noreferrer"
            style={{
              color: '#2563eb',
              textDecoration: 'none',
              fontWeight: 500,
            }}
          >
            {blog.url}
          </a>
        </Typography>

        <Stack direction="row" spacing={2} sx={{ mb: 4 }}>
          <Button variant="contained" onClick={handleLike}>
            ❤️ {blog.likes} Likes
          </Button>
          {blog.user.username === user.username && (
            <Button color="error" onClick={handleDelete}>
              Delete
            </Button>
          )}
        </Stack>

        <Divider sx={{ mb: 3 }} />

        <Typography variant="h5" sx={{ mb: 2 }}>
          Comments
        </Typography>

        <Box component="form" onSubmit={handleComment} sx={{ mb: 3 }}>
          <TextField
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            fullWidth
            label="Add a comment"
            multiline
            minRows={2}
            sx={{ mb: 2 }}
          />
          <Button type="submit" variant="contained">
            Post Comment
          </Button>
        </Box>

        <Stack spacing={1}>
          {blog.comments.map((c) => (
            <Paper key={c.id} sx={{ p: 2, bgcolor: 'background.paper' }}>
              <Typography variant="body2">{c.content}</Typography>
            </Paper>
          ))}
        </Stack>
      </Paper>
    </Container>
  )
}

export default Blog
