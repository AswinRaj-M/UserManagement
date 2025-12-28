import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import {
  adminLogout,
  deleteUser,
  fetchUsers,
} from "../../features/admin/adminSlice.js";

function AdminDashBoard() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { users, loading } = useSelector((state) => state.admin);

  useEffect(() => {
    dispatch(fetchUsers());
  }, [dispatch]);

  const handleLogout = () => {
    dispatch(adminLogout());
    localStorage.removeItem("adminInfo");
    navigate("/admin/login");
  };

  return (
    <div className="admin-dashboard">
      <div className="admin-header">
        <h2 className="admin-title">Admin Dashboard</h2>
        <button
          className="admin-create"
          onClick={() => navigate("/admin/create-user")}
        >
          Create User
        </button>
        <button className="admin-logout" onClick={handleLogout}>
          Logout
        </button>
      </div>

      <div className="admin-table-wrapper">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {users?.map((user) => (
              <tr key={user._id}>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td className="admin-actions">
                  <button
                    className="admin-btn admin-edit"
                    onClick={() => navigate(`/admin/edit-user/${user._id}`)}
                  >
                    Edit
                  </button>

                  <button
                    className="admin-btn admin-delete"
                    onClick={() => dispatch(deleteUser(user._id))}
                  >
                    {loading ? "Deleting..." : "Delete"}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default AdminDashBoard;
