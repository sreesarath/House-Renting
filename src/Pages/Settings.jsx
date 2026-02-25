import React from 'react'
import { useDispatch } from "react-redux";
import { logout } from "../Redux/Slice/AuthSlice";
import Header from '../Components/Header';

const Settings = () => {
  const dispatch = useDispatch();
  const user =JSON.parse(localStorage.getItem("user"))
  return (
    <>
      <Header />

      {/* Background */}
      <div className="min-h-screen bg-gradient-to-br from-gray-100 to-gray-200 p-6 flex justify-center">

        {/* Card */}
        <div className="w-full max-w-3xl bg-white rounded-2xl shadow-xl p-8">

          {/* Title */}
          <h1 className="text-3xl font-bold mb-6 text-gray-800">
            Account Settings
          </h1>

          {/* Profile Section */}
          <div className="flex items-center gap-4 border-b pb-6 mb-6">
            <div className="w-16 h-16 rounded-full bg-gray-300 flex items-center justify-center text-xl font-bold text-white">
              {user?.name?.charAt(0)}
            </div>

            <div>
              <h2 className="text-lg font-semibold text-gray-700">
                {user?.name|| "User Name"}
              </h2>
              <p className="text-sm text-gray-500">
                {user?.email || "user@gmail.com"}
              </p>
            </div>
          </div>

          {/* Settings Options */}
          <div className="space-y-4">

            <div className="p-4 border rounded-xl hover:bg-gray-50 transition">
              <h3 className="font-semibold text-gray-700">Profile Settings</h3>
              <p className="text-sm text-gray-500">
                Update your personal information
              </p>
            </div>

            <div className="p-4 border rounded-xl hover:bg-gray-50 transition">
              <h3 className="font-semibold text-gray-700">Security</h3>
              <p className="text-sm text-gray-500">
                Change password and secure your account
              </p>
            </div>

          </div>

          {/* Logout Button */}
          <div className="mt-8 flex justify-end">
            <button
              onClick={() => dispatch(logout())}
              className="bg-red-500 hover:bg-red-600 text-white px-6 py-2 rounded-lg shadow-md transition"
            >
              Logout
            </button>
          </div>

        </div>
      </div>
    </>
  )
}

export default Settings