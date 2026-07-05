import React, { useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import { Routes, Route } from 'react-router-dom';
import Login from './pages/Login'
import Register from './pages/Register'
import Blogs from './pages/Blogs';
import Create from './pages/Create';
import MyCreations from './pages/MyCreations';
import axios from 'axios';
import toast from 'react-hot-toast';
import { ThreeDot } from 'react-loading-indicators';
import Details from './pages/Details';


function App() {

  let [user, setUser] = useState(null)
  let [loading, setLoading] = useState(false)

  let fetchUserData = async () => {
    try {
      setLoading(true)
      let token = localStorage.getItem('token')
      let res = await axios.get('https://abc-uknd.onrender.com/api/user/profile', {
        headers: {
          Authorization: token
        }
      })
      if (res.data.status == 200) {
        setUser(res.data.user)
      }
    } catch (error) {
      toast.error(error.response.data.message)
    } finally {
      setLoading(false)
    }
  }



  useEffect(() => {
    fetchUserData()
  }, [])


  if (loading) {
    return <div className='h-screen  bg-white/15 backdrop-blur-2xl w-screen flex justify-center items-center'><ThreeDot color="#009689" size="medium" text="loading..." textColor="#009689" /></div>

  }






  return (
    <>
      <Navbar user={user} setUser={setUser} />
      <Routes>
        <Route path='/' element={<Home user={user} />} />
        <Route path='/login' element={<Login setUser={setUser} />} />
        <Route path='/register' element={<Register />} />
        <Route path='/blogs' element={<Blogs />} />
        <Route path='/create' element={<Create />} />
        <Route path='/my-creations' element={<MyCreations user={user} />} />
        <Route path='/details/:id' element={<Details />} />
      </Routes>
      <Footer />

    </>
  )
}

export default App