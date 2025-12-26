import { useDispatch, useSelector } from "react-redux";
import { loginUser } from "../features/user/userSlice";
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const Login = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { loading, error, userInfo } = useSelector(state => state.user)

  const [formData, setFormData] = useState({
    email: "",
    password: ""
  })

  useEffect(() => {
    if (userInfo) {
      navigate('/home')
    }
  }, [userInfo, navigate])

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    dispatch(loginUser(formData))
  }

  return (
    <div className="login-container">
      <form className="login-card" onSubmit={handleSubmit}>

        <h2 className="login-heading">Welcome Back</h2>
        <p className="login-subtext">Login to continue</p>

        <input
          type="text"
          name="email"
          placeholder="Email"
          className="login-input"
          onChange={handleChange}
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          className="login-input"
          onChange={handleChange}
        />
        <p className="login-subtext">You don't have any account ? <Link to="/register">Register</Link> </p>

        <button type="submit" className="login-btn">
          {loading ? "Logging in..." : "Login"}
        </button>

        {error && <p className="login-error">{error}</p>}
      </form>
    </div>
  )
}

export default Login
