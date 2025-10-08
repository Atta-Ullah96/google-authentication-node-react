import { useEffect, useState } from "react";

import { fetchUsers } from "../apis";

const AllUsers = () => {
  const [users, setUsers] = useState([]);
  console.log(users);
  


  // Fetch all users


  useEffect(() => {
    async function fetchU(){

     const result = await   fetchUsers();
        setUsers(result)
    }
    fetchU()
  }, []);



  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">All Users</h2>
      <table className="w-full border-collapse border border-gray-300">
        <thead>
          <tr className="bg-gray-200">
            <th className="border p-2">#</th>
            <th className="border p-2">Name</th>
            <th className="border p-2">Email</th>
            <th className="border p-2">Role</th>
            <th className="border p-2">Status</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user, idx) => (
            <tr key={user._id} className="hover:bg-gray-100">
              <td className="border p-2">{idx + 1}</td>
              <td className="border p-2">{user.name}</td>
              <td className="border p-2">{user.email}</td>
              <td className="border p-2 font-semibold">{user.role}</td>
              <td className="border p-2">{user.isBanned ? "Banned" : "Active"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AllUsers;
