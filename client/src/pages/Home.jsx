import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { logoutUser } from '../features/user/userSlice.js'
import defaultProfile from '../assets/Profile.svg'

function Home() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { userInfo } = useSelector(state => state.user)

  const handleLogout = () => {
    dispatch(logoutUser())
    localStorage.removeItem("userInfo")
    navigate('/login')
  }

  return (
    <div className="home-container">
      <div className="home-card">
        <img
          src={userInfo.profileImage || defaultProfile}
          alt="profile"
          className="profile-img"
        />

        <h2 className="home-heading">
          Welcome, <span className="home-highlight">{userInfo.name}</span>
        </h2>

        <p className="home-subtext">
          Hope you have a calm and productive day 🌙
        </p>

        <div className="home-info">
          <span className="home-label">Email</span>
          <p>{userInfo.email}</p>
        </div>

        <div className="home-buttons">
          <button className="btn-edit" onClick={() => navigate('/profile')}>
            Edit Profile
          </button>

          <button className="btn-logout" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </div>
    </div>
  )
}

export default Home
