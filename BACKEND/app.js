    const connectDB = require("./config/db")
    connectDB()

        const dotenv = require('dotenv')
    dotenv.config()

    const express = require('express')
    const app = express()

    app.use(express.json({ limit : '50mb' }))

    const cors = require('cors')
    app.use(cors())

    const productRouter = require("./routers/productRouter");
    app.use('/product',productRouter)

    const userRouter = require("./routers/userRouter")
    app.use('/user',userRouter)



    app.listen(process.env.PORT,() => {
        console.log('server Running Successfully... http://localhost:5000')
    })
