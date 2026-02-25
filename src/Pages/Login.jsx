import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import { loginSuccess } from '../Redux/Slice/AuthSlice'
import { useNavigate, Link } from 'react-router-dom'
import Header from '../Components/Header'

const Login = () => {

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    const userData = {
       name:"User Name",
      email
     
    };

    dispatch(loginSuccess(userData));
    navigate('/');
  }

  return (

   <>
   <Header/>
    <div className="min-h-screen grid md:grid-cols-2">

      {/* LEFT SIDE IMAGE */}
      <div
        className="hidden md:flex bg-cover bg-center items-center justify-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1505691723518-36a5ac3be353?q=80&w=1974&auto=format&fit=crop')"
        }}
      >
        <div className="bg-black/50 text-white p-10 rounded-xl">
          <h1 className="text-4xl font-bold mb-3">
            Find Your Dream House
          </h1>
          <p className="text-lg">
            Rent homes easily and securely
          </p>
        </div>
      </div>

      {/* RIGHT SIDE FORM */}
      <div className="flex items-center justify-center bg-gray-100">

        <form
          onSubmit={handleLogin}
          className="bg-white shadow-xl rounded-2xl p-10 w-[380px]"
        >

          <h2 className="text-3xl font-bold text-center mb-6">
            Login
          </h2>

          <input
            className="w-full border p-3 mb-4 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900"
            placeholder="Email"
            onChange={(e)=>setEmail(e.target.value)}
          />

          <input
            type="password"
            className="w-full border p-3 mb-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900"
            placeholder="Password"
            onChange={(e)=>setPassword(e.target.value)}
          />

          <p className="text-right text-sm text-gray-500 mb-5 cursor-pointer hover:text-black">
            Forgot Password?
          </p>

          <button className="w-full bg-gray-900 text-white p-3 rounded-lg hover:bg-black transition">
            Login
          </button>

          <p className="text-center mt-5 text-sm">
            Don’t have an account?{" "}
            <Link to="/signup" className="font-semibold hover:underline">
              Sign up
            </Link>
          </p>

        </form>

      </div>

    </div>
   </>
  )
}

export default Login