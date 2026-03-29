const express = require('express')
require('dotenv').config()
const app = express()
const PORT = 5674
const userRouter = require('./router/userRouter')

require('./database/database')

app.use(express.json())
app.use(userRouter)

app.listen(PORT, ()=>{
    console.log('server is listening to port', PORT)
})