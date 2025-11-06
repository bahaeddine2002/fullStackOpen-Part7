import { useState, useEffect } from 'react'
import Header from './components/Header'
import Login from './components/Login'
import LandingPage from './components/LandingPage'
import { useDispatch, useSelector } from 'react-redux'
import { initializeBlog } from './reducers/blogreducer'
import { initializeUser } from './reducers/userReducer'
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Link,
  useMatch,
} from 'react-router-dom'
import Users from './components/Users'
import usersService from './services/users'
import User from './components/User'
import Blog from './components/Blog'
import { Box, Container } from '@mui/material'
import Footer from './components/Footer'

const App = () => {
  const dispatch = useDispatch()
  const [users, setUsers] = useState(null)

  const user = useSelector((state) => state.user)
  const blogs = useSelector((state) => state.blogs)

  useEffect(() => {
    async function fetchData() {
      const data = await usersService.getAll()
      setUsers(data)
      console.log(data)
    }
    fetchData()
  }, [])

  useEffect(() => {
    dispatch(initializeBlog())
  }, [dispatch])

  useEffect(() => {
    dispatch(initializeUser())
  }, [dispatch])

  const match = useMatch('/users/:id')
  const selectedUser =
    match && users ? users.find((user) => user.id === match.params.id) : null
  console.log(selectedUser)

  if (user === null) {
    return (
      <Container maxWidth="sm" sx={{ mt: 8 }}>
        <h2>LOGIN</h2>
        <Login />
      </Container>
    )
  }

  return (
    <Box
      sx={{
        bgcolor: '#f9fafb',
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {' '}
      <Header />
      <Container maxWidth="xl" sx={{ py: 6, flexGrow: 1 }}>
        <Routes>
          <Route path="/users/:id" element={<User user={selectedUser} />} />
          <Route path="/users" element={<Users users={users} />} />
          <Route path="/blogs/:id" element={<Blog />} />
          <Route path="/" element={<LandingPage />} />
        </Routes>
      </Container>
      <Footer />
    </Box>
  )
}

export default App
