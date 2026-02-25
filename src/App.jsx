import { useState } from 'react'

import './App.css'
import { Route, Routes } from 'react-router-dom'
import Home from './Pages/Home'
import Header from './Components/Header'
import Footer from './Components/Footer'
import AddHouse from './Pages/AddHouse'
import Favorite from './Pages/Favorite'
import PageNotFound from './Pages/PageNotFound'
import HouseList from './Pages/HouseList'
import HearoSection from './Pages/HearoSection'
import Catagory from './Pages/Catagory'
import CategoryHouse from './Pages/CategoryHouse'
import EditHouse from './Pages/EditHouse'
import Login from './Pages/Login'
import SignUp from './Pages/SignUp'
import Profile from './Pages/Profile'
import Settings from './Pages/Settings'
import ProtectedRoute from './routes/ProtectedRoute'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <Routes>
      <Route path='/' element={<Home/>}></Route>
      <Route path='/*' element={<PageNotFound/>}></Route>
      <Route path='/header' element={<Header/>}></Route>
      <Route path='/footer' element={<Footer/>}></Route>
      <Route path='/add' element={<ProtectedRoute><AddHouse/></ProtectedRoute>}></Route>
      <Route path='/favorite' element={<Favorite/>}></Route>
      <Route path='/house' element={<HouseList/>}></Route>
      <Route path='/hero' element={<HearoSection/>}></Route>
      <Route path='/login' element={<Login/>}></Route>
      <Route path='/signup' element={<SignUp/>}></Route>
      <Route path='/profile' element={<ProtectedRoute><Profile/></ProtectedRoute>}></Route>
      <Route path='/settings' element={<ProtectedRoute><Settings/></ProtectedRoute>}></Route>
      <Route path='/catagory' element={<Catagory/>}></Route>
      <Route path='/edithouse/:id' element={<ProtectedRoute><EditHouse/></ProtectedRoute>}></Route>
      <Route path='/categoryhouse/:category' element={<CategoryHouse/>}></Route>


    </Routes>
    </>
  )
}

export default App
