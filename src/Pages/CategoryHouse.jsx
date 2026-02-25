import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchHouse } from '../Redux/Slice/HouseSlice'
import { useParams } from 'react-router-dom'
import Header from '../Components/Header'


const CategoryHouse = () => {
    const { category } = useParams()
    const dispatch = useDispatch()
    const { House, loading } = useSelector(state => (state.House))
    useEffect(() => {
        dispatch(fetchHouse())
    }, [dispatch])
    // filter house
    const filteredHouse = House.filter((val) => val.category === category)
    return (
        <>
            <Header />
            <div className='p-10'>
                <h1 className="text-3xl text-center font-bold mb-8">
                    {category} Houses
                </h1>
                {loading && <p>Loading...</p>}
                {
                    !loading && filteredHouse.length === 0 && (
                        <p className="text-center text-gray-500 text-lg mt-10">
                            No houses found for <span className="font-semibold">{category}</span>.
                        </p>
                    )
                }
                <div className='grid md:grid-cols-3 gap-6'>
                    {
                        filteredHouse.map((val) => (
                            <div key={val.id} className='bg-white shadow-2xl rounded-xl p-4'>
                                <img className='h-48 w-full object-cover rounded-lg' src={val.image} alt={val.title} />
                                <h2 className="font-semibold mt-2">{val.title}</h2>
                                <p className="text-gray-500">{val.location}</p>
                                <p className="text-blue-600 font-bold">${val.price}</p>
                            </div>
                        ))
                    }

                </div>
            </div>
        </>
    )
}

export default CategoryHouse