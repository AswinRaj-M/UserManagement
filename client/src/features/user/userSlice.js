import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { registerUserAPI,loginUserAPI,updateProfileApi } from "../../services/userApi.js";
import { data } from "react-router-dom";



const userFromStorage = localStorage.getItem("userInfo")
 ? JSON.parse(localStorage.getItem("userInfo"))
 : null;

export const registerUser = createAsyncThunk(
  "user/register",
  async (data, thunkAPI) => {
    try {
      const response = await registerUserAPI(data);
      return response.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || "Registration failed"
      );
    }
  }
)


export const loginUser = createAsyncThunk(
  "user/login",
  async (data,thunkAPI) =>{
    try {
      const response = await loginUserAPI(data)
      console.log('response:',response.data)
      return response.data
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || "Login failed"
      )
    }
  }
)

export const updateProfile = createAsyncThunk(
  'user/updateProfile',
  async (formData, thunkAPI) => {
    try {
      const token = thunkAPI.getState().user.userInfo.token
      const response = await updateProfileApi(formData, token)
      return response.data
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || "update failed"
      )
    }
  }
)



const userSlice = createSlice({
  name : "user",
  initialState : {
    userInfo : userFromStorage,
    loading : false,
    error : null,
    success: false
  },
  reducers : {
    logoutUser : (state) =>{
      state.userInfo = null
    },
  },
  extraReducers : (builder) =>{
    builder
    //register
    .addCase(registerUser.pending, (state) =>{
      state.loading = true
    })

    .addCase(registerUser.fulfilled,(state) =>{
      state.loading = false 
      state.success = true
      state.error = null
    })

    .addCase(registerUser.rejected,(state,action)=>{
      state.loading = false
      state.error = action.payload
    })



    //login
    .addCase(loginUser.pending,(state)=>{
      state.loading = true
    })

    .addCase(loginUser.fulfilled,(state,action)=>{
      state.loading = false
      state.userInfo = action.payload

      localStorage.setItem(
        "userInfo",
        JSON.stringify(action.payload)
      )
    })

    .addCase(loginUser.rejected, (state,action)=>{
      state.loading = false
      state.error = action.payload
    })

    .addCase(updateProfile.pending,(state,action)=>{
      state.loading = true
    })

    .addCase(updateProfile.fulfilled,(state,action)=>{
      state.loading = false
      state.userInfo = action.payload
      localStorage.setItem('userInfo',JSON.stringify(action.payload))
    })
  }
})


export const {logoutUser } = userSlice.actions
export default userSlice.reducer