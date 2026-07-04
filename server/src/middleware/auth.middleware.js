
let jwt = require('jsonwebtoken')

let authMiddleware = (req, res, next) => {
    try {
        let token = req.headers.authorization
        if (!token) {
            return res.json({ message: "Token Not Found", status: 401 })
        }
        let user_data = jwt.verify(token, process.env.JWT_SECRET)

        if (!user_data) {
            return res.json({ message: "Token Not Valid", status: 401 })
        }

        req.user = user_data
        next()

    } catch (error) {
        return res.json({ message: "Internal Server Error: [auth.middleware]", status: 500 })
    }
}

module.exports = authMiddleware
