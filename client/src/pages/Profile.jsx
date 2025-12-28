import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { updateProfile } from "../features/user/userSlice.js";
import defaultProfile from "../assets/Profile.svg";

function Profile() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { userInfo, loading } = useSelector((state) => state.user);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password , setPassword] = useState("")
  const [profileImage, setProfileImage] = useState(null);

  useEffect(() => {
    if (userInfo) {
      setName(userInfo.name||"");
      setEmail(userInfo.email||"");
      setPassword("")
    }
  }, [userInfo]);

  const handleSubmit = (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("name", name);
    formData.append("email", email);
    formData.append('password',password);
    formData.append("token", userInfo.token);
    if (profileImage) {
      formData.append("profileImage", profileImage);
    }

    dispatch(updateProfile(formData))
      .unwrap()
      .then(() => navigate("/home"))
      .catch((err) => console.error(err));
  };

  return (
    <div className="profile-container">
      <div className="profile-card">
        <h2 className="profile-heading">Edit Profile</h2>

        <img
          src={userInfo?.profileImage || defaultProfile}
          alt="profile"
          className="profile-image"
        />

        <form className="profile-form" onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Name"
            className="profile-input"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <input
            type="text"
            placeholder="Email"
            className="profile-input"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            className="profile-input"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <input
            type="file"
            accept="image/*"
            className="profile-file"
            onChange={(e) => setProfileImage(e.target.files[0])}
          />

          <button type="submit" className="profile-btn" disabled={loading}>
            {loading ? "Updating..." : "Update Profile"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default Profile;
