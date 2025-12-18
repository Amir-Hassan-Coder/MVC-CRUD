import express from 'express'
import userRoutes from './routes/userRoutes.js'
import connectDB from './config/db.js';
const app = express()
const port = 9119
app.use(express.json());

app.use('/api/users', userRoutes)

connectDB()
app.listen(port,()=>{
    console.log("Our server is running on this port " , port);
    
})