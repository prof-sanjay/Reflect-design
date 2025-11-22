/* fe/src/pages/TherapistPatientsDashboard.jsx */
import React, { useEffect, useState } from "react";
import { getAssignedPatients } from "../utils/api";
import "../styles/TherapistDashboard.css";

const TherapistDashboard = () => {
  const [patients, setPatients] = useState([]);

  useEffect(() => {
    loadPatients();
  }, []);

  const loadPatients = async () => {
    try {
      const data = await getAssignedPatients();
      setPatients(data.patients || []);
    } catch (err) {
      console.error("Failed to load patients", err);
      setPatients([]);
    }
  };

  const totalPatients = patients.length;

  const totalBookings = patients.reduce(
    (sum, p) => sum + (p.bookings?.length || 0),
    0
  );

  const upcomingSessions = patients.reduce((sum, p) => {
    const upcoming = p.bookings?.filter(
      (b) => b.status === "pending" || b.status === "confirmed"
    ).length;
    return sum + upcoming;
  }, 0);

  return (
    <div className="dashboard-wrapper">

      <h1 className="dash-title">Therapist Dashboard</h1>

      <div className="stats-box">

        <div className="stat-card">
          <h2>{totalPatients}</h2>
          <p>Total Patients</p>
        </div>

        <div className="stat-card">
          <h2>{totalBookings}</h2>
          <p>Total Bookings</p>
        </div>

        <div className="stat-card">
          <h2>{upcomingSessions}</h2>
          <p>Upcoming Sessions</p>
        </div>

      </div>
    </div>
  );
};

export default TherapistDashboard;
