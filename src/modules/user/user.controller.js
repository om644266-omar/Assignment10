import { Router } from "express";
import { deleteUser, getUser, login, signUp, updateUser } from "./user.servises.js";


const router = Router()
router.post('/signUp',signUp)
router.post('/login',login)
router.patch('/',updateUser)
router.delete('/',deleteUser)
router.get('/',getUser)

export default router