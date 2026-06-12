import mongoose from "mongoose";
export const connectDB = async ()=>{
  await  mongoose.connect('mongodb://localhost:27017/mongooseAssignment')
  .then(()=>{
    console.log("DB connected successfuly");
  }).catch((err)=>{
    console.log("DB connection failed",err);
  })
}