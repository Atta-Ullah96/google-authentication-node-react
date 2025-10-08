import { useEffect } from "react";
import  { useState } from "react";
import { FaUserCircle } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";
import { logout, userProfile } from "../apis/userApi";



export default function Header() {
  
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [user , setUser] = useState(null);

  console.log(user);
  
  

  
  const Navigate = useNavigate()

  

  useEffect(() => {

    async function  profile(){

      const data =await  userProfile()
  

      
      setUser(data?.user);
    }
    profile();
      
   } , [])

async function handleLogout() {
 const resp =  await  logout()

 if(resp.success) {
  setUser(null);
  setDropdownOpen(false);

 }else{
  Navigate("/login");
 }
}

  return (
    <header className="flex justify-between items-center px-6 py-4 bg-blue-600 text-white shadow">
      {/* Left Side - Title */}
      <div className="text-2xl font-bold cursor-pointer">
        <Link to ="/">
        Notes
        </Link>
      </div>

      {/* Right Side */}
      <div className="relative">
        {!user ? (
          <div className="flex gap-4">
            <Link to={"/register"}>

            <button className="bg-white text-blue-600 px-4 py-2 rounded hover:bg-blue-100">
              Register
            </button>
            </Link>
            <Link to={"/login"}>
            <button className="bg-white text-blue-600 px-4 py-2 rounded hover:bg-blue-100">
              Login
            </button>
            </Link>
          </div>
        ) : (
          <div>
            <button
              className="flex items-center gap-2 cursor-pointer"
              onClick={() => setDropdownOpen(!dropdownOpen)}
            >
              {
                user.picture ?  (
                  <img src={user.picture} alt={user.name} className="w-12 h-12 rounded-full object-cover border-2 border-gray-300 shadow-sm" />
                ):(

                  <FaUserCircle size={28} />
                )
              }
            </button>

            {/* Dropdown Menu */}
            {dropdownOpen && (
              <div className="absolute right-0 mt-2 w-48 bg-white text-black rounded shadow-lg overflow-hidden">
                <div className="px-4 py-2 border-b">
                  <p className="font-semibold">{user.name}</p>
                  <p className="text-sm text-gray-600">{user.email}</p>
                </div>
                {
                  user &&  user.role === "Admin" || user.role === "Manager" ? (
                    <Link to={"/admin"}>


                    <button className="w-full text-left px-4 py-2 hover:bg-gray-100 cursor-pointer">Admin</button>
                    </Link>
                  ): ""
                }
                <button
                onClick={handleLogout}
                  className="w-full text-left px-4 py-2 hover:bg-gray-100 cursor-pointer"
                >
                  Logout
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </header>
  );
}
