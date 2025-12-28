import React from 'react'
import { useSelector } from 'react-redux'
import { Navigate, Outlet } from 'react-router-dom'

export function  PublicRoutes(){
  const {userInfo} = useSelector(state => state.user)

  return userInfo ? <Navigate to="/home" replace/> : <Outlet/>
}

export function UserProtectedRoutes() {
  const {userInfo} = useSelector(state => state.user)

  return userInfo ? <Outlet/> : <Navigate to="/login" replace/>
}

export function AdminProtectedRoutes(){
  const {adminInfo} = useSelector(state => state.admin)

  return adminInfo ? <Outlet/> : <Navigate to="/admin/login" replace/>
}
