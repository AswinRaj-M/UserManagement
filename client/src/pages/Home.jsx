import React, { useEffect } from 'react'
import {useDispatch, useSelector , } from 'react-redux'
import {useNavigate} from 'react-router-dom'
import {logoutUser} from '../features/user/userSlice.js'
import defaultProfile from '../assets/Profile.svg'
function Home() {
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const {userInfo} = useSelector(state => state.user)
  
  const handleLogout = () => {
    dispatch(logoutUser())
    localStorage.removeItem("userInfo")
    navigate('/login')
  }
  return (
    <div>
      <img src={userInfo.profileImage ||defaultProfile }alt="profile" width="120" style={{borderRadius : "50%"}} />
      <h2 style={{marginTop : "20px"}}>Wolcome {userInfo.name}</h2>
      <p> have a nice day {userInfo.name}</p>
      <p>
        <strong>Email : </strong> {userInfo.email}
      </p>
      <div style={{marginTop : "20px"}}>
        <button onClick={()=>navigate('/profile')}>
          Edit Profile
        </button>

        <button onClick={handleLogout}>
          Logout
        </button>
      </div>
    </div>
  )
}

export default Home