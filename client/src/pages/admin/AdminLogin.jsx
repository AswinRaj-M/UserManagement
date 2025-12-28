import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { adminLogin } from '../../features/admin/adminSlice'

function AdminLogin() {
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const { adminInfo, loading, error } = useSelector(state => state.admin)

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  useEffect(() => {
    if (adminInfo) {
      navigate('/admin/dashboard')
    }
  }, [adminInfo, navigate])

  const handleSubmit = (e) => {
    e.preventDefault()
    dispatch(adminLogin({ email, password }))
  }

  return (
    <div className="admin-container">
      <div className="admin-card">
        <h2 className="admin-heading">Admin Login</h2>

        {error && <p className="admin-error">{error}</p>}

        <form className="admin-form" onSubmit={handleSubmit}>
          <input
            type="email"
            placeholder="Email"
            className="admin-input"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            className="admin-input"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button type="submit" className="admin-btn" disabled={loading}>
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </form>
      </div>
    </div>
  )
}

export default AdminLogin
