import userModel from "../models/user.js"

const userController = {
    async getAll(req, res) {
        try {
            let users = await userModel.find()
            res.status(200).json({ users })
        } catch (error) {
            res.status(400).json({error})
        }
    },
    async getUserById(req, res) {
        try {
            let userId = req.params.id
            let user = await userModel.findById(userId)
            res.status(200).json({ user })
        } catch (error) {
            res.status(400).json({error})
        }
    },
    async deleteOne(req, res) {
        try {
            let userId = req.params.id
            let validUser = await userModel.findById(userId)
            if (!validUser) throw new Error('Invalid User Id')
            await userModel.deleteOne({ _id: userId })
            res.status(202).json('User deleted successfully')
        } catch (error) {
            res.status(400).json({error})
        }
    },
    async updateOne(req, res) {
        try {
            let data = req.body
            if (req.body.password) throw new Error('Password changes must be made through the dedicated change-password route')
            let userId = req.params.id
            let updatedUser = await userModel.findOneAndUpdate({_id:userId}, data, {new:true})
            res.status(202).json({updatedUser})
        } catch (error) {
            res.status(400).json({error})
        }
    }
}
export default userController