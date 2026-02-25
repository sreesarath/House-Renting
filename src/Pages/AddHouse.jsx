import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { motion } from "framer-motion";
import { FaHome, FaMapMarkerAlt, FaTag, FaImage } from "react-icons/fa";
import { MdAttachMoney } from "react-icons/md";
import { addhouse } from "../Redux/Slice/HouseSlice";
import Header from "../Components/Header";

import Swal from "sweetalert2";
import { useNavigate } from "react-router-dom";



const AddHouse = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [formData, setFormData] = useState({
    title: "",
    location: "",
    price: "",
    category: "",
    image: ""
  })
  const categories = [
    "Beachfront",
    "Windmills",
    "Iconic Cities",
    "Countryside",
    "Amazing Pools",
    "Islands",
    "Lakefront"
  ];
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }
  const handleSubmit = async(e) => {
    e.preventDefault();
    const result =await dispatch(addhouse(formData));
    if (result.meta.requestStatus === "fulfilled") {
      Swal.fire({
        title: "Success!",
        text: "House added successfully",
        icon: "success",
        confirmButtonColor: "#2563eb"
      }).then(() => {
        navigate('/house')
      })
      setFormData({
        title: "",
        location: "",
        price: "",
        category: "",
        image: ""
      })
    }
    else {
      Swal.fire({
        title: "Error!",
        text: "Failed to add house",
        icon: "error"
      });
    }
  }

  return (
    <>
      <Header />
      <div className="min-h-screen flex items-center justify-center bg-gray-200 ">
        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          style={{ backgroundColor: "rgba(0, 0, 0, 0.1)" }}
          className="shadow-2xl border border-gray-500 rounded-2xl p-8 w-[420px] transition hover:shadow-3xl">
          <h2 className="text-center text-2xl text-gray-800 mb-1 font-bold">Add New House</h2>
          <p className="text-center text-gray-500 mb-6 text-sm">
            Enter house details below
          </p>
          {/* title */}
          <div className="flex items-center border rounded-lg mb-4 px-3 focus-within:ring-2 focus-within:ring-blue-500">
            <FaHome className="text-gray-400" />
            <input value={formData.title} onChange={handleChange} className="w-full p-2 outline-none" name="title" type="text" placeholder="House Title" />
          </div>
          {/* location */}
          <div className="flex items-center border rounded-lg mb-4 px-3 focus-within:ring-2 focus-within:ring-blue-500">
            <FaMapMarkerAlt className="text-gray-400" />
            <input value={formData.location} onChange={handleChange} className="w-full p-2 outline-none" name="location" type="text" placeholder="Location" />
          </div>
          {/* price */}
          <div className="flex items-center border rounded-lg mb-4 px-3 focus-within:ring-2 focus-within:ring-blue-500">
            <MdAttachMoney className="text-gray-400" />
            <input value={formData.price} onChange={handleChange} className="w-full p-2 outline-none" name="price" type="number" placeholder="price" />
          </div>
          {/* Category */}
          <div className="flex items-center border rounded-lg mb-4 px-3 focus-within:ring-2 focus-within:ring-blue-500">
            <FaTag className="text-gray-400" />
            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              className="w-full p-2 outline-none bg-transparent"
            >
              <option value="">Select Category</option>
              {
                categories.map(val=>(
                  <option key={val} value={val}>{val}</option>
                ))
              }

            </select>
          </div>
          {/* image */}
          <div className="flex items-center border rounded-lg mb-4 px-3 focus-within:ring-2 focus-within:ring-blue-500">
            <FaImage className="text-gray-400" />
            <input value={formData.image} onChange={handleChange} className="w-full p-2 outline-none" name="image" type="text" placeholder="Image Url" />
          </div>
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition duration-300 font-semibold shadow-md"
          >
            Add House
          </button>
        </motion.form>

      </div>


    </>
  );
};

export default AddHouse;