import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { registerUserAPI,loginUserAPI } from "../../services/userApi.js";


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
      return response.data
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || "Login failed"
      )
    }
  }
)


const userSlice = createSlice({
  name : "user",
  initialState : {
    userInfo : null,
    loading : false,
    error : null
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

    .addCase(registerUser.fulfilled,(state,action) =>{
      state.loading = false 
      state.userInfo = action.payload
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
    })

    .addCase(loginUser.rejected, (state,action)=>{
      state.loading = false
      state.error = action.payload
    })
  }
})

export const {logoutUser } = userSlice.actions
export default userSlice.reducer