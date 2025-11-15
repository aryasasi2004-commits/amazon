import { useState } from 'react'
import { BrowserRouter, Route, Routes } from "react-router-dom";
import './App.css'
import Registerpage from './pages/Registerpage'
import Signinpage from './pages/Signinpage'
function App() {
  

  return (
    <>
    <BrowserRouter>
    <Routes>
      <Route path='/'element={<Signinpage/>}/>
      <Route path="/register" element={<Registerpage/>}/>
    </Routes>
    </BrowserRouter>
    </>
  )
}

export default App
