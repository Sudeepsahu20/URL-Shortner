import express from 'express';
const app=express()
import userRouter from './routes/user.route.js'


const PORT=8080;

app.use(express.json());


app.use('/user',userRouter);

app.listen(PORT,()=>{
    console.log(`Server is running on port${PORT} `)
})