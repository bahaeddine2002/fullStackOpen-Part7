// src/components/LandingPage.jsx
import { Box, Container, Typography, Grid, Button } from '@mui/material'
import { useSelector } from 'react-redux'
import BlogCard from './BlogCard'
import CreationForm from './CreationForm'
import Togglable from './Togglable'
import FadeInBox from './FadeInBox'

const LandingPage = () => {
  const blogs = useSelector((state) => state.blogs)

  return (
    <FadeInBox>
      <Container maxWidth="lg" sx={{ py: 8 }}>
        {/* Hero Section */}
        <Box sx={{ textAlign: 'center', mb: 8 }}>
          <Typography variant="h2" sx={{ fontWeight: 700, mb: 1 }}>
            Latest Blogs
          </Typography>
          <Typography
            variant="body1"
            sx={{ color: 'text.secondary', maxWidth: 600, mx: 'auto' }}
          >
            Explore recent thoughts, tutorials, and stories from the community.
          </Typography>
        </Box>

        {/* Create new blog */}
        <Box sx={{ mb: 6 }}>
          <Togglable buttonLable={'Create new blog'}>
            <Box
              sx={{
                bgcolor: 'background.paper',
                p: 4,
                borderRadius: 2,
                boxShadow: 2,
              }}
            >
              <Typography variant="h5" sx={{ mb: 2 }}>
                New Blog
              </Typography>
              <CreationForm />
            </Box>
          </Togglable>
        </Box>

        {/* Blog grid */}
        <Grid container spacing={4}>
          {blogs.map((blog) => (
            <Grid item xs={12} sm={6} md={4} key={blog.id}>
              <BlogCard blog={blog} />
            </Grid>
          ))}
        </Grid>
      </Container>
    </FadeInBox>
  )
}

export default LandingPage
