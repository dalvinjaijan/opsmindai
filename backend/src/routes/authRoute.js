import express from 'express'
import {register,login, logout} from '../controllers/authController.js'
import { refreshAccessToken } from '../utils/refreshAccessToken.js'

const router = express.Router()

router.post('/register', register)
router.post('/login', login)
router.post('/logout', logout)
router.post("/refresh-token", refreshAccessToken);

export default router
