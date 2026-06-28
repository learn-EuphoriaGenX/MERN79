let mongoose = require("mongoose")

async function dbconnect() {
    try {
        await mongoose.connect(process.env.DB_URL)
        console.log("Database connected")
    } catch (error) {
        console.log(error)
    }
}

module.exports = dbconnect