import { Schema, model } from "mongoose";
const userSchema = Schema({
    username: String,
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true, unique: true },
    invoice: [{ type: Schema.Types.ObjectId, ref: 'Invoice' }],
    role: { type: String, enum: ['admin', 'user'], default: 'user' },
    logged: { type: Boolean, default: false },
    photo: { type: String, default:'https://www.pngkey.com/maxpic/u2w7r5r5a9q8y3i1'}
})
const userModel = model('User', userSchema)
export default userModel