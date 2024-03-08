import React from 'react'
import { Outlet } from 'react-router-dom'
import Header from '../component/Header/Header'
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