import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
import { adminLoginAPI, createUserAPI, deletedUserAPI, getAllUsersAPI, updatedUserAPI } from "../../services/adminApi"
import { data } from "react-router-dom"




const adminInfoFromStorage = localStorage.getItem("adminInfo")
 ? JSON.parse(localStorage.getItem('adminInfo'))
 : null
const initialState = {
  adminInfo : adminInfoFromStorage,
  users : [],
  loading : false,
  error : null
}


export const adminLogin = createAsyncThunk(
  "admin/login",
  async (data, thunkAPI) => {
    try {
    const  response = await adminLoginAPI(data)
    localStorage.setItem('adminInfo', JSON.stringify(response.data))
    return response.data
    } catch (error) {
     return thunkAPI.rejectWithValue(
        error.response?.data?.message || "Admin Login Failed"
      )
    }

  }
)

export const createUser = createAsyncThunk(
  "admin/createUser",
  async ({data},thunkAPI) =>{
    try {
      const token = thunkAPI.getState().admin.adminInfo.token
      const response = await createUserAPI(data,token)
      return response.data
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || "Create User Failed")
    }
  }
)

export const fetchUsers =  createAsyncThunk(
  "admin/fetchUser",
  async(__, thunkAPI) => {
    try {
      const token = thunkAPI.getState().admin.adminInfo.token
      const response = await getAllUsersAPI(token)
      return response.data
    } catch (error) {
      return thunkAPI.rejectWithValue("Failed To Fectch Users")
    } 
  }
)

export const updateUser = createAsyncThunk(
  "admin/updateUser",
  async ({id,data},thunkAPI)=>{
    try {
      const token = thunkAPI.getState().admin.adminInfo.token
      const response = await updatedUserAPI(id,data,token)
      return response.data
    } catch (error) {
      return thunkAPI.rejectWithValue("User edit Failed")      
    }
  }
)

export const deleteUser = createAsyncThunk(
  "admin/deleteUser",
  async (id,thunkAPI) =>{
    try {
      const token = thunkAPI.getState().admin.adminInfo.token
      await deletedUserAPI(id,token)
      return id
    } catch (error) {
      return thunkAPI.rejectWithValue("Delete user Failed")
    }
  }
)

const adminSlice = createSlice({
  name : "admin",
  initialState,

  reducers : {
    adminLogout : (state) =>{
      state.adminInfo = null
      state.users = []
      localStorage.removeItem("adminInfo")
     },
  },

  extraReducers : (builder) =>{
    builder 
      .addCase(adminLogin.pending, (state)=>{
        state.loading = true
      })

      .addCase(adminLogin.fulfilled,(state,action) =>{
        state.loading = false
        state.adminInfo = action.payload
      })
      
      .addCase(adminLogin.rejected,(state,action) =>{
        state.loading = false
        state.error = action.payload
      })


      .addCase(fetchUsers.pending,(state)=>{
        state.loading = true
      })

      .addCase(fetchUsers.fulfilled,(state,action)=>{
        state.loading = false
        state.users = action.payload
      })

      .addCase(fetchUsers.rejected,(state,action)=>{
        state.loading = false
        state.error = action.payload
      })

      .addCase(updateUser.pending,(state)=>{
        state.loading = true
      })

      .addCase(updateUser.fulfilled,(state,action)=>{
        state.loading = false
        state.users = state.users.map(user=>
          user._id === action.payload._id ? action.payload : user
        )
      })

      .addCase(updateUser.rejected,(state,action)=>{
        state.loading = false
        state.error = action.error.message
      })


      .addCase(deleteUser.pending,(state) =>{
        state.loading = true
      })

      .addCase(deleteUser.fulfilled,(state,action)=>{
        state.loading = false
        state.users = state.users.filter(user => user._id !== action.payload)
      })

      .addCase(deleteUser.rejected,(state,action)=>{
        state.loading = false
        state.error = action.error.message
      })

      .addCase(createUser.pending,(state)=>{
        state.loading = true
      })

      .addCase(createUser.fulfilled,(state,action)=>{
        state.loading = false
        state.users.push(action.payload)

      })

      .addCase(createUser.rejected,(state,action)=>{
        state.loading = false
        state.error = action.payload
      })
  },
})

export const {adminLogout} = adminSlice.actions

export default adminSlice.reducer