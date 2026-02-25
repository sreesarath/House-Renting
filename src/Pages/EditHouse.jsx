import React from 'react'
import { useEffect } from 'react';
import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate, useParams } from 'react-router-dom'
import { fetchHouse, fetchSingleHouse, updateHouse } from '../Redux/Slice/HouseSlice';
import { motion } from "framer-motion";
import { FaHome, FaMapMarkerAlt, FaTag, FaImage } from "react-icons/fa";
import { MdAttachMoney } from "react-icons/md";
import Swal from "sweetalert2";
import Header from '../Components/Header';



const EditHouse = () => {
    const { id } = useParams();
    const dispatch = useDispatch();
    const navigate = useNavigate();

   const singleHouse = useSelector((state)=>state.House.singleHouse);

    const [formdata, setFormdata] = useState({
        title: "",
        location: "",
        price: "",
        category: "",
        image: ""
    });
    const categories = [
        "Beachfront",
        "Windmills",
        "Iconic Cities",
        "Countryside",
        "Amazing Pools",
        "Islands",
        "Lakefront"
    ];
   useEffect(()=>{
   dispatch(fetchSingleHouse(id));
},[dispatch,id]);

useEffect(()=>{
   if(singleHouse){
      setFormdata(singleHouse);
   }
},[singleHouse]);
    const handleChange = (e) => {
        setFormdata({ ...formdata, [e.target.name]: e.target.value })
    }
    const handleSubmit = async (e) => {
        e.preventDefault();
        const res = await dispatch(updateHouse({ id, formdata }))
        if (res.meta.requestStatus === "fulfilled") {
            Swal.fire({
                title: "Updated!",
                text: "House updated successfully",
                icon: "success",
                confirmButtonColor: "#2563eb"
            }).then(() => {
                navigate("/house");
               
            });
        }
        else {
            Swal.fire({
                title: "Error!",
                text: "Failed to update house",
                icon: "error"
            });
        }
         console.log("singleHouse:", singleHouse);
console.log("id:", id);
    }
    console.log("Param ID:", id);
    return (
        <>
            <Header />
            <div className='min-h-screen flex items-center justify-center bg-gray-200'>
                <motion.form
                    onSubmit={handleSubmit}
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4 }}
                    className="shadow-2xl border border-gray-500 rounded-2xl p-8 w-[420px]"
                >
                    <h2 className="text-center text-2xl font-bold mb-6">
                        Edit House
                    </h2>

                    {/* Title */}
                    <div className="flex items-center border rounded-lg mb-4 px-3">
                        <FaHome className="text-gray-400" />
                        <input
                            name="title"
                            value={formdata.title}
                            onChange={handleChange}
                            className="w-full p-2 outline-none"
                            placeholder="House Title"
                        />
                    </div>

                    {/* Location */}
                    <div className="flex items-center border rounded-lg mb-4 px-3">
                        <FaMapMarkerAlt className="text-gray-400" />
                        <input
                            name="location"
                            value={formdata.location}
                            onChange={handleChange}
                            className="w-full p-2 outline-none"
                            placeholder="Location"
                        />
                    </div>

                    {/* Price */}
                    <div className="flex items-center border rounded-lg mb-4 px-3">
                        <MdAttachMoney className="text-gray-400" />
                        <input
                            type="number"
                            name="price"
                            value={formdata.price}
                            onChange={handleChange}
                            className="w-full p-2 outline-none"
                            placeholder="Price"
                        />
                    </div>

                    {/* Category */}
                    <div className="flex items-center border rounded-lg mb-4 px-3">
                        <FaTag className="text-gray-400" />
                        <select
                            name="category"
                            value={formdata.category}
                            onChange={handleChange}
                            className="w-full p-2 outline-none"
                        >
                            <option value="">Select Category</option>
                            {categories.map((val) => (
                                <option key={val} value={val}>
                                    {val}
                                </option>
                            ))}
                        </select>
                    </div>

                    {/* Image */}
                    <div className="flex items-center border rounded-lg mb-4 px-3">
                        <FaImage className="text-gray-400" />
                        <input
                            name="image"
                            value={formdata.image}
                            onChange={handleChange}
                            className="w-full p-2 outline-none"
                            placeholder="Image URL"
                        />
                    </div>

                    <button
                        type="submit"
                        className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700"
                    >
                        Update House
                    </button>
                </motion.form>
            </div>
        </>
    )
}

export default EditHouse