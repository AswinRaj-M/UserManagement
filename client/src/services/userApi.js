import axios from 'axios'

const API = axios.create({
  baseURL : "http://localhost:5000/api/users",
})

export const registerUserAPI = (data)=>{
  return API.post('/register',data);
}

export const loginUserAPI = (data)=>{
 return API.post('/login',data)
}

export const updateProfileApi = (data,token)=>{
  return API.put('/profile',data,{
    headers : {
      Authorization : `Bearer ${token}`
    }
  })
}

