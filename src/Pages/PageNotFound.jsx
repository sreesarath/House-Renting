import React from 'react'
import { Link } from 'react-router-dom'


const PageNotFound = () => {
  return (
    <div className='min-h-screen flex-col flex items-center justify-center p-8'>
      <img className='w-100 ' src="src/assets/pnf-image.jpg " alt="pnf" />
      <h1>oh No !!</h1>
      <h1 className='text-3xl font-semibold'>
        Look Like You're Lost
      </h1>
      <p className='text-xs mt-2 text-gray-400'>The page you are looking for is not available</p>
      <Link to={'/'}>
      <button className='text-white bg-blue-800 mt-3 hover:bg-blue-900 px-3 py-2 rounded-2xl shadow-xl hover:shadow-2xl '>
       Back To Home
      </button>
      
      </Link>

    </div>
  )
}

export default PageNotFound