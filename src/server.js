import express from 'express';
import dotenv from 'dotenv';
import connectDB from './config/connectDB.js';
import cors from 'cors'
dotenv.config()

const app = express()

const port = process.env.PORT || 5000

// middlerwares
app.use(express.json())
app.use(
  cors({
    origin: process.env.CORS_ORIGIN,
    credentials: true
  })
);

// routes
import {router as healthcheckRouter} from './routes/healthcheck.route.js'

app.use('/api/v1', healthcheckRouter)


// server
const startServer = async function(){
    try {
        await connectDB()
        app.listen(port, ()=> {
            console.log(`Server listening on port http://localhost:${port}`);
        })
    } catch (error) {
        console.log(`Error in starting server : `, error.message);
    }
}

startServer()