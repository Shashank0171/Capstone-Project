import exp from 'express'
import { connect } from 'mongoose'
import { config } from 'dotenv'

import { userRoute } from './APIs/UserAPI.js'
import {adminRoute} from './APIs/AdminAPI.js'
import {authorRoute} from './APIs/AuthorAPI.js'
import { commonRouter } from './APIs/commonAPI.js'
import cookieParser from 'cookie-parser'

config()

const app = exp()
// body parser
app.use(exp.json())
app.use(cookieParser())

// connect APIs
app.use('/user-api', userRoute)
app.use('/admin-api', adminRoute)
app.use('/author-api', authorRoute)
app.use('/common-api',commonRouter)

// DB connection
const connectDB = async () => {
  try {
    await connect(process.env.DB_URL)
    console.log("DB Connection Successful")

    app.listen(process.env.PORT, () =>
      console.log("Server Started.......")
    )
  } catch (err) {
    console.log("Err occurred", err)
  }
}

connectDB()

//dealing with invlid path
app.use((req,res,next)=>{
  res.json({message: req.url +"Invalid path"})
})


// error handling middleware (ALWAYS LAST)
app.use((err, req, res, next) => {
  console.error(err)
  res.status(500).json({
    message: 'Error Occurred',
    reason: err.message
  })
})