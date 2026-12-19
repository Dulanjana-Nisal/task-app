import Login from './pages/login/login.tsx'
import Register from './pages/register/register.tsx'
import Dashboard from './pages/dashboard/dashboard.tsx'
import {BrowserRouter, Route, Routes } from 'react-router-dom'
import HomePage from './pages/home/homePage.tsx'

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<HomePage />} />
          <Route path='/login' element={<Login />} />
          <Route path='/register' element={<Register />} />
          <Route path='/dashboard' element={<Dashboard />} />
        </Routes>
      </BrowserRouter>
    </> 
  )
}

export default App
