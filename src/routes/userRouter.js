import express from 'express'
import userController from '../controllers/userController.js'
const userRouter= express.Router()
userRouter.get('/', userController.getAll)
userRouter.get('/:id', userController.getUserById)
userRouter.delete('/:id', userController.deleteOne)
userRouter.put('/:id', userController.updateOne)

export default userRouter