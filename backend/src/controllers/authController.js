import bcrypt from "bcryptjs"
import User from '../models/userSchema.js'
import jwt from 'jsonwebtoken'
import { generateAccessToken, generateRefreshToken } from "../utils/tokenServices.js"
const register = async (req, res) => {
    try {
    const { name, email, password, role } = req.body
        const hashedPassword = await bcrypt.hash(password, 10)
        const user = await User.findOne({ email })
        if (user) {
            return res.json({message:"user already exist"})
        }
    const userDetails = await User.create({
        name,
        email,
        password: hashedPassword,
        role
    })
        res.json({message:"user registered successfully",userDetails})
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
 
}

const login = async(req,res)=> {
    try {
        const { email, password } = req.body
        console.log("email ",email)

        const userDetails = await User.findOne({ email })
        console.log("user details",userDetails)         
        if (!userDetails) {
            return res.json({ message: "User not found" }); 
        }
        const isMatch = await bcrypt.compare(password, userDetails.password)
        if (!isMatch) {
            return res.json({message:"Invalid credentials"})
        }

        const accessToken = generateAccessToken(res,userDetails)
        generateRefreshToken(res,userDetails)

        

    res.json({ token:accessToken, role: userDetails.role ,message:"user logged in successfully", name: userDetails.name , email: userDetails.email});

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}

const logout = (req, res) => {
     console.log("logout")
  res.clearCookie("accessToken");
  res.clearCookie("refreshToken");

  res.json({ message: "Logged out successfully" });
};

export {
    register,
    login,
    logout
}