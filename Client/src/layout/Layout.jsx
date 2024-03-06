import React from 'react'
import Header from '../component/Header/Header'
import Footer from '../component/Footer/Footer'
import { Link, Outlet } from 'react-router-dom'


const Layout = () => {
  return (
    <div>          
    <Header />
    <div className='flex-1'>
        <Outlet />
    </div>
    <Footer />
    </div>
  )
}

export default Layout