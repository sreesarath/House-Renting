import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'

const Signup = () => {

  const navigate = useNavigate();

  const [name,setName] = useState("");
  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");
  const [confirmPassword,setConfirmPassword] = useState("");

  const handleSignup = (e) => {
    e.preventDefault();

    if(password !== confirmPassword){
      alert("Passwords do not match");
      return;
    }

    // later connect to JSON server
    const userData = {
      name,
      email,
      password
    };

    console.log(userData);

    alert("Signup successful");
    navigate("/login");
  };

  return (

    <div className="min-h-screen grid md:grid-cols-2">

      {/* LEFT IMAGE */}
      <div
        className="hidden md:flex bg-cover bg-center items-center justify-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?q=80&w=1974&auto=format&fit=crop')"
        }}
      >
        <div className="bg-black/50 text-white p-10 rounded-xl">
          <h1 className="text-4xl font-bold mb-3">
            Join With Us
          </h1>
          <p className="text-lg">
            Create your account to start renting homes
          </p>
        </div>
      </div>

      {/* RIGHT FORM */}
      <div className="flex items-center justify-center bg-gray-100">

        <form
          onSubmit={handleSignup}
          className="bg-white shadow-xl rounded-2xl p-10 w-[400px]"
        >

          <h2 className="text-3xl font-bold text-center mb-6">
            Sign Up
          </h2>

          <input
            className="w-full border p-3 mb-4 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900"
            placeholder="Full Name"
            onChange={(e)=>setName(e.target.value)}
          />

          <input
            className="w-full border p-3 mb-4 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900"
            placeholder="Email"
            onChange={(e)=>setEmail(e.target.value)}
          />

          <input
            type="password"
            className="w-full border p-3 mb-4 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900"
            placeholder="Password"
            onChange={(e)=>setPassword(e.target.value)}
          />

          <input
            type="password"
            className="w-full border p-3 mb-4 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900"
            placeholder="Confirm Password"
            onChange={(e)=>setConfirmPassword(e.target.value)}
          />

          <button className="w-full bg-gray-900 text-white p-3 rounded-lg hover:bg-black transition">
            Create Account
          </button>

          <p className="text-center mt-5 text-sm">
            Already have an account?{" "}
            <Link to="/login" className="font-semibold hover:underline">
              Login
            </Link>
          </p>

        </form>

      </div>

    </div>
  )
}

export default Signup