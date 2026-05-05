import bcrypt from "bcryptjs"
import User from '../models/userSchema.js'
import jwt from 'jsonwebtoken'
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

          const token = jwt.sign(
      { id: userDetails._id, role: userDetails.role, name: userDetails.name },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
        );
        console.log("token",token)

    res.json({ token, role: userDetails.role ,message:"user logged in successfully", name: userDetails.name});

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}

export {
    register,
    login
}