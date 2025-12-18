import jwt from 'jsonwebtoken'

export const adminProtect = async(req,res,next)=>{

  let token;
  if(req.headers.authorization&&req.headers.authorization.startsWith("Bearer")){
    try {
      token = req.headers.authorization.split(' ')[1]

      const decode = jwt.verify(token,process.env.JWT_SECRET)
      if(decode.role !== 'admin'){
        return res.status(403).json({message : "Admin Acces Denied"})
      }

      next();
    } catch (error) {
      console.error("Admin auth Error : ",error.message)
      return res.status(401).json({
        message : "Invalid Admin Token",
        error : error.message
      })
    }
  }else{
    return res.status(403).json({
      message : "No Token Provided"
    })
  }
}