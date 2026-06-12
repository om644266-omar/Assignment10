import  { model, Schema } from "mongoose";

const userSchema = new Schema({
    name:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true,
        unique:true 
    },
    password:{
        type:String,
        required:true
    },
    age:{
     type:Number,
        min:18,
        max:60
    }
 }, 
 {
    timestamps:true
 }
);

export const userModel = model ("user",userSchema)