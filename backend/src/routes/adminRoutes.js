import express from 'express'
import { upload } from '../config/multer.js'
import { protect } from '../middleware/authMiddleware.js'
import { authorize } from '../middleware/roleMiddleware.js'
import { uploadAndProcessPDF } from '../controllers/adminContoller.js'

const router = express.Router()

router.post('/uploadPdf', protect,authorize('admin'),upload.single('file'),uploadAndProcessPDF)

export default router