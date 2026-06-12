import { userModel } from "../../db/models/user.model.js";

export const signUp = async (req,res)=>{
  const {name , email ,password,age } = req.body
  const UserExist = await userModel.findOne({email})
  if(UserExist){
  return res.status(409).json({message:"User Already Exist"})
  }
  await userModel.create({name , email ,password,age })
  return res.status(201).json({success:true,message:"User Created Successfully"})
}


export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const user = await userModel.findOne({ email });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    if (user.password !== password) {
      return res.status(401).json({
        success: false,
        message: "Invalid credentials",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Login successful",
    });

  } catch (error) {
    next(error);
  }
};

export const updateUser = async(req,res,next)=>{
  const user = await userModel.findByIdAndUpdate(
    req.body.userId,
    req.body,
    {new:true}
  )
  if(!user){
    return res.json({message:"User not found"})
  }
res.json({
  message: "User updated successfully",
  user
})
}

export const deleteUser =async(req, res, next)=>{
  const user = await userModel.findByIdAndDelete(
    req.body.userId,
  )
  if(!user){
    return res.json({message:"User not found"})
  }
res.json({
  message: "User deleted",
})
}


export const getUser = async (req,res,next)=>{
  const user = await userModel.findById( req.body.userId)
  res.json(user)
}