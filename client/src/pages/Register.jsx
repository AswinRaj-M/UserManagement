import { useEffect, useState } from "react";
import { registerUser } from "../features/user/userSlice.js";
import {useDispatch, useSelector} from 'react-redux'
import { useNavigate } from "react-router-dom";

const Register = ()=>{
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const {loading, error , success } = useSelector(state => state.user) 
 
  const [formData,setFormData] = useState({
    name : "",
    email : "",
    password : ""
  })

  const handelChange = (e)=>{
    setFormData({...formData, [e.target.name] : e.target.value})
  }

  useEffect(()=>{
    if(success){
      navigate('/login')
    }
  },[success])

  
  const handleSubmit = (e)=>{
    e.preventDefault();
    dispatch(registerUser(formData))
  }

  return (
    <>
    <form onSubmit={handleSubmit}>
      <h2>Register</h2>

      <input 
        type="text"
        name="name"
        placeholder="Name"
        onChange={handelChange}
       />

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

      <button type="submit"> {loading ? "Registering..." : "Register"}</button>

      {error && <p style={{color : "red"}}>{error}</p>}
    </form>   
    </>
  )
}

export default Register