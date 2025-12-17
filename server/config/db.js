import mongoose  from "mongoose";

const connectDB =  async()=>{
  try {
    const conect = await mongoose.connect(process.env.MONGO_URI);
    console.log(`MongoDb is Connected ${process.env.MONGO_URI} `)
  } catch (error) {
    console.log("Error From Connecting MongoDB",error.message)
    process.exit(1)
  }
}


export default connectDB