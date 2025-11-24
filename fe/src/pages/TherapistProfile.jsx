import React, { useState, useEffect } from "react";
import axios from "axios";
import "../styles/TherapistProfile.css";

const TherapistProfile = () => {
  const [profile, setProfile] = useState({
    firstName: "",
    lastName: "",
    phone: "",
    email: "",
    address: "",
    specialization: "",
    experience: "",
    bio: "",
    pricePerSession: "",
    availability: "",
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    try {
      const token = localStorage.getItem("token");
      const response = await axios.get("http://localhost:5003/api/therapist/profile", {
        headers: { Authorization: `Bearer ${token}` }
      });

      if (response.data) {
        setProfile({
          firstName: response.data.firstName || "",
          lastName: response.data.lastName || "",
          phone: response.data.phone || "",
          email: response.data.email || "",
          address: response.data.address || "",
          specialization: response.data.specialization || "",
          experience: response.data.experience || "",
          bio: response.data.bio || "",
          pricePerSession: response.data.pricePerSession || "",
          availability: response.data.availability || "",
        });
      }
    } catch (error) {
      console.error("Load profile error:", error);
      setMessage("Failed to load profile");
    }
  };

  const handleInputChange = (e) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const token = localStorage.getItem("token");
      const payload = {
        ...profile,
        pricePerSession: parseFloat(profile.pricePerSession) || 50,
        experience: parseInt(profile.experience) || 0
      };

      const response = await axios.post(
        "http://localhost:5003/api/therapist/profile",
        payload,
        {
          headers: { Authorization: `Bearer ${token}` }
        }
      );

      setMessage(response.data.message || "Profile saved successfully");
      setTimeout(loadProfile, 1000);

    } catch (error) {
      console.error("Save error:", error);
      setMessage("Failed to save profile");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="therapist-profile-page">
      <div className="profile-container">

        {message && <div className="message-banner">{message}</div>}

        {/* 🔥 No tabs anymore — only profile form */}
          <h2>Professional Profile</h2>
          <p className="profile-note">
            Note: Profile changes require admin approval.
          </p>

          <form className="profile-form" onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label>First Name *</label>
                <input
                  type="text"
                  name="firstName"
                  value={profile.firstName}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Last Name *</label>
                <input
                  type="text"
                  name="lastName"
                  value={profile.lastName}
                  onChange={handleInputChange}
                  required
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Email *</label>
                <input
                  type="email"
                  name="email"
                  value={profile.email}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Phone</label>
                <input
                  type="tel"
                  name="phone"
                  value={profile.phone}
                  onChange={handleInputChange}
                />
              </div>
            </div>

            <div className="form-group">
              <label>Address</label>
              <input
                type="text"
                name="address"
                value={profile.address}
                onChange={handleInputChange}
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Specialization *</label>
                <input
                  type="text"
                  name="specialization"
                  value={profile.specialization}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Experience (Years)</label>
                <input
                  type="number"
                  name="experience"
                  value={profile.experience}
                  onChange={handleInputChange}
                  min="0"
                />
              </div>
            </div>

            <div className="form-group">
              <label>Bio</label>
              <textarea
                name="bio"
                value={profile.bio}
                onChange={handleInputChange}
                rows="4"
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Price Per Session ($)</label>
                <input
                  type="number"
                  name="pricePerSession"
                  value={profile.pricePerSession}
                  onChange={handleInputChange}
                  min="0"
                  step="5"
                />
              </div>

              <div className="form-group">
                <label>Availability</label>
                <input
                  type="text"
                  name="availability"
                  value={profile.availability}
                  onChange={handleInputChange}
                  placeholder="e.g. Mon–Fri 9am–5pm"
                />
              </div>
            </div>

            <button type="submit" className="save-btn" disabled={loading}>
              {loading ? "Saving..." : "Save Profile"}
            </button>
          </form>
        </div>

      </div>
  );
};

export default TherapistProfile;
