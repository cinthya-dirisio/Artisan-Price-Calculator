import { hashSync } from "bcrypt"
const authServices = {
    hashPassword(password) {
        const saltRounds = 10
        const hashedPassword = hashSync(password, saltRounds)
        return hashedPassword
    },
    comparePaswords(oldPass, savedPass){
        let isMatch = compareSync(oldPass, savedPass)
        if (!isMatch) throw new Error('Invalid current password')
    }
}
export default authServices