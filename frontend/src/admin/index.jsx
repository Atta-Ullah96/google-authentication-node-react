import { useEffect, useState } from "react";
import {
  FaUser,
  FaBan,
  FaTrash,
  FaEdit,
  FaSignOutAlt,
  FaUsers,
  FaClipboardList,
} from "react-icons/fa";
import {
  bannedUser,
  deleteUser,
  fetchAllManager,
  fetchUsers,
  getBannedUsers,
  logoutUser,
  roleAssign,
  unBannedUser,
  userPosts,
} from "./apis";
import { userProfile } from "../components/apis/userApi";

const Admin = () => {
  const [activeTab, setActiveTab] = useState("users");
  const [users, setUsers] = useState([]);
  const [bannedUsers, setBannedUsers] = useState([]);
  const [loginUser, setLoginUser] = useState(null);
  const [managers , setAllManagers] = useState([]); 
  const [posts , setPosts] = useState([]);

  const [newRole, setNewRole] = useState("");
 
  
  const [selectedUser, setSelectedUser] = useState(null);

  useEffect(() => {
    async function fetchU() {
      const result = await fetchUsers();
      setUsers(result);
    }
    fetchU();
  }, []);

  useEffect(() => {
    async function fetchU() {
      const result = await getBannedUsers();
      const managers = await fetchAllManager()
      const allPosts = await userPosts()
      setBannedUsers(result);
      setAllManagers(managers);
      setPosts(allPosts)
    }
    fetchU();
  }, []);

  useEffect(() => {
    async function fetchU() {
      const result = await userProfile();
      setLoginUser(result.user);
    }
    fetchU();
  }, []);



  function handleBanned(id) {
    return async () => {
      await bannedUser(id);
    };
  }

  function handleUnbanned(id) {
    return async () => {
      await unBannedUser(id);
    };
  }

  function handleLogout(id) {
    return async () => {
      await logoutUser(id);
    };
  }
  function handlePermanantDelete(id) {
    return async () => {
      await deleteUser(id);
    };
  }

    const openModal = (user) => {
    setSelectedUser(user);
    setNewRole(user.role);
  };

    const closeModal = () => {
    setUsers(null);
    setNewRole("");
  };

  const handleSave =(id) => {
   return async() =>{

const res =   await  roleAssign(newRole ,id)
    console.log(res);
    
  closeModal();
}
};

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      {/* Header */}
      <h1 className="text-2xl font-bold mb-6">Admin Dashboard</h1>

      {/* Tabs */}
      <div className="flex space-x-4 mb-6">
        <button
          className={`px-4 py-2 rounded ${
            activeTab === "users" ? "bg-blue-600 text-white" : "bg-white shadow"
          }`}
          onClick={() => setActiveTab("users")}
        >
          Users
        </button>
        {
          loginUser?.role === "Admin" && (
            <>
              <button
          className={`px-4 py-2 rounded ${
            activeTab === "blocked"
              ? "bg-blue-600 text-white"
              : "bg-white shadow"
          }`}
          onClick={() => setActiveTab("blocked")}
        >
          Blocked Users
        </button>
        <button
          className={`px-4 py-2 rounded ${
            activeTab === "managers"
              ? "bg-blue-600 text-white"
              : "bg-white shadow"
          }`}
          onClick={() => setActiveTab("managers")}
        >
          Managers
        </button>
        <button
          className={`px-4 py-2 rounded ${
            activeTab === "posts" ? "bg-blue-600 text-white" : "bg-white shadow"
          }`}
          onClick={() => setActiveTab("posts")}
        >
          User Posts
        </button>
            </>
          )
        }
      
      </div>

      {/* Content */}
      <div className="bg-white p-6 rounded shadow">
        {/* Users Tab */}
        {activeTab === "users" && (
          <div>
            <h2 className="text-xl font-semibold mb-4 flex items-center">
              <FaUsers className="mr-2" /> All Users
            </h2>
            <table className="w-full border">
              <thead className="bg-gray-200">
                <tr>
                  <th className="p-2 border">Name</th>
                  <th className="p-2 border">Role</th>
                  <th className="p-2 border">Actions</th>
                </tr>
              </thead>
              <tbody>
                {users?.map((user) => (
                  <tr key={user._id} className="border">
                    <td className="p-2">{user?.name}</td>
                    <td className="p-2 capitalize">{user?.role}</td>
                    <td className="p-2 flex space-x-2">
                      {loginUser?.role === "Admin" && (
                        <>
                          <button   onClick={() => openModal(user)} className="px-2 py-1 bg-yellow-500 text-white rounded flex items-center">
                            <FaEdit className="mr-1" /> Edit Role
                          </button>
                          <button
                            onClick={handleBanned(user?._id)}
                            className="px-2 py-1 bg-red-500 text-white rounded flex items-center"
                          >
                            <FaBan className="mr-1" /> Ban
                          </button>
                          <button
                            onClick={handlePermanantDelete(user?._id)}
                            className="px-2 py-1 bg-gray-700 text-white rounded flex items-center"
                          >
                            <FaTrash className="mr-1" /> Delete
                          </button>
                        </>
                      )}

                      <button
                        onClick={handleLogout(user._id)}
                        className="px-2 py-1 bg-blue-600 text-white rounded flex items-center"
                      >
                        <FaSignOutAlt className="mr-1" /> Logout
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Blocked Users Tab */}
        {activeTab === "blocked" && (
          <div>
            <h2 className="text-xl font-semibold mb-4 flex items-center">
              <FaBan className="mr-2" /> Blocked Users
            </h2>
            <ul>
              {bannedUsers?.length > 0
                ? bannedUsers?.map((user) => (
                    <li
                      key={user?._id}
                      className="flex? justify-between p-2 border-b"
                    >
                      {user?.name}
                      <button
                        className="px-2 py-1 bg-green-500 text-white rounded"
                        onClick={handleUnbanned(user?._id)}
                      >
                        Unban
                      </button>
                    </li>
                  ))
                : "not banned user exists"}
            </ul>
          </div>
        )}

        {/* Managers Tab */}
        {activeTab === "managers" && (
          <div>
            <h2 className="text-xl font-semibold mb-4 flex items-center">
              <FaUser className="mr-2" /> Managers
            </h2>
            <ul>
              {managers?.map((manager) => (
                  <li
                    key={manager?._id}
                    className="flex justify-between p-2 border-b"
                  >
                    {manager?.name}
                    <button className="px-2 py-1 bg-red-500 text-white rounded">
                      Remove
                    </button>
                  </li>
                ))}
            </ul>
          </div>
        )}

        {/* User Posts Tab */}
        {activeTab === "posts" && (
          <div>
            <h2 className="text-xl font-semibold mb-4 flex items-center">
              <FaClipboardList className="mr-2" /> User Posts
            </h2>
            <ul>
              {posts?.map((post) => (
                <li key={post?._id} className="p-2 border-b">
                  <p className="font-bold">{post?.title}</p>
                  <p>{post?.content}</p>
                  <p>written by : {post?.userId?.name} && email : {post?.userId.email}</p>
                  <div className="mt-2 flex space-x-2">
                    <button className="px-2 py-1 bg-yellow-500 text-white rounded">
                      Edit
                    </button>
                    <button className="px-2 py-1 bg-red-500 text-white rounded">
                      Delete
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {selectedUser && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
          <div className="bg-white rounded-lg shadow-lg p-6 w-96">
            <h3 className="text-lg font-semibold mb-4">Edit Role</h3>
            <p className="mb-2">User: {selectedUser.name}</p>
            <select
              value={newRole}
              onChange={(e) => setNewRole(e.target.value)}
              className="w-full p-2 border rounded mb-4"
            >
              <option value="Admin">Admin</option>
              <option value="Manager">Manager</option>
              <option value="User">User</option>
            </select>

            <div className="flex justify-end gap-3">
              <button
                className="bg-gray-300 px-4 py-2 rounded hover:bg-gray-400"
                onClick={closeModal}
              >
                Cancel
              </button>
              <button
                className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
                onClick={handleSave(selectedUser._id)}
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Admin;
