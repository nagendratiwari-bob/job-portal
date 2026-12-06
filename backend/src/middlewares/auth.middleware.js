const jwt = require('jsonwebtoken');


async function adminOnly(req, res, next){

    const token = req.cookies.token;

    if(!token){
       return res.status(401).json({message:"please login"})
    }

 try{

    const decoded = jwt.verify(token, process.env.JWT_SECRET)

    if(decoded.role !== "admin"){
       return res.status(403).json({message:"access denied"})
    }
    
    req.user = decoded;

    next()
}
catch(err){
    res.status(401).json({message:"unauthorized"})
}

}

async function authUser(req,res,next){
    const token = req.cookies.token;

    if(!token){
       return res.status(401).json({message:"Unauthorized"})
    }

try{

    const decoded= jwt.verify(token, process.env.JWT_SECRET)

    if(decoded.role !== "user"){
        return res.status(403).json({message: "You dont have access"})
    }

    req.user = decoded

    next()

}catch(err){
    console.log(err);
    return res.status(401).json({message:"unauthorized"})
  }
}


  module.exports ={ adminOnly, authUser}