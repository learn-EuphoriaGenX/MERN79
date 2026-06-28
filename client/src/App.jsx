import React from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import { Routes, Route } from 'react-router-dom';
import Login from './pages/Login'
import Register from './pages/Register'
import Blogs from './pages/Blogs';
import Create from './pages/Create';
import MyCreations from './pages/MyCreations';


function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/login' element={<Login />} />
        <Route path='/register' element={<Register />} />
        <Route path='/blogs' element={<Blogs />} />
        <Route path='/create' element={<Create />} />
        <Route path='/my-creations' element={<MyCreations />} />
      </Routes>
      <Footer />

    </>
  )
}

export default App