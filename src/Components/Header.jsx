import React from 'react'
import { Link, useLocation, useNavigate } from "react-router-dom";
import { FaUserCircle } from "react-icons/fa";
import { useState } from 'react';
import { HiMenu, HiX } from "react-icons/hi";
import logo from '../assets/renting-app-icon.png'
import { setSearch } from '../Redux/Slice/HouseSlice';
import { useDispatch, useSelector } from 'react-redux';
import { useEffect } from "react";
import { logout } from '../Redux/Slice/AuthSlice';




const Header = () => {
    const user = useSelector((state)=>state.auth.user)
    const dispatch=useDispatch()
    const location=useLocation()
    const navigate=useNavigate();
    const [open, setOpen] = useState(false)
    const [showMenu, setShowMenu] = useState(false)
    const [text, setText] = useState("");
    useEffect(() => {
  const timer = setTimeout(() => {
    dispatch(setSearch(text));
  }, 400);

  return () => clearTimeout(timer);
}, [text, dispatch]);

    const showSearch=location.pathname==="/house" || 
                     location.pathname==="/favorite";

    return (
        <>
            <nav className='bg-gray-900 text-white shadow-lg sticky top-0 z-50'>
                <div className='max-w-7xl mx-auto px-6 py-3 flex items-center justify-between'>
                    {/* logo sec */}
                    <div onClick={()=>navigate('/')}  className='flex items-center gap-2'>
                        <img className='w-10 h-10 bg-white rounded-full object-contain' src={logo} alt="icon" />
                        <h1 className='font-bold text-2xl tracking-wide'>
                            Rent <span className='text-blue-400'>House</span>
                        </h1>

                    </div>
                    {/* menu */}
                    <ul className='hidden md:flex gap-8 font-medium '>
                        <li>
                            <Link to={'/'} className='hover:text-blue-400 transition'>
                                Home
                            </Link>

                        </li>
                        
                        <li>
                            <Link to={'/house'} className='hover:text-blue-400 transition'>
                                HouseLists
                            </Link>

                        </li>
                        <li>
                            <Link to={'/add'} className='hover:text-blue-400 transition'>
                                Add House
                            </Link>

                        </li>
                        <li>
                            <Link to={'/favorite'} className='hover:text-blue-400 transition'>
                                Favorites
                            </Link>

                        </li>



                    </ul>
                    {/* search */}
                   {
                    showSearch &&
                    (
                         <div className='hidden md:block'>
                        <input type="text"
                            value={text}
                            placeholder='Enter Location or category Here....'
                            onChange={(e)=>setText(e.target.value)}
                            className='bg-gray-800 px-4 py-2 rounded-lg focus:ring-2 focus:ring-blue-400 transition' />


                    </div>
                    )
                   }
                    {/* end side */}
                    <div className='flex items-center gap-4'>
                        {/* mobile menu */}
                        <button className='md:hidden text-3xl'
                            onClick={() => setShowMenu(!showMenu)}>
                            {showMenu ? <HiX /> : <HiMenu />}
                        </button>
                        {/* profile */}
                      {
                        user ?
                        (
                              <div className='relative'>
                            <FaUserCircle
                                onClick={() => setOpen(!open)}
                                size={35}
                                className='cursor-pointer hover:text-blue-400 transition'
                            />
                            {/* dropdown */}
                            {
                                open && (
                                    <div className='absolute right-0 mt-3 w-48 bg-gray-800 border border-gray-700 animate-fadeIn rounded-xl'>
                                        <ul className="py-2">
                                            <li onClick={()=>{navigate('/profile'),setOpen(false)}} className="px-4 py-2 hover:bg-gray-700 cursor-pointer">
                                                Your Profile
                                            </li>
                                            <li onClick={()=>{navigate('/settings') ,setOpen(false)}} className="px-4 py-2 hover:bg-gray-700 cursor-pointer">
                                                Settings
                                            </li>
                                            <li onClick={()=>dispatch(logout())} className="px-4 py-2 hover:bg-gray-700 cursor-pointer text-red-400">
                                                Sign Out
                                            </li>
                                        </ul>
                                    </div>

                                )
                            }

                        </div>
                        ):
                         <Link to="/login">
            <button className="bg-white text-black  hover:bg-black hover:text-white px-3 py-1 rounded">
              Login
            </button>
          </Link>
                      }

                    </div>

                </div>
                {/* mobile menu */}
                {
                    showMenu && (
                           <div className="md:hidden bg-gray-800 px-6 py-5 space-y-4 border-t border-gray-700">

          {
            showSearch &&
            (
                <input
            type="text"
            value={text}
            placeholder="Search location or category..."
            onChange={(e)=>setText(e.target.value)}
            className="w-full bg-gray-900 px-4 py-2 rounded-lg outline-none"
          />
            )
          }

          <Link to="/" className="block hover:text-blue-400">
            Home
          </Link>
          <Link to="/house" className="block hover:text-blue-400">
            HouseLists
          </Link>
          <Link to="/add" className="block hover:text-blue-400">
            Add House
          </Link>
          <Link to="/favorite" className="block hover:text-blue-400">
            Favorites
          </Link>

        </div>
                    )
                }

            </nav>


        </>

    )
}

export default Header