import  mongoose, { model, Schema } from "mongoose";

const noteSchema = new Schema({
 title:{
    type:String,
    required:true,
    validate:{
        validator:function(title){
            return title !== title.toUpperCase()
        },
        message:"Tittle cannot be UpperCase"
    }
 },
 content:{
    type:String,
    required:true
 },
 userId:{
    type:mongoose.Types.ObjectId,
    ref:"user",
    required:true
 }
},
{
    timestamps:true
})

export const noteModel = model ("note",noteSchema)