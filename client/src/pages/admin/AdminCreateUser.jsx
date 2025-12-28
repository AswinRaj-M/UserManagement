import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { createUser } from '../../features/admin/adminSlice.js'

function AdminCreateUser() {
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const {error} = useSelector(state => state.admin)

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    dispatch(createUser({ data: { name, email, password } }))
      .unwrap()
      .then(() => navigate('/admin/dashboard'))
      .catch(err => console.error(err))
  }

  return (
    <div className="admin-create-container">
      <div className="admin-create-card">
        <h2 className="admin-create-heading">Create User</h2>

        {error && <p style={{color : "red"}}>{error}</p>}

        <form className="admin-create-form" onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Name"
            className="admin-create-input"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <input
            type="email"
            placeholder="Email"
            className="admin-create-input"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            className="admin-create-input"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button type="submit" className="admin-create-btn">
            Create User
          </button>
        </form>
      </div>
    </div>
  )
}

export default AdminCreateUser
