import express from 'express'
import authRouter from './authRouter.js'
import userRouter from './userRouter.js'

const indexRouter = express.Router()

indexRouter.use('/auth', authRouter)
indexRouter.use('/users', userRouter)

export default indexRouter