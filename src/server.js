import express from 'express'
import cors from 'cors'
import morgan from 'morgan'
import notFound from './error/notFound.js'
import { error } from './error/error.js'
import authRouter from './routes/authRoute.js'


const PORT =  8787
const app = express()

app.use(cors())
app.use(morgan("dev"))

app.use(express.json())

app.use('/api', authRouter)
app.use(notFound)
app.use(error)

app.listen(PORT , () => {
  console.log(`Server running at http://localhost:${PORT}`)
})