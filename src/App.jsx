import React from 'react'
import Navbar from "./component/navbar"
import Footer from "./component/footer"
import { Route, Routes } from 'react-router-dom'
import Home from "./pages/home"
import Contact from "./pages/contact"
import Product from "./pages/product"
import Man from "./pages/man"
import Women from "./pages/woman"
import Kids from "./pages/kids"
import Notfound from "./pages/notfound"
import Navbar2 from './component/navbar2'
const App = () => {
  return (
    <div>
      <Navbar />
      <Navbar2 />
        <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/contact' element={<Contact />} />
        <Route path='/product' element={<Product />}>
          <Route path='man' element={<Man />} />
          <Route path='kids' element={<Kids />} />
          <Route path='women' element={<Women />} />
        </Route>
        <Route path='*' element={<Notfound />} />

        </Routes>
      
      <Footer />
    </div>
  )
}

export default App