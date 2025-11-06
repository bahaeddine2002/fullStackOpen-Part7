// src/components/Login.jsx
import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { login } from '../reducers/userReducer'
import Notifiction from './Notification'
import {
  Box,
  Paper,
  TextField,
  Typography,
  Button,
  Stack,
  Container,
} from '@mui/material'

const Login = () => {
  const dispatch = useDispatch()
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')

  const onlogin = (e) => {
    e.preventDefault()
    dispatch(login({ username, password }))
  }

  return (
    <Container
      maxWidth="sm"
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '100vh',
      }}
    >
      <Notifiction />
      <Paper
        sx={{
          p: 5,
          borderRadius: 3,
          boxShadow: 3,
          width: '100%',
          textAlign: 'center',
        }}
      >
        <Typography variant="h4" sx={{ mb: 3, fontWeight: 700 }}>
          Welcome Back 👋
        </Typography>
        <Box component="form" onSubmit={onlogin}>
          <Stack spacing={3}>
            <TextField
              label="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              fullWidth
              required
            />
            <TextField
              label="Password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              fullWidth
              required
            />
            <Button variant="contained" type="submit" size="large">
              Login
            </Button>
          </Stack>
        </Box>
      </Paper>
    </Container>
  )
}

export default Login
