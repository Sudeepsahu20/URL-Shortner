import 'dotenv/config';

import express from 'express';
const app=express()
import userRouter from './routes/user.route.js'
import {authenticationMiddleware} from './middlewares/auth.middleware.js'
import router from './routes/url.route.js';
const PORT=8080;

app.use(express.json());
app.use(authenticationMiddleware);

app.use('/user',userRouter);
app.use(router);


app.listen(PORT,()=>{
    console.log(`Server is running on port${PORT} `)
})