let express = require('express')
let app = express()
const dbconnect = require('./src/config/db.config')
let cors = require('cors')

app.use(cors({
    origin: "*",
}))

app.use(express.json())
app.use(express.urlencoded({ extended: true }))


app.get('/health', (req, res) => {
    return res.json({ message: "OK", status: 200, timestamp: new Date() })
})


app.use('/api/user', require('./src/routes/user.routes'))
app.use('/api/post', require('./src/routes/post.routes'))
app.use('/api/comment', require('./src/routes/comment.routes'))
app.use('/api/like', require('./src/routes/like.routes'))



dbconnect().then(() => {
    app.listen(process.env.PORT, () => {
        console.log("Server is running on port " + process.env.PORT)
    })
})