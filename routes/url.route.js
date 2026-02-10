import express from 'express'
const router=express.Router();
import {shortenPostBodySchema} from '../validations/request.validation.js'
import  {db} from '../db/index.js'
import {urlsTable} from '../models/index.js'
import { nanoid } from 'nanoid';
import {createUrl} from '../services/url.service.js'
import { and, eq } from 'drizzle-orm';
import {authenticationMiddleware} from '../middlewares/auth.middleware.js'

router.post('/shorten',async(req,res)=>{
  const userId=req.user?.id;
  console.log(userId);
  if(!userId) return res.status(401).json({error:"Unauthorized User"});

const validationResult=await shortenPostBodySchema.safeParseAsync(req.body);
 if(!validationResult.success){
    return res.status(400).json({error:"Give a valid url"});
 }

 const {url,code}=validationResult.data;

 const shortCode=code ?? nanoid(6);

try {
  const result=await createUrl(shortCode,url,userId);
    console.log("return",result);
  return res.status(200).json({id:result.id,shortCode:result.shortCode,targetUrl:result.targetUrl})
} catch (err) {
  if (err.code === '23505') {
    return res.status(409).json({ error: "Short code already exists" })
  }
  throw err
}
})

router.get('/codes',authenticationMiddleware,async(req,res)=>{
    console.log("data of user auth",req.user);
    const codes=await db.select().from(urlsTable).where(eq(urlsTable.userId,req.user.id));
    console.log("Codes",codes);
    return res.json({codes});
})

router.delete('/:id',authenticationMiddleware,async(req,res)=>{
    console.log("DELETE HIT", req.params.id, req.user.id);

       const id=req.params.id;
       await db.delete(urlsTable).where(and(eq(urlsTable.id,id),eq(urlsTable.userId,req.user.id)));
       return res.status(200).json({delete:true});
})
router.get('/:shorten',async(req,res)=>{
    const code=req.params.shorten;

    const [result]=await db.select({
        target_Url:urlsTable.target_URL
    }).from(urlsTable).where(eq(urlsTable.shortCode,code));
                                                                                                                                                                                
    if(!result){
        return res.status(400).json({error:"Not result found"});
    }

    console.log("this is result",result);
   return res.redirect(result.target_Url);
})

export default router;