import React from 'react'
import { Outlet } from 'react-router-dom'
import Header from '../component/Header/Header'
import Footer from '../component/Footer/Footer'
Outlet
const Main = () => {
  return (
    <div>
        <Header />
        <div className="">
            <Outlet />
        </div>
        <Footer />
    </div>
  )
}

export default Main