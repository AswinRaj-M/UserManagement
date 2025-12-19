import { useDispatch, useSelector } from "react-redux";
import { loginUser } from "../features/user/userSlice";
import { useState } from "react";


const Login = ()=>{
  const dispatch = useDispatch()
  const {loading , error} = useSelector(state => state.user)
  
  const [formData,setFormData] = useState({
    email : "",
    password : ""
  })

  const handelChange = (e)=>{
    setFormData({...formData,[e.target.name] : e.target.value})
  }

  const handleSubmit = (e)=>{
    e.preventDefault();
    dispatch(loginUser(formData))
  }

  return(
    <>
      <form onSubmit={handleSubmit}>

      <input 
        type="text" 
        name="email"
        placeholder="Email"
        onChange={handelChange}
      />

      <input 
        type="password"
        name="password"
        placeholder="Password"
        onChange={handelChange}
        />

        <button type="submit" >{loading ? "Loging in..." : "Login"}</button>
        {error && <p style={{color : "red"}}>{error}</p>}
      </form>
    </>
  )
}

export default Login