import React, { useState, useEffect } from "react";
import "./Setting.scss";
import { toast } from "react-hot-toast";
import Header from "../../components/Header/Header";
import Footer from "../../components/Footer/Footer";

const initialProfile = {
  name: "Habtamu",
  email: "habtamu@example.com",
  password: "",
  photoURL: "https://i.pravatar.cc/100?img=12",
};

const Setting = () => {
  const [profile, setProfile] = useState(initialProfile);
  const [preview, setPreview] = useState(profile.photoURL);
  const [editing, setEditing] = useState(false);
  const [oldPassword, setOldPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const apiBase = "http://localhost:8500";

  // Fetch user profile
  useEffect(() => {
    const token = localStorage.getItem("accessToken");
    if (!token) return;

    setLoading(true);
    fetch(`${apiBase}/api/setting`, {
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    })
      .then((res) => res.json())
      .then((data) => {
        if (data?.name) {
          setProfile({
            name: data.name,
            email: data.email,
            password: "",
            photoURL: data.photoURL || initialProfile.photoURL,
          });
          setPreview(data.photoURL || initialProfile.photoURL);
        }
      })
      .catch(() => toast.error("Failed to load profile"))
      .finally(() => setLoading(false));
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProfile((prev) => ({ ...prev, [name]: value }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      setPreview(reader.result);
      setProfile((prev) => ({ ...prev, photoURL: reader.result }));
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    const token = localStorage.getItem("accessToken");
    const payload = {
      name: profile.name,
      oldPassword,
      password: profile.password,
      photoURL: profile.photoURL,
    };

    try {
      const res = await fetch(`${apiBase}/api/setting`, {
        method: "PUT",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok) {
        if (data.message === "Old password is not correct") {
          toast.error("Old password is incorrect. Please try again.");
        } else {
          toast.error(data.message || "Update failed");
        }
        setError(data.message || "Update failed");
        setLoading(false);
        return;
      }

      toast.success("Profile updated successfully!");
      setEditing(false);
      setOldPassword("");
      setProfile((prev) => ({ ...prev, password: "" }));
    } catch (err) {
      setError(err.message);
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Header />
      <div className="setting-container">
        <h2 className="setting-title">Profile Settings</h2>

        {loading && (
          <div className="loading-text">Loading your profile...</div>
        )}

        <form onSubmit={handleSubmit} className="setting-form">
          <div className="profile-image-section">
            <div className="profile-image-wrapper">
              <img src={preview} alt="Profile" className="profile-image" />
              {editing && (
                <label className="upload-overlay">
                  <span>Change</span>
                  <input type="file" accept="image/*" onChange={handleImageChange} />
                </label>
              )}
            </div>
          </div>

          <div className="form-group">
            <label>Name</label>
            <input
              type="text"
              name="name"
              value={profile.name}
              onChange={handleChange}
              disabled={!editing}
            />
          </div>

          <div className="form-group">
            <label>Email</label>
            <input type="email" value={profile.email} disabled />
          </div>

          <div className="form-group">
            <label>Old Password</label>
            <input
              type="password"
              name="oldPassword"
              value={oldPassword}
              onChange={(e) => setOldPassword(e.target.value)}
              disabled={!editing}
            />
          </div>

          <div className="form-group">
            <label>New Password</label>
            <input
              type="password"
              name="password"
              value={profile.password}
              onChange={handleChange}
              disabled={!editing}
            />
          </div>

          {error && <p className="error-text">{error}</p>}

          <div className="form-actions">
            {!editing ? (
              <button
                type="button"
                onClick={() => setEditing(true)}
                className="edit-btn"
              >
                Edit Profile
              </button>
            ) : (
              <button type="submit" className="save-btn" disabled={loading}>
                {loading ? "Saving..." : "Save Changes"}
              </button>
            )}
          </div>
        </form>
      </div>
      <Footer />
    </>
  );
};

export default Setting;
