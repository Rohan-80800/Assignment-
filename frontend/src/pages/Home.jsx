import React, { useState } from "react";
import { serverUrl } from "../App";
import axios from "axios";
import { useDispatch } from "react-redux";
import { FaPen } from "react-icons/fa";
import { FaTrashAlt } from "react-icons/fa";
import { setUserData } from "../redux/userSlice";

const users = [
  {
    id: 1,
    name: "Sophia Carter",
    avatar: "https://api.dicebear.com/6.x/adventurer/svg?seed=Sophia",
    dateCreated: "01/14/2018",
    role: "Designer",
    status: "active"
  },
  {
    id: 2,
    name: "Liam Johnson",
    avatar: "https://randomuser.me/api/portraits/men/32.jpg",
    dateCreated: "03/21/2019",
    role: "Developer",
    status: "active"
  },
  {
    id: 3,
    name: "Ava Brown",
    avatar: "https://randomuser.me/api/portraits/women/45.jpg",
    dateCreated: "09/02/2020",
    role: "Tester",
    status: "inactive"
  },
  {
    id: 4,
    name: "Noah Miller",
    avatar: "https://api.dicebear.com/6.x/fun-emoji/svg?seed=Noah",
    dateCreated: "12/15/2021",
    role: "Publisher",
    status: "suspended"
  },
  {
    id: 5,
    name: "Isabella Davis",
    avatar: "https://randomuser.me/api/portraits/women/68.jpg",
    dateCreated: "07/07/2022",
    role: "Reviewer",
    status: "active"
  },
  {
    id: 6,
    name: "Michael Holtz",
    avatar:
      "https://ui-avatars.com/api/?name=Michael+Holtz&background=4F46E5&color=fff",
    dateCreated: "04/10/2013",
    role: "Admin",
    status: "active"
  },
  {
    id: 7,
    name: "Paula Wilson",
    avatar:
      "https://ui-avatars.com/api/?name=Paula+Wilson&background=10B981&color=fff",
    dateCreated: "05/08/2014",
    role: "Publisher",
    status: "active"
  },
  {
    id: 8,
    name: "Antonio Moreno",
    avatar:
      "https://ui-avatars.com/api/?name=Antonio+Moreno&background=EF4444&color=fff",
    dateCreated: "11/05/2015",
    role: "Publisher",
    status: "suspended"
  },
  {
    id: 9,
    name: "Mary Savely",
    avatar:
      "https://ui-avatars.com/api/?name=Mary+Savely&background=F59E0B&color=fff",
    dateCreated: "06/09/2016",
    role: "Reviewer",
    status: "active"
  },
  {
    id: 10,
    name: "Martin Sommer",
    avatar:
      "https://ui-avatars.com/api/?name=Martin+Sommer&background=8B5CF6&color=fff",
    dateCreated: "12/08/2017",
    role: "Moderator",
    status: "inactive"
  }
];

const StatusBadge = ({ status }) => {
  const statusConfig = {
    active: { color: "#10B981", bgColor: "#D1FAE5", label: "Active" },
    suspended: { color: "#EF4444", bgColor: "#FEE2E2", label: "Suspended" },
    inactive: { color: "#F59E0B", bgColor: "#FEF3C7", label: "Inactive" }
  };
  const config = statusConfig[status] || statusConfig.inactive;
  return (
    <span
      className="px-2 py-1 rounded-full text-xs font-medium"
      style={{ color: config.color, backgroundColor: config.bgColor }}
    >
      {config.label}
    </span>
  );
};

const ActionButtons = ({ onEdit, onDelete }) => (
  <div className="flex space-x-2">
    <button className="text-blue-500 hover:text-blue-700 p-1" onClick={onEdit}>
      <FaPen size={16} />
    </button>
    <button className="text-red-500 hover:text-red-700 p-1" onClick={onDelete}>
      {" "}
      <FaTrashAlt size={16} />
    </button>
  </div>
);

const UserTable = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const usersPerPage = 5;
  const indexOfLastUser = currentPage * usersPerPage;
  const indexOfFirstUser = indexOfLastUser - usersPerPage;
  const currentUsers = users.slice(indexOfFirstUser, indexOfLastUser);
  const totalPages = Math.ceil(users.length / usersPerPage);

  const handleEdit = (id) => {
    alert(`Edit user ${id}`);
  };

  const handleDelete = (id) => {
    if (window.confirm(`Delete user ${id}?`)) {
      alert(`Deleted user ${id}`);
    }
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full bg-white border border-gray-200 rounded-lg shadow-md">
        <thead>
          <tr
            className=" text-white"
            style={{
              background: "linear-gradient(to right, #0f9b8e, #0d6efd)"
            }}
          >
            <th className="px-6 py-3 text-left text-sm font-semibold">#</th>
            <th className="px-6 py-3 text-left text-sm font-semibold">Name</th>
            <th className="px-6 py-3 text-left text-sm font-semibold">
              Date Created
            </th>
            <th className="px-6 py-3 text-left text-sm font-semibold">Role</th>
            <th className="px-6 py-3 text-left text-sm font-semibold">
              Status
            </th>
            <th className="px-6 py-3 text-left text-sm font-semibold">
              Action
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200">
          {currentUsers.map((user, index) => (
            <tr key={user.id} className="hover:bg-gray-50 transition-colors">
              <td className="px-6 py-4 text-sm font-medium text-gray-900">
                {indexOfFirstUser + index + 1}
              </td>
              <td className="px-6 py-4">
                <div className="flex items-center">
                  <img
                    className="h-10 w-10 rounded-full object-cover mr-3"
                    src={user.avatar}
                    alt={user.name}
                  />
                  <span className="text-sm font-medium text-gray-900">
                    {user.name}
                  </span>
                </div>
              </td>
              <td className="px-6 py-4 text-sm text-gray-500">
                {user.dateCreated}
              </td>
              <td className="px-6 py-4 text-sm font-medium text-gray-900 capitalize">
                {user.role}
              </td>
              <td className="px-6 py-4">
                <StatusBadge status={user.status} />
              </td>
              <td className="px-6 py-4">
                <ActionButtons
                  onEdit={() => handleEdit(user.id)}
                  onDelete={() => handleDelete(user.id)}
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      
      <div className="flex justify-between items-center mt-4">
        <div className="text-sm text-gray-500">
          Showing {indexOfFirstUser + 1} to{" "}
          {Math.min(indexOfLastUser, users.length)} of {users.length} entries
        </div>
        <div className="flex space-x-2">
          <button
            onClick={() => handlePageChange(currentPage - 1)}
            disabled={currentPage === 1}
            className="px-3 py-1 bg-gray-200 rounded disabled:opacity-50"
          >
            Prev
          </button>
          <span className="px-3 py-1 bg-blue-100 rounded">
            Page {currentPage} of {totalPages}
          </span>
          <button
            onClick={() => handlePageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
            className="px-3 py-1 bg-gray-200 rounded disabled:opacity-50"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
};

const Navbar = () => {
  const dispatch = useDispatch();
  const handleLogOut = async () => {
    try {
      await axios.get(`${serverUrl}/api/auth/signout`, {
        withCredentials: true
      });
      dispatch(setUserData(null));
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div>
      <nav
        className=" text-white shadow-lg"
        style={{
          background: "linear-gradient(to right, #0f9b8e, #0d6efd)"
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <h1 className="text-xl font-bold">Admin Dashboard</h1>
            </div>
            <div className="flex items-center space-x-4">
              <span className="hidden sm:block">Welcome, Admin</span>
              <button
                className="text-cyan-400 cursor-pointer bg-white px-4 py-2 rounded-md hover:bg-gray-100 transition-colors"
                onClick={handleLogOut}
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </nav>
    </div>
  );
};

const Home = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-indigo-100">
      <Navbar />
      <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">
            User Management
          </h2>
          <p className="text-gray-600">
            Manage your team members and their roles.
          </p>
        </div>
        <UserTable />
      </div>
    </div>
  );
};

export default Home;
