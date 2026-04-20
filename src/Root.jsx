import React from 'react'
import { Outlet, ScrollRestoration } from 'react-router'
import Navbar from './components/Navbar'
import Footer from './components/Footer'

const Root = () => {
  return (
    <div>
      <Navbar></Navbar>
      <div className='w-11/12 mx-auto'>
        <Outlet></Outlet>
      </div>
      <Footer></Footer>
      <ScrollRestoration></ScrollRestoration>
    </div>
  )
}

export default Root
