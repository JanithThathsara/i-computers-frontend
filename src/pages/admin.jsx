import React from 'react'
import { Link, Route, Routes } from 'react-router-dom'

const admin = () => {
  return (
    <div className='w-full h-full border-3 border-blue-500 flex'>
        <div className='w-[300px] h-full bg-red-900 flex flex-col'>
            <Link to='/admin/'>Orders</Link>
            <Link to='/admin/products'>product</Link>
            <Link to='/admin/users'>user</Link>

        </div>
        <div className='w-[calc(100%-300px)] h-full bg-yellow-400'>
            <Routes>
                <Route path='/' element={<h1>orders Page</h1>} />
                <Route path='/products' element={<h1>products Page</h1>} />
                <Route path='/users' element={<h1>Users Page</h1>} />
            </Routes>
        </div>
    </div>
  )
}

export default admin
//instead of w-[calc(100%-300px)] you can use flex-1