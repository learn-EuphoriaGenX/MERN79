let express = require('express')
let app = express()
const dbconnect = require('./src/config/db.config')

app.get('/hello', (req, res) => {
    res.send({
        message: "Hello from the server200",
        status: 200
    })
})

app.get('/', (req, res) => {
    res.send({
        message: "Welcome to the server",
        status: 200
    })
})





dbconnect().then(() => {
    app.listen(process.env.PORT, () => {
        console.log("Server is running on port " + process.env.PORT)
    })
})