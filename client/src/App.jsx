import {BrowserRouter , Routes ,Route} from 'react-router-dom'
import Login from './pages/Login.jsx'
import Register from './pages/Register.jsx'
import Home from './pages/Home.jsx'
import {AdminProtectedRoutes, PublicRoutes, UserProtectedRoutes} from './components/ProtectedRoutes.jsx'
import Profile from './pages/Profile.jsx'
import AdminLogin from './pages/admin/AdminLogin.jsx'
import AdminDashBoard from './pages/admin/AdminDashBoard.jsx'
import AdminEditUser from './pages/admin/AdminEditUser.jsx'
import AdminCreateUser from './pages/admin/AdminCreateUser.jsx'



function App(){
  return (
    <BrowserRouter>
      <Routes>  
        <Route element={<PublicRoutes/>}>
          <Route path='/' element={<Login/>}/>
        <Route path='/register' element={<Register/>}/>
        <Route path='/login' element={<Login/>}/>
        </Route>
      

        <Route element={<UserProtectedRoutes/>}>
        <Route path='/home' element={<Home/>}/>
        <Route path='/profile' element={<Profile/>}/>
        </Route>

        <Route path='/admin/login' element={<AdminLogin/>}/>

        <Route element={<AdminProtectedRoutes/>}>
        <Route path='admin/create-user' element={<AdminCreateUser/>}/>
        <Route path='/admin/edit-user/:id' element={<AdminEditUser/>}/>
        <Route path='/admin/dashboard' element={<AdminDashBoard/>}/>
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App