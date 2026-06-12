import express from 'express'
import userRouter from './modules/user/user.controller.js'
import noteRouter from './modules/note/note.controller.js'
import { connectDB } from './db/connection.js'

export const bootstrab =async ()=>{
const app = express() 
app.use(express.json())
 await connectDB()
 app.use('/signUp',userRouter)
 app.use('/login',userRouter)
 app.use('/updateUser',userRouter)
 app.use('/deleteUser',userRouter)
 app.use('/getUser',userRouter)
 app.use('/createNote',noteRouter)
app.use('/notes', noteRouter)
app.use('/notes', noteRouter)
app.use('/notes', noteRouter)
app.use('/notes', noteRouter)
app.use('/notes', noteRouter);
app.use('/notes', noteRouter);
app.use('/notes', noteRouter);
app.use('/aggregate', noteRouter);
 app.use('/notes', noteRouter);
 app.listen(3000,()=>{
     console.log("servr runing in port 3000");
    })
}
