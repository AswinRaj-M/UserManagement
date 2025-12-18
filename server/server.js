import express from "express"
import dotenv from "dotenv"
import cors from "cors"
import connectDB from "./config/db.js";
import userRoutes from './routes/userRoutes.js'
import adminRoutes from './routes/adminRoutes.js'
dotenv.config();

connectDB();


const app = express()

app.use(cors())
app.use(express.json())

app.use('/api/users',userRoutes)
app.use('/api/admin',adminRoutes)



app.get('/',(req,res)=>{
  res.json({message : "API is working fuck you"})
})

const PORT = process.env.PORT || 5000


app.listen(PORT,()=> console.log(`server running on PORT ${PORT}`))

