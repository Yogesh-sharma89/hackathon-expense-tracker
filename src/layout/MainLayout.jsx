import React from 'react'
import Navbar from '../components/Navbar'
import { Outlet } from 'react-router'
import { useTheme } from '../hooks/useTheme'

const MainLayout = () => {

  useTheme();

  return (
    <div className='w-full min-h-screen'>
            <Outlet/>
    </div>
  )
}

export default MainLayout
