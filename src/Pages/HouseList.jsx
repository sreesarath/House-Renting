import React from 'react'
import Header from '../Components/Header'
import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { deleteHouse, fetchHouse } from '../Redux/Slice/HouseSlice'
import { motion } from "framer-motion";
import { FaTrash, FaEdit, FaHeart } from "react-icons/fa";
import { Link, Navigate, useNavigate } from 'react-router-dom'
import Swal from "sweetalert2";
import { toggleFavorite } from '../Redux/Slice/FavoriteSlice'




const HouseList = () => {
  const user=useSelector((state)=>state.auth.user)
  const navigate=useNavigate()
  const dispatch = useDispatch();
  const handleFavorite = (house) => {
    dispatch(toggleFavorite(house))
  }
  const favorites = useSelector((state) => state.favorites.items);
  const { House, loading , search } = useSelector((state) => state.House)
  const filteredHouse = House.filter((item) =>
  item.location.toLowerCase().includes(search.toLowerCase()) ||
  item.category.toLowerCase().includes(search.toLowerCase())
);

  useEffect(() => {
    dispatch(fetchHouse())
  }, [dispatch])
  const handleDelete = (id) => {
    if (!user) {
     navigate('/login')
     return;
    }
    Swal.fire({
      title: "Are you sure?",
      text: "This house will be deleted",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#ef4444",
      confirmButtonText: "Delete"
    }).then((val) => {
      if (val.isConfirmed) {
        dispatch(deleteHouse(id));
      }
    });


  }
  return (
    <>
      <Header />
      <div className='bg-gray-100 min-h-screen p-8'>
        <h1 className='text-3xl font-bold text-center  mb-10'>
          Available Houses
        </h1>
        {
          loading &&
          (
            <p className='text-red-600 text-3xl text-center'>Loading Houses....</p>
          )
        }
        <div className='grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8'>
      {
  filteredHouse?.map((val, index) => {

    const isFavorite = favorites?.some(
      (item) => item.id === val.id
    );

    return (
      <motion.div
        key={val.id}
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: index * 0.08 }}
        whileHover={{ scale: 1.05 }}
        className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition relative"
      >
        {/* heart icon */}
        <button
          onClick={() => handleFavorite(val)}
          className="absolute top-3 right-3 bg-white p-2 rounded-full shadow-md hover:scale-110 transition"
        >
          <FaHeart
            className={isFavorite ? "text-red-600" : "text-gray-400"}
          />
        </button>

        {/* image */}
        <img
          className="h-48 w-full object-cover"
          src={val.image}
          alt={val.title}
        />

        {/* body */}
        <div className="p-4">
          <h2 className="font-semibold text-center text-lg">
            {val.title}
          </h2>

          <p className="text-sm text-gray-500">{val.location}</p>

          <p className="mt-2 font-bold text-blue-600">
            ${val.price}
          </p>

          <span className="inline-block text-xs bg-blue-100 mt-2 text-blue-600 px-3 py-1 rounded-full">
  {val.category}
</span>

<div className="flex justify-between items-center mt-4">
  <Link to={`/edithouse/${val.id}`}>
    <button className="flex items-center gap-2 bg-blue-500 text-white px-3 py-1 rounded-lg hover:bg-blue-600 transition">
      <FaEdit />
      Edit
    </button>
  </Link>

  <button
    onClick={() => handleDelete(val.id)}
    className="flex items-center gap-2 bg-red-500 text-white px-3 py-1 rounded-lg hover:bg-red-600 transition"
  >
    <FaTrash />
    Delete
  </button>
</div>
        </div>
      </motion.div>
    );
  })
}

        </div>

      </div>

    </>
  )
}

export default HouseList