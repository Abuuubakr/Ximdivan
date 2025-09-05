import React from 'react'
import { Link, Outlet } from 'react-router-dom'
import Header from "../Header"
import Header2 from '../Header2/Header2'
import Footer from "../Footer/Footer"

function Layout() {
  return (
    <div>
        <Header/>
        <Header2/>
    <Outlet/>
    <Footer/>
    </div>
  )
}

export default Layout