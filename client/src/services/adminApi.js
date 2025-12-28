import axios from "axios";
import { data } from "react-router-dom";


export const API = axios.create({
  baseURL : 'http://localhost:5000/api/admin'
})

export const adminLoginAPI = (data) => {
  return API.post('/login',data)
}

export const getAllUsersAPI = (token) =>{
  return API.get('/users',{
    headers :{
      Authorization : `Bearer ${token}`
    }
  })
}

export const createUserAPI = (data,token) => {
  return API.post('/users',data,{
    headers : {
      Authorization :`Bearer ${token}`
    }
  })
}

export const updatedUserAPI = (id,data,token) =>{
  return API.put(`/users/${id}`,data,{
    headers :{
      Authorization : `Bearer ${token}`
    }
  })
}

export const deletedUserAPI = (id,token) =>{
  return API.delete(`/users/${id}`,{
    headers : {
      Authorization : `Bearer ${token}`
    }
  })
}