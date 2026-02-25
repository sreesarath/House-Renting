import { useSelector } from "react-redux";
import Header from "../Components/Header";

const Profile = () => {
  const user = useSelector((state) => state.auth.user);

  return (
    <>
    <Header/>
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-3xl mx-auto">
        {/* Header Section */}
        <div className="flex flex-col items-center  mb-8">
          <h1 className="text-3xl font-extrabold text-gray-900">Account Settings</h1>
          <p className="text-gray-500">Manage your public profile and personal information.</p>
        </div>

        {/* Profile Card */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="p-8">
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              {/* Avatar Placeholder */}
              <div className="h-24 w-24 bg-indigo-600 rounded-full flex items-center justify-center text-white text-3xl font-bold shadow-inner">
                {user?.name?.charAt(0) || "U"}
              </div>

              <div className="text-center sm:text-left">
                <h2 className="text-2xl font-bold text-gray-800">{user?.name || "Guest User"}</h2>
                <p className="text-indigo-600 font-medium">{user?.role || "Member"}</p>
              </div>
              
              {/* <button className="sm:ml-auto px-4 py-2 bg-white border border-gray-300 rounded-lg text-sm font-medium hover:bg-gray-50 transition">
                Edit Profile
              </button> */}
            </div>

            <hr className="my-8 border-gray-100" />

            {/* Details Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider">
                  Full Name
                </label>
                <p className="mt-1 text-gray-900 font-medium">{user?.name || "N/A"}</p>
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider">
                  Email Address
                </label>
                <p className="mt-1 text-gray-900 font-medium">{user?.email || "N/A"}</p>
              </div>
            </div>
          </div>
          
          {/* Footer/Status Bar */}
          <div className="bg-gray-50 px-8 py-4 border-t border-gray-100 flex justify-between items-center">
            <span className="text-sm text-gray-500">Account Status: <span className="text-green-600 font-semibold">Active</span></span>
            <span className="text-xs text-gray-400">Joined Feb 2026</span>
          </div>
        </div>
      </div>
    </div>
    
    </>
  );
};

export default Profile;