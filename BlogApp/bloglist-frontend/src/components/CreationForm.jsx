// src/components/CreationForm.jsx
import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { createBlog } from '../reducers/blogreducer'
import { setNotifiction } from '../reducers/notficationReducer'
import { Box, TextField, Button, Paper, Typography, Stack } from '@mui/material'

const CreationForm = () => {
  const dispatch = useDispatch()
  const [title, setTitle] = useState('')
  const [author, setAuthor] = useState('')
  const [url, setUrl] = useState('')

  const addBlog = (e) => {
    e.preventDefault()
    const newObj = { title, author, url }
    dispatch(createBlog(newObj))
    dispatch(
      setNotifiction(`Blog "${newObj.title}" created by ${newObj.author}`)
    )
    setTitle('')
    setAuthor('')
    setUrl('')
  }

  return (
    <Paper
      sx={{
        p: 4,
        borderRadius: 3,
        boxShadow: 2,
        bgcolor: 'background.paper',
        maxWidth: 600,
        mx: 'auto',
      }}
    >
      <Typography variant="h5" sx={{ mb: 3, fontWeight: 600 }}>
        New Blog
      </Typography>

      <Box component="form" onSubmit={addBlog}>
        <Stack spacing={3}>
          <TextField
            label="Title"
            variant="outlined"
            fullWidth
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
          <TextField
            label="Author"
            variant="outlined"
            fullWidth
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            required
          />
          <TextField
            label="URL"
            variant="outlined"
            fullWidth
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            required
          />
          <Button variant="contained" type="submit" size="large">
            Create Blog
          </Button>
        </Stack>
      </Box>
    </Paper>
  )
}

export default CreationForm
