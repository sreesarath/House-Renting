import { useDispatch, useSelector } from "react-redux";
import Header from "../Components/Header";
import { FaHeartPulse } from "react-icons/fa6";
import { FaHeartBroken } from "react-icons/fa";
import { removeFavorite } from "../Redux/Slice/FavoriteSlice";



const Favorites = () => {
  const favorites = useSelector((state) => state.favorites.items);
  const search = useSelector((state) => state.House.search);
  const dispatch=useDispatch()
  const handleRemove=(id)=>{
    dispatch(removeFavorite(id))
  }
  const filteredHouse = favorites.filter((item) =>
  item.location.toLowerCase().includes(search.toLowerCase()) ||
  item.category.toLowerCase().includes(search.toLowerCase())
);

  return (
<>
<Header/>
<div className="min-h-screen  p-8 bg-gray-200">
  <h1 className="text-3xl font-bold text-center">Favorite List</h1>
  {
    filteredHouse.length ===0 &&
    (
      <div className="flex justify-center items-center mt-20 gap-2">
        No favorite houses yet <FaHeartPulse className="text-xl text-red-500" />
      </div>
    )
  }
  {/* fav list */}
  <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
  {
    filteredHouse.map((val)=>(
      <div className="bg-white rounded-2xl mt-10 relative shadow-xl hover:shadow-2xl overflow-hidden transition" key={val.id}>
        <button onClick={()=>handleRemove(val.id)} title="Remove From Favorite" className="absolute top-3 bg-white p-2 right-3 rounded-full shadow-md hover:scale-110 transition">
         <FaHeartBroken className="text-red-500"/>
        </button>
       <img className="w-full object-cover h-48" src={val.image} alt={val.title} />
       <div className="p-4">
        
        <h2 className="font-semibold text-center mb-4 text-gray-500 text-xl ">
          {val.title}
        </h2>
        <p className="text-sm text-gray-500">{val.location}</p>

          <p className="mt-2 font-bold text-blue-600">
            ${val.price}
          </p>

          <span className="inline-block text-xs bg-blue-100 mt-2 text-blue-600 px-3 py-1 rounded-full">
            {val.category}
          </span>

       </div>
          
      </div>
    ))
  }
  </div>

</div>



</>
  );
};

export default Favorites;