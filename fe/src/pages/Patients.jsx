// fe/src/pages/Patients.jsx
import React, { useEffect, useState } from "react";
import "../styles/TherapistProfile.css";
import { getAssignedPatients } from "../utils/api";

const PatientsPage = () => {
  const [patients, setPatients] = useState([]);

  useEffect(() => {
    loadPatients();
  }, []);

  const loadPatients = async () => {
    try {
      const data = await getAssignedPatients();

      // 🔥 FIX: extract "patients" array from API response
      setPatients(data.patients || []);

    } catch (error) {
      console.error("Failed to load patients:", error);
      setPatients([]); // avoid crash
    }
  };

  const formatDate = (dateString) => new Date(dateString).toLocaleDateString();
  const formatTime = (timeString) => timeString;

  const getStatusBadge = (status) => {
    const statusClasses = {
      pending: "status-pending",
      confirmed: "status-confirmed",
      completed: "status-completed",
      cancelled: "status-cancelled",
    };

    return (
      <span className={`status-badge ${statusClasses[status] || ""}`}>
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </span>
    );
  };

  return (
    <div className="patients-section full-page">
      <h1>My Patients & Bookings</h1>

      {patients.length === 0 ? (
        <div className="no-patients">
          <p>You don't have any patients yet.</p>
          <p>Share your profile link to attract new clients!</p>
        </div>
      ) : (
        <div className="patients-grid">
          {patients.map((patient) => (
            <div key={patient._id} className="patient-card">
              <div className="patient-header">
                <h3>{patient.username}</h3>
                <span className="booking-count">
                  {patient.bookings.length} bookings
                </span>
              </div>

              <div className="bookings-list">
                {patient.bookings.map((booking) => (
                  <div key={booking._id} className="booking-item">
                    <div className="booking-date">
                      {formatDate(booking.date)} at {formatTime(booking.time)}
                    </div>

                    <div className="booking-status">
                      {getStatusBadge(booking.status)}
                    </div>

                    {booking.notes && (
                      <div className="booking-notes">Notes: {booking.notes}</div>
                    )}
                  </div>
                ))}
              </div>

            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default PatientsPage;
