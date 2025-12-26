import { useEffect, useState } from "react";
import { registerUser } from "../features/user/userSlice.js";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";

const Register = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { loading, error, success } = useSelector(state => state.user)

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: ""
  })

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  useEffect(() => {
    if (success) {
      navigate('/login')
    }
  }, [success, navigate])

  const handleSubmit = (e) => {
    e.preventDefault()
    dispatch(registerUser(formData))
  }

  return (
    <div className="register-container">
      <form className="register-card" onSubmit={handleSubmit}>

        <h2 className="register-heading">Create Account</h2>
        <p className="register-subtext">create an account</p>

        <input
          type="text"
          name="name"
          placeholder="Name"
          className="register-input"
          onChange={handleChange}
        />

        <input
          type="text"
          name="email"
          placeholder="Email"
          className="register-input"
          onChange={handleChange}
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          className="register-input"
          onChange={handleChange}
        />
        <p className="register-subtext">You already have an account ? <Link to="/login">Login</Link></p>
        <button type="submit" className="register-btn">
          {loading ? "Registering..." : "Register"}
        </button>

        {error && <p className="register-error">{error}</p>}
      </form>
    </div>
  )
}

export default Register
