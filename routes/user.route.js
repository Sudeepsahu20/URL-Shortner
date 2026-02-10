import express from "express";
import { Reqpostvalidation,ReqPostValidationlogin} from '../validations/request.validation.js'
const router = express.Router();
import {getUserByEmail} from '../services/user.service.js'
import {createNewUser} from '../services/user.service.js'
import { hashSaltPassword } from "../utils/hash.js";
import {createUserToken} from '../utils/token.js'



router.post("/signup", async (req, res) => {
  try {
  const validationResult = await Reqpostvalidation.safeParseAsync(req.body);


    if(!validationResult.success){
        return res.status(400).json({error:validationResult.error.format()})
    }
const {firstName,lastName,email,password} =validationResult.data;

      const existingUser=await getUserByEmail(email);

    if (existingUser) {
      return res
        .status(400)
        .json({ error: `User with this ${email} already exists` });
    }

      const user= await createNewUser(firstName,lastName,email,password);

    return res.status(201).json({ data: { id: user.id } });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Internal Server Error" });
  }
});

router.post('/login',async(req,res)=>{
try {
     const validationResult=await ReqPostValidationlogin.safeParseAsync(req.body);
     if(!validationResult.success){
        return res.status(400).json({error:validationResult.error});
     }

      const {email,password}= validationResult.data;
      const user=await getUserByEmail(email);

      if(!user){
        return res.status(400).json({error:`user not found for this ${email}`});
      }

      const {password:hashedPassword}=hashSaltPassword(password,user.salt);

      if(hashedPassword != user.password){
         return res.status(400).json({error:"Invalid credentials"});
      }
      const token=await createUserToken({id:user.id})

  return res.status(200).json({token});
} catch (error) {
     console.log(error);
     return res.status(500).json("Internal server error",error);
}
})

export default router;
