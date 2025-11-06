import { useSelector, useDispatch } from 'react-redux'
import { Link } from 'react-router-dom'
import BlogCard from './BlogCard'
import { Grid } from '@mui/material'

const Blogs = () => {
  const blogs = useSelector((state) => state.blogs)

  return (
    <Grid container spacing={4}>
      {blogs.map((blog) => (
        <Grid item xs={12} sm={6} md={4} key={blog.id}>
          <BlogCard blog={blog} />
        </Grid>
      ))}
    </Grid>
  )
}

export default Blogs
