import User from '../models/userModel.js'
import bcrypt from "bcryptjs"
import jwt from "jsonwebtoken"


const generateToken = (id,role = "user") =>{
  return jwt.sign(
    {id,role},
    process.env.JWT_SECRET,
    {expiresIn : "30d"}
  );
};


const invalidPassword = (password) =>{
  const regex = /^(?=.*[0-9])(?=.*[!@#$%^&*])[A-Za-z0-9!@#$%^&*]{8,}$/;
  return regex.test(password)
}

const invalidEmail = (email)=>{
  const regex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.(com|in|org|net|edu|gov)$/
  return regex.test(email)

}

export const registerUser = async(req,res) =>{


  try {
    const {name ,email,password} = req.body

    if(!name ||!email || !password ){
      return res.status(400).json({message : "all fields are required"})
    }

    if(!invalidEmail(email)){
      return res.status(400).json({
        message : "Enter An Proper Email Structure"
      })
    }
    
    if(!invalidPassword(password)){
      return res.status(400).json({
        message : "Password must be at least 8 characters long and include a number and a special character",
      })
    }

    const emailLower = email.toLowerCase()
    const existUser = await User.findOne({email : emailLower})
    if(existUser){
      return res.status(400).json({message : "The user is already exists"})
    }

    const hashedPassword  = await bcrypt.hash(password,10)
    const user = await User.create({
      name,
      email : emailLower,
      password : hashedPassword
    })

    res.status(201).json({
      _id : user._id,
      name : user.name,
      email : user.email,
      token : generateToken(user._id)
    })
  } catch (error) {
    console.error("error from the user register : ",error.message)
    res.status(500).json({
      message : "Server Error",
      error : error.message
    })
  }
}



export const loginUser= async(req,res) =>{
  try {
    const {email,password} = req.body

    const user = await User.findOne({email});
    if(!user) return res.status(400).json({message : "User is not Exists"})

    const isMatch = await bcrypt.compare(password,user.password);
    if(!isMatch) return res.status(400).json({message : "Password is wrong"});

    res.status(201).json({
      _id : user._id,
      name :user.name,
      email :user.email,
      profileImage:user.profileImage,
      token : generateToken(user._id),
    });

  } catch (error) {
    res.status(500).json({
      message : "Server Error",
      error : error.message
    })
  }
}



export const updateProfile =async(req,res)=>{
    try {
      const user  = await User.findById(req.user._id)
      if(!user) return res.status(404).json({message : "User is not found"})

      user.name = req.body.name || user.name
      user.email = req.body.email || user.email
      if(req.body.password){
        user.password = await bcrypt.hash(req.body.password,10)
      }
      
      if(req.file && req.file.path){
        user.profileImage = req.file.path
      }
    

      const updateUser = await user.save()

      res.status(200).json({
        _id : updateUser._id,
        name : updateUser.name,
        email : updateUser.email,
        password : updateUser.password,
        profileImage : updateUser.profileImage,
        token : generateToken(updateUser._id)
      })
    } catch (error) {
      console.error("Error is from the updateProfile",error.message)
      res.status(500).json({
        message : "Server Error",
        error: error.message
      })
    }
}
