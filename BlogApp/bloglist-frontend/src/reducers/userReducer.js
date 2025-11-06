import { createSlice } from '@reduxjs/toolkit'
import loginService from '../services/login'
import blogService from '../services/blogs'
import { setNotifiction } from './notficationReducer'

const userSlice = createSlice({
  initialState: null,
  name: 'user',
  reducers: {
    setUser(state, action) {
      return action.payload
    },
    delUser(state, action) {
      return null
    },
  },
})

export const login = (userObj) => {
  return async (dispatch) => {
    try {
      console.log(userObj)
      const user = await loginService.login(userObj)
      window.localStorage.setItem('LoggedUser', JSON.stringify(user))
      blogService.setToken(user.token)
      dispatch(setUser(user))
      dispatch(setNotifiction(`Welcome ${user.name}`, 5))
    } catch (error) {
      dispatch(setNotifiction('Wrong username or password', 5))
    }
  }
}

export const logout = () => {
  return async (dispatch) => {
    window.localStorage.removeItem('LoggedUser')
    blogService.setToken(null)
    dispatch(delUser())
  }
}

export const initializeUser = () => {
  return async (dispatch) => {
    const loggedUserJSON = window.localStorage.getItem('LoggedUser')
    console.log(loggedUserJSON)
    if (loggedUserJSON) {
      const user = JSON.parse(loggedUserJSON)
      console.log(user)
      blogService.setToken(user.token)
      dispatch(setUser(user))
    }
  }
}

export const { setUser, delUser } = userSlice.actions

export default userSlice.reducer
