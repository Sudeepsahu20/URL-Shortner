import jwt from 'jsonwebtoken';
import {userTokenValidation} from '../validations/token.validation.js'


const JWT_SECRET=process.env.JWT_SECRET;


export async function createUserToken(payload) {
    const validationResult=await userTokenValidation.safeParseAsync(payload);

    if(!validationResult.success){
       throw new Error({error:validationResult.error.message})
    }

    const validatedPayload= validationResult.data;
    const token=jwt.sign(validatedPayload,JWT_SECRET);
    return token;
}

export async function validateUserToken(token) {
   try {
     const payload=jwt.verify(token,JWT_SECRET);
     return payload;
   } catch (error) {
    return null;
   }
}
