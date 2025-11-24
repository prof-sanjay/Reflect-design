// fe/src/pages/AdminTherapistManagement.jsx

import React, { useState, useEffect } from "react";
import { getAllUsers, deleteUser } from "../utils/api";
import "../styles/AdminDashboard.css"; // keep padding + table styles

const AdminTherapistManagement = () => {
  const [therapists, setTherapists] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadTherapists();
  }, []);

  const loadTherapists = async () => {
    try {
      setLoading(true);
      const users = await getAllUsers();

      // Filter only therapists
      const filtered = users.filter((u) => u.role === "therapist");
      setTherapists(filtered);
    } catch (err) {
      console.error("Error loading therapists:", err);
      alert("Failed to load therapists");
    } finally {
      setLoading(false);
    }
  };

  const handlePermission = async (id, value) => {
    if (!value) return;

    if (value === "no") {
      const confirmDelete = window.confirm(
        "Are you sure you want to REMOVE this therapist?"
      );
      if (!confirmDelete) return;

      try {
        await deleteUser(id);
        alert("Therapist removed successfully!");

        // Refresh list after delete
        loadTherapists();
      } catch (err) {
        console.error("Delete error:", err);
        alert("Failed to remove therapist");
      }
    } else {
      alert("Therapist kept (YES selected)");
    }
  };

  return (
    <div className="admin-dashboard" style={{ padding: "25px" }}>
      <h1 style={{ marginBottom: "20px" }}>Therapist Management</h1>

      {loading && <p>Loading therapists...</p>}

      <table className="admin-table">
        <thead>
          <tr>
            <th style={{ padding: "12px" }}>Name</th>
            <th style={{ padding: "12px" }}>Email</th>
            <th style={{ padding: "12px" }}>Action</th>
          </tr>
        </thead>

        <tbody>
          {therapists.length === 0 ? (
            <tr>
              <td colSpan="3" style={{ padding: "15px", textAlign: "center" }}>
                No therapists found
              </td>
            </tr>
          ) : (
            therapists.map((t) => (
              <tr key={t._id}>
                <td style={{ padding: "10px" }}>{t.username}</td>
                <td style={{ padding: "10px" }}>{t.email}</td>

                <td style={{ padding: "10px" }}>
                  <select
                    defaultValue=""
                    onChange={(e) =>
                      handlePermission(t._id, e.target.value)
                    }
                    style={{ padding: "6px", borderRadius: "5px" }}
                  >
                    <option value="" disabled>
                      Select
                    </option>
                    <option value="yes">YES</option>
                    <option value="no">NO</option>
                  </select>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default AdminTherapistManagement;
