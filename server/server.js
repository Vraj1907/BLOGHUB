import express from 'express'
import 'dotenv/config'
import cors from 'cors'
import connectDB from './configs/db.js';
import  adminRouter  from './routes/adminRoutes.js';
import blogRouter from './routes/blogRoutes.js';

await connectDB();

const app = express();

// middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));  

// routes
app.get('/',(req,res)=>{
    res.send("App is working ");
})

app.use("/api/admin",adminRouter)
app.use("/api/blog",blogRouter)

const PORT = process.env.PORT || 3000;


app.listen(PORT,()=>{
    console.log("Server is running on port", PORT)
})

export default app;