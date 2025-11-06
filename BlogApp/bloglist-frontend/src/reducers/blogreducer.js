import { createSlice } from '@reduxjs/toolkit'
import blogService from '../services/blogs'

const blogSlice = createSlice({
  name: 'blogs',
  initialState: [],
  reducers: {
    newBlog(state, action) {
      state.push(action.payload)
    },
    setBlogs(state, action) {
      return action.payload
    },
    upBlogs(state, action) {
      return state.map((s) => (s.id === action.payload.id ? action.payload : s))
    },
    delBlogs(state, action) {
      return state.filter((s) => s.id !== action.payload)
    },
  },
})

export const initializeBlog = () => {
  return async (dispatch) => {
    const blogs = await blogService.getAll()
    dispatch(setBlogs(blogs))
  }
}

export const createBlog = (newBloge) => {
  return async (dispatch) => {
    const BlogCreated = await blogService.create(newBloge)
    dispatch(newBlog(BlogCreated))
  }
}

export const addComment = (obj, id) => {
  return async (dispatch) => {
    const blogswithCommets = await blogService.createComment(obj, id)
    dispatch(dispatch(upBlogs(blogswithCommets)))
  }
}

export const updateBlog = (updatedBlog) => {
  return async (dispatch) => {
    const blogUpdated = await blogService.update(updatedBlog, updatedBlog.id)

    dispatch(upBlogs(blogUpdated))
  }
}
export const deleteBlog = (id) => {
  return async (dispatch) => {
    await blogService.del(id)

    dispatch(delBlogs(id))
  }
}
const { setBlogs, newBlog, upBlogs, delBlogs, newComment } = blogSlice.actions

export default blogSlice.reducer
