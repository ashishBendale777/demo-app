import React from 'react'
import Home from './pages/Home'
import About from './pages/About'
import MyAppBar from './MyAppBar'
import { Box } from '@mui/material'
import { Route, Routes } from 'react-router-dom'
import Products from './pages/Products'

const App = () => {
  return (
    <di>
      <MyAppBar />
      <Box mt={8}>
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/about' element={<About />} />
          <Route path='/product' element={<Products/>} />
        </Routes>
      </Box>
    </di>
  )
}

export default App