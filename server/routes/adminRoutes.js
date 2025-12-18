import express from 'express'
import { 
  adminLogin,
  createUser,
  deleteUser,
  getAllUsers, 
  updateUser } from '../controllers/adminController.js'
import {adminProtect} from '../middleware/adminMiddleware.js'

const router = express.Router()

router.post('/login',adminLogin)

router.get('/users',adminProtect,getAllUsers)
router.post('/users',adminProtect,createUser)
router.put('/users/:id',adminProtect,updateUser)
router.delete('/users/:id',adminProtect,deleteUser)


export default router