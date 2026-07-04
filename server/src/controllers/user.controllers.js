let UserModel = require('../models/User.model')
let bcrypt = require('bcryptjs')
let jwt = require('jsonwebtoken')

module.exports.register = async (req, res) => {
    try {
        let { name, email, mobile, password } = req.body
        if (!name || !email || !mobile || !password) {
            return res.json({ message: "All Fields Are Required", status: 400 })
        } else {
            let isExists = await UserModel.findOne({ email })
            if (isExists) {
                return res.json({ message: "User Already Exists", status: 400 })
            } else {
                let hassedPassword = await bcrypt.hash(password, 10)
                await UserModel.create({
                    name,
                    email,
                    mobile,
                    password: hassedPassword
                })
                return res.json({ message: "User Registration Successful!", status: 200 })
            }
        }
    } catch (error) {
        return res.json({ message: "Internal Server Error: [register]", status: 500 })
    }
}

module.exports.login = async (req, res) => {
    try {
        let { email, password } = req.body
        if (!email || !password) {
            return res.json({ message: "All Fields Are Required", status: 400 })
        } else {
            let user = await UserModel.findOne({ email })
            if (!user) {
                return res.json({ message: "User Not Registered", status: 400 })
            }

            let isPasswordMatch = await bcrypt.compare(password, user.password)
            if (!isPasswordMatch) {
                return res.json({ message: "Invalid Credential", status: 400 })
            }

            let payload = {
                id: user._id,
                name: user.name,
                email: user.email
            }

            let token = jwt.sign(payload, process.env.JWT_SECRET, {
                expiresIn: "2d"
            })

            return res.json({ message: "Login Successful!", status: 200, token, user })
        }
    } catch (error) {
        return res.json({ message: "Internal Server Error: [login]", status: 500 })
    }
}
module.exports.getProfile = async (req, res) => {
    let id = req.user.id
    try {
        let user = await UserModel.findById(id)
        if (!user) {
            return res.json({ message: "User Not Found", status: 404 })
        }
        return res.json({ message: "Profile Data", status: 200, user })
    } catch (error) {
        return res.json({ message: "Internal Server Error: [getProfile]", status: 500 })
    }
}
module.exports.updateProfile = async (req, res) => {
    let id = req.user.id
    try {
        let user = await UserModel.findByIdAndUpdate(id, req.body, { new: true })

        if (!user) {
            return res.json({ message: "User Not Found", status: 404 })
        }
        return res.json({ message: "Profile Updated Successfully", status: 200, user })
    } catch (error) {
        return res.json({ message: "Internal Server Error: [updateProfile]", status: 500 })
    }
}
module.exports.deleteProfile = async (req, res) => {
    let id = req.user.id
    try {
        let user = await UserModel.findByIdAndDelete(id)
        if (!user) {
            return res.json({ message: "User Not Found", status: 404 })
        }
        return res.json({ message: "Profile Deleted Successfully", status: 200, user })
    } catch (error) {
        return res.json({ message: "Internal Server Error: [deleteProfile]", status: 500 })
    }
}
