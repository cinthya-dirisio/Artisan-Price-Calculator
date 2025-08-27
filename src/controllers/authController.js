import userModel from "../models/user.js"
import { hashSync, compareSync } from 'bcrypt'
import authServices from "../services/authServices.js"
const authController = {
    async register(req, res) {
        try {
            let data = req.body
            let email = data.email
            const emailExists = await userModel.findOne({ email })
            if (emailExists) throw new Error('Email already registered')
            data.password = await authServices.hashPassword(data.password)
            let user = await userModel.create(data)
            res.status(201).json({ user })            
        } catch (error) {
            res.status(400).json({error})
        }
    },
    async login(req, res) {
        try {
            let { email, password } = req.body
            let user = await userModel.findOne({ email })
            if (!user) throw new Error('Invalid email or password')
            let isMatch = compareSync(password, user.password)
            if (!isMatch) throw new Error('Invalid email or password')
            user.logged = true
            await user.save()
            res.status(200).json({ user })            
        } catch (error) {
            res.status(400).json({error})
        }
    },
    async changePassword(req, res) {
        try {
            let { oldPass, newPass } = req.body
            let userId = req.params.id
            let user = await userModel.findOne({_id:userId}).select('+password')
            let isMatch = compareSync(oldPass, user.password)
            if (!isMatch) throw new Error('Invalid current password')
            if (newPass == oldPass) throw new Error('Choose a different password than the one you are using')
            const saltRounds = 10
            const hashedPassword = hashSync(newPass, saltRounds)
            user.password = hashedPassword
            await user.save()
            res.status(200).json({user})            
        } catch (error) {
            res.status(400).json({error})
        }
    }
}
export default authController