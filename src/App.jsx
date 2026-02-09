import React from 'react'
import Home from './pages/Home'
import About from './pages/About'
import MyAppBar from './MyAppBar'
import { Box } from '@mui/material'
import { Route, Routes } from 'react-router-dom'
import Products from './pages/Products'
import DrawerLayout from './componant/DrawerLayout'
import RegisterForm from './auth/RegisterForm'
import Orders from './pages/Orders'
import Shop from "./pages/Shop"
const App = () => {
  return (
    <>
      {/* <RegisterForm/> */}
      {/* <DrawerLayout/> */}
      <MyAppBar />
      <Box mt={8}>
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/about' element={<About />} />
          <Route path='/product' element={<Products />} />
          <Route path='/orders' element={<Orders/>} />
          <Route path='/shop' element={<Shop/>} />
        </Routes>
        </Box>
    </>
  )
}

export default App