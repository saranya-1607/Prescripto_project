import express from 'express'
import { addDoctor } from '../controllers/adminController'
import upload from '../middlewares/multer'

const adminRouter = express.Router()

adminRouter.post('/add-Doctor',upload.single('image'),addDoctor)

export default adminRouter