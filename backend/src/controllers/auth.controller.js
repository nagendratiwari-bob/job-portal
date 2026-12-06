const userModel = require('../models/user.model');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs')


async function registerUser (req, res){
    
    const {username, email, password, role="user"} = req.body;
    const isAreadyExist = await userModel.findOne({
        $or:[
            {username},
            {email}
        ]
    })

    if(isAreadyExist){
        return res.status(409).json({
            message: "User Already Exist"
        })

    }
    
    const hash = await bcrypt.hash(password, 10)


    const user = await userModel.create({
        username,
        email,
        password: hash,
        role,
    })

    const token = jwt.sign({
        id: user._id,
        role:  user.role,
    }, process.env.JWT_SECRET)

     const isProd = process.env.NODE_ENV === "production";

    res.cookie("token", token,{
        httpOnly: true,
        sameSite: isProd ? "none" : "lax",
        secure: isProd,
        maxAge: 7 * 24 * 60 * 60 * 1000,
    })

    res.status(201).json({
        message: "User Created Successfully",
        user:{
            id: user._id,
            username: user.username,
            email: user.email,
            role: user.role,
        }
    })


}



async function loginUser (req, res){

    const {username, email, password} = req.body;

    const user = await userModel.findOne({
        $or:[
            {username},
            {email}
        ]
    })

    if(!user){
         return res.status(401).json({
            message:"Invalid Credential"
        })
    }

    const isValidPassword = await bcrypt.compare(password, user.password)

    if(!isValidPassword){
         return res.status(401).json({
            message:"Invalid Credential"
        })
    }

    const token = jwt.sign({
        id: user._id,
        role: user.role
    }, process.env.JWT_SECRET)

    const isProd = process.env.NODE_ENV === "production";

    res.cookie("token", token,{
        httpOnly: true,
        sameSite: isProd ? "none" : "lax",
        secure: isProd,
        maxAge: 7 * 24 * 60 * 60 * 1000,
    })

    res.status(200).json({
        message:"user logged in successfully user",
        user:{
            id: user._id,
            email: user.email,
            username: user.username,
            role: user.role
        }
    })

}


     module.exports ={ registerUser, loginUser}