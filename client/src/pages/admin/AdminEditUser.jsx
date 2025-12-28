import React, { useEffect, useEffectEvent, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate, useParams } from 'react-router-dom'
import { updateUser } from '../../features/admin/adminSlice.js'

function AdminEditUser() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { id } = useParams()

  const { users, loading } = useSelector(state => state.admin)

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  
  const user = users.find(u => u._id === id)

  useEffect(()=>{
    setName(user.name)
    setEmail(user.email)
  },[user])

  const handleSubmit = (e) => {
    e.preventDefault()
    dispatch(updateUser({ id, data: { name, email } }))
      .unwrap()
      .then(() => navigate('/admin/dashboard'))
      .catch(err => console.error(err))
  }

  return (
    <div className="admin-edit-container">
      <div className="admin-edit-card">
        <h2 className="admin-edit-heading">Update User</h2>

        <form className="admin-edit-form" onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Name"
            className="admin-edit-input"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <input
            type="email"
            placeholder="Email"
            className="admin-edit-input"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <button type='submit' className="admin-edit-btn" disabled={loading}>
            {loading ? 'Updating...' : 'Update User'}
          </button>
        </form>
      </div>
    </div>
  )
}

export default AdminEditUser
