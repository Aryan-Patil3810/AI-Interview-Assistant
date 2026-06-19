import React from 'react'
import Login from './Pages/Login'
import RagistrationFrom from './Pages/RagistrationFrom'
import { Route, Routes } from 'react-router-dom'
import Dashboard from './Pages/Dashboard'
import Home from './Pages/Home'

const App = () => {
  return (
    <>

    <Routes>
      <Route path='/' element={<Home/>}></Route>
      <Route path='/RagistrationFrom' element={<RagistrationFrom/>}></Route>
      <Route path='/login' element={<Login/>}></Route>
      <Route path='/Dashboard' element={<Dashboard/>}></Route>

    </Routes>
    
      
    </>
  )
}

export default App
